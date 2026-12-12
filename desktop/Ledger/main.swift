// ============================================================
// Ledger.app — Folio 的 macOS 外壳
// ------------------------------------------------------------
// 为什么要有它：网页版只能「查到更新、自己去下载」。
// 装成 App 之后，同一个仓库的 release 可以就地升级——
// 下载 zipball → 解包 → 替换 Application Support 里的 web 目录 → 重载。
//
// 加载顺序：~/Library/Application Support/Leica/Ledger/web 存在就用它
//（更新后的版本），否则用 App 包内 Resources/web（随包发布的版本）。
// ============================================================
import Cocoa
import WebKit
import CryptoKit

let APP_NAME = "Desk"
let REPO = "Leica-Shen/Folio"
let API = "https://api.github.com/repos/\(REPO)/releases/latest"
let TAGS = "https://api.github.com/repos/\(REPO)/tags"
let RAW_VER = "https://raw.githubusercontent.com/\(REPO)/main/version.json"
/// 只含网页本体的压缩包（约 4–6 MB）。整个仓库 zip 有几十 MB，
/// 国内线路实测只有 ~32 KB/s，会让人以为「卡在下载中」。
let RAW_WEB = "https://raw.githubusercontent.com/\(REPO)/main/dist/web.zip"

/// 下载包的 sha256，用于解包前校验（P0-1）。
/// 没有校验时，改写 raw 上的 zip 就能往任何一个已装的 App 里注入任意 JS。
func sha256Hex(_ url: URL) -> String? {
    guard let data = try? Data(contentsOf: url) else { return nil }
    let digest = SHA256.hash(data: data)
    return digest.map { String(format: "%02x", $0) }.joined()
}

/// 从仓库根目录的 version.json 取 web.zip 的指纹
func fetchExpectedSha(_ done: @escaping (String?) -> Void) {
    var req = URLRequest(url: URL(string: RAW_VER)!)
    req.timeoutInterval = 10
    req.cachePolicy = .reloadIgnoringLocalCacheData
    URLSession.shared.dataTask(with: req) { data, _, _ in
        guard let data = data,
              let j = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let sha = j["webZipSha256"] as? String, !sha.isEmpty else { done(nil); return }
        done(sha)
    }.resume()
}

struct Release {
    let tag: String
    let notes: String
    let zipball: String
    let page: String
    var version: String { tag.hasPrefix("v") ? String(tag.dropFirst()) : tag }
}

func supportDir() -> URL {
    let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        .appendingPathComponent("Leica", isDirectory: true)
        .appendingPathComponent(APP_NAME, isDirectory: true)
    try? FileManager.default.createDirectory(at: base, withIntermediateDirectories: true)
    return base
}

func webDir() -> URL { supportDir().appendingPathComponent("web", isDirectory: true) }
func bundledWeb() -> URL {
    Bundle.main.resourceURL!.appendingPathComponent("web", isDirectory: true)
}

func bundledVersion() -> String {
    let p = bundledWeb().appendingPathComponent("version.json")
    if let d = try? Data(contentsOf: p),
       let j = try? JSONSerialization.jsonObject(with: d) as? [String: Any],
       let v = j["version"] as? String { return v }
    return "0.0.0"
}

func readVersion(_ dir: URL) -> String {
    let p = dir.appendingPathComponent("version.json")
    if let d = try? Data(contentsOf: p),
       let j = try? JSONSerialization.jsonObject(with: d) as? [String: Any],
       let v = j["version"] as? String { return v }
    return "0.0.0"
}

func isNewer(_ a: String, _ b: String) -> Bool {
    let x = a.split(separator: ".").map { Int($0) ?? 0 }
    let y = b.split(separator: ".").map { Int($0) ?? 0 }
    for i in 0..<3 {
        let l = i < x.count ? x[i] : 0, r = i < y.count ? y[i] : 0
        if l != r { return l > r }
    }
    return false
}

