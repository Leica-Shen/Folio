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

let APP_NAME = "Desk"
let REPO = "Leica-Shen/accounting-studio"
let API = "https://api.github.com/repos/\(REPO)/releases/latest"
let TAGS = "https://api.github.com/repos/\(REPO)/tags"
let RAW_VER = "https://raw.githubusercontent.com/\(REPO)/main/version.json"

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
            /* 用 codeload 而不是 api.github.com/zipball：后者算在每小时 60 次的配额里，
               这正是「有时更新失败」的主因（下载直接被 403）。 */
            let zip = "https://codeload.github.com/\(REPO)/zip/refs/tags/\(name)"
            guard let url = URL(string: zip) else { self.reportFail("找不到下载地址"); return }
            self.progress("下载中")
            self.download(url, attempt: 1) { tmp in
                guard let tmp = tmp else { return }
                DispatchQueue.main.async { self.progress("解包中") }
                self.unpackAndSwap(tmp)
            }
        }
    }

    /// 下载带三次重试：网络抖动与 CDN 偶发 403 都能自己恢复
    func download(_ url: URL, attempt: Int, done: @escaping (URL?) -> Void) {
        var req = URLRequest(url: url)
        req.setValue("Desk-Updater", forHTTPHeaderField: "User-Agent")
        req.timeoutInterval = 60
        URLSession.shared.downloadTask(with: req) { tmp, resp, err in
            let ok = (resp as? HTTPURLResponse).map { $0.statusCode == 200 } ?? false
            if ok, let tmp = tmp, err == nil { done(tmp); return }
            if attempt < 3 {
                DispatchQueue.main.async { self.progress("下载重试 \(attempt)/3") }
                DispatchQueue.global().asyncAfter(deadline: .now() + Double(attempt) * 2) {
                    self.download(url, attempt: attempt + 1, done: done)
                }
            } else {
                DispatchQueue.main.async {
                    self.reportFail("下载失败（已重试 3 次）\n可能原因：网络不通，或该版本还没有打包。")
                    done(nil)
                }
            }
        }.resume()
    }

    func unpackAndSwap(_ zip: URL) {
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

        // zipball 里只有一个顶层目录，web 内容在其下
        let kids = (try? fm.contentsOfDirectory(at: work, includingPropertiesForKeys: nil)) ?? []
        guard let root = kids.first(where: { (try? $0.resourceValues(forKeys: [.isDirectoryKey]))?.isDirectory == true })
        else { reportFail("包结构异常"); return }
        let newWeb = root.appendingPathComponent("web", isDirectory: true)
        let src = fm.fileExists(atPath: newWeb.path) ? newWeb : root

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

    func evaluate(_ js: String) { webView.evaluateJavaScript(js, completionHandler: nil) }
    func progress(_ t: String) { evaluate("window.LedgerUpdate && window.LedgerUpdate.progress('\(t)')") }
    func reportFail(_ t: String) {
        evaluate("window.LedgerUpdate && window.LedgerUpdate.failed('\(t)')")
        alert("更新失败", t)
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