// ------------------------------------------------------------
/// 下载进度回调：百分比与 KB/s
final class ProgressDelegate: NSObject, URLSessionDownloadDelegate {
    /* pct < 0 表示服务端没给 Content-Length（raw.githubusercontent 常见），
       此时用已下载字节数报进度，而不是一律显示 0%。 */
    private let report: (Double, Double, Int64) -> Void
    private var lastBytes: Int64 = 0
    private var lastTime = Date()
    init(_ report: @escaping (Double, Double, Int64) -> Void) { self.report = report }

    func urlSession(_ s: URLSession, downloadTask: URLSessionDownloadTask,
                    didWriteData bytesWritten: Int64, totalBytesWritten: Int64,
                    totalBytesExpectedToWrite: Int64) {
        let pct = totalBytesExpectedToWrite > 0
            ? Double(totalBytesWritten) / Double(totalBytesExpectedToWrite)
            : -1
        let now = Date()
        let dt = now.timeIntervalSince(lastTime)
        var kbs = 0.0
        if dt > 0.5 {
            kbs = Double(totalBytesWritten - lastBytes) / 1024.0 / dt
            lastBytes = totalBytesWritten
            lastTime = now
        }
        report(pct, kbs, totalBytesWritten)
    }

    func urlSession(_ s: URLSession, downloadTask: URLSessionDownloadTask,
                    didFinishDownloadingTo location: URL) { }
}

final class AppDelegate: NSObject, NSApplicationDelegate, WKScriptMessageHandler {
    var window: NSWindow!
    var offeredTag: String?
    var lastAutoCheck = Date.distantPast
    var webView: WKWebView!
    var loadedFrom: URL!

    func applicationDidFinishLaunching(_ note: Notification) {
        buildMenu()
        buildWindow()
        load()
        /* 启动后自动查一次更新：有新版直接弹窗，用户可以立刻装；
           查不到（断网/限流）就安静地过去，不打扰。 */
        DispatchQueue.main.asyncAfter(deadline: .now() + 4.0) { self.autoCheck() }
    }

    /// 启动时的静默检查：只在确实有新版时弹窗
    func autoCheck() {
        latestTag { tag in
            guard let tag = tag else { return }
            let version = tag.hasPrefix("v") ? String(tag.dropFirst()) : tag
            let here = readVersion(self.loadedFrom)
            guard isNewer(version, here) else { return }
            self.offerUpdate(version: version, here: here, tag: tag)
        }
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ s: NSApplication) -> Bool { true }

    // ---------- 窗口 ----------
    func buildWindow() {
        let rect = NSRect(x: 0, y: 0, width: 1180, height: 820)
        window = NSWindow(contentRect: rect,
                          styleMask: [.titled, .closable, .miniaturizable, .resizable],
                          backing: .buffered, defer: false)
        window.title = "Folio"
        window.minSize = NSSize(width: 720, height: 560)
        window.center()

        let cfg = WKWebViewConfiguration()
        let ucc = WKUserContentController()
        ucc.add(self, name: "ledger")
        cfg.userContentController = ucc

        webView = WKWebView(frame: rect, configuration: cfg)
        webView.autoresizingMask = [.width, .height]
        window.contentView = webView
        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    func load() {
        let fm = FileManager.default
        var dir = bundledWeb()
        let local = webDir()
        if fm.fileExists(atPath: local.appendingPathComponent("index.html").path) {
            dir = local
        }
        loadedFrom = dir
        let url = dir.appendingPathComponent("index.html")
        webView.loadFileURL(url, allowingReadAccessTo: dir)
    }

    // ---------- 菜单 ----------
    func buildMenu() {
        let main = NSMenu()

        let appItem = NSMenuItem()
        let appMenu = NSMenu()
        appMenu.addItem(withTitle: "关于 Folio", action: #selector(about), keyEquivalent: "")
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: "检查更新…", action: #selector(checkForUpdates), keyEquivalent: "u")
        appMenu.addItem(withTitle: "回滚到上一版", action: #selector(rollbackWeb), keyEquivalent: "")
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: "隐藏 Folio", action: #selector(NSApplication.hide(_:)), keyEquivalent: "h")
        appMenu.addItem(withTitle: "退出 Folio", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        appItem.submenu = appMenu
        main.addItem(appItem)

        let editItem = NSMenuItem()
        let edit = NSMenu(title: "编辑")
        edit.addItem(withTitle: "撤销", action: Selector(("undo:")), keyEquivalent: "z")
        edit.addItem(withTitle: "重做", action: Selector(("redo:")), keyEquivalent: "Z")
        edit.addItem(.separator())
        edit.addItem(withTitle: "剪切", action: #selector(NSText.cut(_:)), keyEquivalent: "x")
        edit.addItem(withTitle: "复制", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
        edit.addItem(withTitle: "粘贴", action: #selector(NSText.paste(_:)), keyEquivalent: "v")
        edit.addItem(withTitle: "全选", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")
        editItem.submenu = edit
        main.addItem(editItem)

        let viewItem = NSMenuItem()
        let view = NSMenu(title: "显示")
        view.addItem(withTitle: "学习路径", action: #selector(goHome), keyEquivalent: "1")
        view.addItem(withTitle: "题库练习", action: #selector(goPractice), keyEquivalent: "2")
        view.addItem(withTitle: "中英词库", action: #selector(goGlossary), keyEquivalent: "3")
        view.addItem(.separator())
        view.addItem(withTitle: "重新载入", action: #selector(reload), keyEquivalent: "r")
        viewItem.submenu = view
        main.addItem(viewItem)

        NSApp.mainMenu = main
    }

    @objc func about() {
        let alert = NSAlert()
        alert.messageText = "Folio"
        alert.informativeText = "Version \(readVersion(loadedFrom))\n剑桥 IGCSE 学习桌 · 会计 0452 / 数学 0580\nMIT License"
        alert.runModal()
    }

    @objc func reload() { webView.reload() }
    @objc func goHome() { webView.evaluateJavaScript("location.hash='#/home'") }
    @objc func goPractice() { webView.evaluateJavaScript("location.hash='#/practice'") }
    @objc func goGlossary() { webView.evaluateJavaScript("location.hash='#/glossary'") }

    // ---------- 网页 → 外壳 ----------
    func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any], let action = body["action"] as? String else { return }
        if action == "install" { startUpdate(tag: body["tag"] as? String) }
        if action == "check" { checkForUpdates() }
    }

    // ---------- 检查更新 ----------
    @objc func checkForUpdates() { checkThenInstall(false) }

    /// 从后台切回来时补查一次：长时间开着不重启也能收到更新提示（6 小时节流）
    func applicationDidBecomeActive(_ note: Notification) {
        let now = Date()
        if now.timeIntervalSince(lastAutoCheck) < 6 * 3600 { return }
        lastAutoCheck = now
        autoCheck()
    }

    /// 菜单里可手动回滚到上一个版本（备份在 web.bak）
    @objc func rollbackWeb() {
        let fm = FileManager.default
        let backup = supportDir().appendingPathComponent("web.bak", isDirectory: true)
        guard fm.fileExists(atPath: backup.path) else { alert("没有可回滚的版本", "还没做过在线更新。"); return }
        let dest = webDir()
        let aside = supportDir().appendingPathComponent("web.old", isDirectory: true)
        try? fm.removeItem(at: aside)
        if fm.fileExists(atPath: dest.path) { try? fm.moveItem(at: dest, to: aside) }
        do { try fm.moveItem(at: backup, to: dest) } catch {
            if fm.fileExists(atPath: aside.path) { try? fm.moveItem(at: aside, to: dest) }
            alert("回滚失败", "无法写回备份目录。")
            return
        }
        alert("已回滚", "已恢复到上一个版本，应用会重新加载。")
        load()
    }

    /// 先读 Release（带 zip 资源）；仓库只打了 tag 时退回 /tags
    /// 拿最新版本号：API → /tags → 仓库 version.json（raw 不限流）。
    /// GitHub 未认证 API 每小时只有 60 次，同 IP 很容易打满——这是「有时不提示更新」的主因。
    func latestTag(_ done: @escaping (String?) -> Void) {
        func finish(_ tag: String?) { DispatchQueue.main.async { done(tag) } }

        var req = URLRequest(url: URL(string: API)!)
        req.setValue("application/vnd.github+json", forHTTPHeaderField: "Accept")
        req.setValue("Desk-Updater", forHTTPHeaderField: "User-Agent")
        req.timeoutInterval = 15
        URLSession.shared.dataTask(with: req) { data, resp, _ in
            if let http = resp as? HTTPURLResponse, http.statusCode == 200,
               let data = data,
               let j = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
               let tag = j["tag_name"] as? String {
                finish(tag); return
            }
            var r2 = URLRequest(url: URL(string: TAGS)!)
            r2.setValue("application/vnd.github+json", forHTTPHeaderField: "Accept")
            r2.setValue("Desk-Updater", forHTTPHeaderField: "User-Agent")
            r2.timeoutInterval = 15
            URLSession.shared.dataTask(with: r2) { d2, r2resp, _ in
                if let http = r2resp as? HTTPURLResponse, http.statusCode == 200,
                   let d2 = d2,
                   let list = try? JSONSerialization.jsonObject(with: d2) as? [[String: Any]],
                   let tag = list.first?["name"] as? String {
                    finish(tag); return
                }
                // 第三顺位：raw 的 version.json（不限流，限流时也能拿到）
                var r3 = URLRequest(url: URL(string: RAW_VER + "?t=" + String(Int(Date().timeIntervalSince1970)))!)
                r3.setValue("Desk-Updater", forHTTPHeaderField: "User-Agent")
                r3.timeoutInterval = 15
                URLSession.shared.dataTask(with: r3) { d3, _, _ in
                    guard let d3 = d3,
                          let j = try? JSONSerialization.jsonObject(with: d3) as? [String: Any],
                          let v = j["version"] as? String else { finish(nil); return }
                    finish(v.hasPrefix("v") ? v : "v" + v)
                }.resume()
            }.resume()
        }.resume()
    }

    func checkThenInstall(_ silent: Bool) {
        latestTag { tag in
                guard let tag = tag else {
                    if !silent { self.alert("检查更新失败", "拿不到发布信息，请检查网络。") }
                    return
                }
                let version = tag.hasPrefix("v") ? String(tag.dropFirst()) : tag
                let here = readVersion(self.loadedFrom)
                if !isNewer(version, here) {
                    if !silent {
                        self.alert("已是最新版本", "当前 v\(here)。GitHub 上最新为 v\(version)。")
                    }
                    return
                }
                self.offerUpdate(version: version, here: here, tag: tag)
        }
    }

    /// 检查到新版本时，把「这次改了什么」一起显示（读仓库里的 version.json）
    func offerUpdate(version: String, here: String, tag: String) {
        /* 同一次运行里只弹一次，避免启动检查与手动检查连着弹两遍 */
        if offeredTag == tag { return }
        offeredTag = tag
        var body = "当前 v\(here)。现在下载并安装？应用会自动重启到新版本。"
        let a = NSAlert()
        a.messageText = "发现新版本 v\(version)"
        var shown = false
        let sem = DispatchSemaphore(value: 0)
        var req = URLRequest(url: URL(string: RAW_VER)!)
        req.timeoutInterval = 12
        URLSession.shared.dataTask(with: req) { data, _, _ in
            defer { sem.signal() }
            guard let data = data,
                  let j = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
                  let notes = j["notes"] as? [String], !notes.isEmpty else { return }
            let lines = notes.prefix(3).map { "• " + $0 }.joined(separator: "\n")
            body = "当前 v\(here)。这次更新：\n" + lines + "\n\n现在下载并安装？"
            shown = true
        }.resume()
        _ = sem.wait(timeout: .now() + 13)
        _ = shown
        a.informativeText = body
        a.addButton(withTitle: "下载并安装")
        a.addButton(withTitle: "稍后")
        if a.runModal() == .alertFirstButtonReturn { self.startUpdate(tag: tag) }
    }

    func startUpdate(tag: String?) {
        latestTag { t in
            let name = tag ?? t ?? ""
            guard !name.isEmpty else { self.reportFail("找不到版本号"); return }
            /* 下载优先级：① 仓库里的 dist/web.zip（几 MB，最快）
               ② codeload 的 tag zip（几十 MB，慢但一定存在）
               ③ api zipball（会计入每小时 60 次配额，仅作兜底） */
            let zip = RAW_WEB + "?t=" + String(Int(Date().timeIntervalSince1970))
            guard let url = URL(string: zip) else { self.reportFail("找不到下载地址"); return }
            self.progress("校验准备")
            fetchExpectedSha { expect in
                self.progress("下载中 0%")
                let cands = [url,
                             URL(string: "https://codeload.github.com/\(REPO)/zip/refs/tags/\(name)")!,
                             URL(string: "https://api.github.com/repos/\(REPO)/zipball/\(name)")!]
                self.download(cands, index: 0, attempt: 1) { tmp in
                    guard let tmp = tmp else { return }
                    /* URLSession 的临时文件在回调返回后会被删掉，先搬到固定位置 */
                    let stable = supportDir().appendingPathComponent("incoming.zip")
                    try? FileManager.default.removeItem(at: stable)
                    guard (try? FileManager.default.copyItem(at: tmp, to: stable)) != nil else {
                        self.reportFail("下载完成但无法保存临时文件（磁盘空间不足？）")
                        return
                    }
                    /* 只校验主源（raw 的 web.zip）。降级到 codeload/api 拿到的是整仓 zip，
                       结构不同，不适用同一指纹，因此不做该项校验。 */
                    self.progress("解包中")
                    DispatchQueue.global(qos: .userInitiated).async {
                        self.unpackAndSwap(stable, expectSha: expect)
                    }
                }
            }
        }
    }

    /// 下载并回报真实进度（百分比 + 速度）。国内线路慢，没有进度用户会以为卡死。
    func download(_ urls: [URL], index: Int, attempt: Int, done: @escaping (URL?) -> Void) {
        guard index < urls.count else {
            reportFail("下载失败（三个地址都试过了）\n请检查网络，或稍后用手动方式下载 DMG。")
            done(nil); return
        }
        let cfg = URLSessionConfiguration.default
        cfg.timeoutIntervalForRequest = 60
        cfg.timeoutIntervalForResource = 900          // 慢线路要给足时间（15 分钟）
        let session = URLSession(configuration: cfg, delegate: ProgressDelegate { pct, kbs, got in
            if pct >= 0 {
                self.progress(String(format: "下载中 %.0f%% · %.0f KB/s", pct * 100, kbs))
            } else {
                self.progress(String(format: "下载中 %.1f MB · %.0f KB/s", Double(got) / 1048576.0, kbs))
            }
        }, delegateQueue: nil)

        var req = URLRequest(url: urls[index])
        req.setValue("Desk-Updater", forHTTPHeaderField: "User-Agent")
        let task = session.downloadTask(with: req) { tmp, resp, err in
            session.invalidateAndCancel()
            let code = (resp as? HTTPURLResponse)?.statusCode ?? 0
            if code == 200, let tmp = tmp, err == nil { done(tmp); return }
            if attempt < 2 {
                DispatchQueue.main.async { self.progress("换了线路重试") }
                DispatchQueue.global().asyncAfter(deadline: .now() + 3) {
                    self.download(urls, index: index, attempt: attempt + 1, done: done)
                }
            } else {
                DispatchQueue.main.async { self.progress("换一个下载源") }
                self.download(urls, index: index + 1, attempt: 1, done: done)
            }
        }
        task.resume()
    }

    func unpackAndSwap(_ zip: URL, expectSha: String?) {
        progress("解包中")
        /* 先验指纹再动手：不匹配的包连解都不解 */
        if let expect = expectSha {
            guard let got = sha256Hex(zip) else { reportFail("无法读取下载包，已取消"); return }
            if got.lowercased() != expect.lowercased() {
                reportFail("更新包校验失败（指纹不符），已取消安装。\n期望 \(expect.prefix(12))… 实际 \(got.prefix(12))…")
                return
            }
        }
        let fm = FileManager.default
        let work = supportDir().appendingPathComponent("incoming", isDirectory: true)
        try? fm.removeItem(at: work)
        try? fm.createDirectory(at: work, withIntermediateDirectories: true)

        let p = Process()
        p.executableURL = URL(fileURLWithPath: "/usr/bin/ditto")
        p.arguments = ["-x", "-k", zip.path, work.path]
        do { try p.run() } catch { reportFail("解包失败"); return }
        p.waitUntilExit()
        guard p.terminationStatus == 0 else { reportFail("解包失败"); return }

        /* 两种包都要认：
           · dist/web.zip —— 扁平结构，解出来就是 index.html/assets/data
           · 仓库 zip —— 有一个顶层目录，web 在其中（或根目录） */
        var src: URL
        if fm.fileExists(atPath: work.appendingPathComponent("index.html").path) {
            src = work
        } else {
            let kids = (try? fm.contentsOfDirectory(at: work, includingPropertiesForKeys: nil)) ?? []
            guard let root = kids.first(where: { (try? $0.resourceValues(forKeys: [.isDirectoryKey]))?.isDirectory == true })
            else { reportFail("包结构异常：找不到 index.html"); return }
            let newWeb = root.appendingPathComponent("web", isDirectory: true)
            src = fm.fileExists(atPath: newWeb.path) ? newWeb : root
        }

        /* 换装前先确认这份包是完好的：
           少了 index.html 或 assets/app.js，装进去就是一个打不开的 App。
           这是「有时更新失败后应用变白」的真正原因。 */
        for need in ["index.html", "assets/app.js"] {
            guard fm.fileExists(atPath: src.appendingPathComponent(need).path) else {
                reportFail("这个版本包不完整（缺少 \(need)），已放弃安装，当前版本未受影响。")
                return
            }
        }

        let dest = webDir()
        let backup = supportDir().appendingPathComponent("web.bak", isDirectory: true)
        try? fm.removeItem(at: backup)
        if fm.fileExists(atPath: dest.path) { try? fm.moveItem(at: dest, to: backup) }
        do {
            try fm.moveItem(at: src, to: dest)
        } catch {
            if fm.fileExists(atPath: backup.path) { try? fm.moveItem(at: backup, to: dest) }
            reportFail("替换失败（磁盘权限或空间不足），已回滚到原版本。")
            return
        }
        try? fm.removeItem(at: work)

        /* 装完再验一次：读不到版本号说明包是坏的，直接回滚，别让用户对着白屏 */
        let v = readVersion(dest)
        if v == "0.0.0" && fm.fileExists(atPath: backup.path) {
            try? fm.removeItem(at: dest)
            try? fm.moveItem(at: backup, to: dest)
            reportFail("新版本校验未通过（version.json 不可读），已回滚。")
            return
        }
        evaluate("window.LedgerUpdate && window.LedgerUpdate.ready('\(v)')")
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.0) { self.load() }
    }

    /// WKWebView 的 JS 求值必须在主线程；这里统一兜住，避免后台回调里调用导致卡死
    func evaluate(_ js: String) {
        if Thread.isMainThread { webView.evaluateJavaScript(js, completionHandler: nil) }
        else { DispatchQueue.main.async { self.webView.evaluateJavaScript(js, completionHandler: nil) } }
    }
    func progress(_ t: String) { evaluate("window.LedgerUpdate && window.LedgerUpdate.progress('\(t)')") }
    func reportFail(_ t: String) {
        evaluate("window.LedgerUpdate && window.LedgerUpdate.failed('\(t)')")
        DispatchQueue.main.async { self.alert("更新失败", t) }
    }

    func alert(_ title: String, _ body: String) {
        let a = NSAlert()
        a.messageText = title
        a.informativeText = body
        a.runModal()
    }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()
