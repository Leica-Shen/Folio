' ============================================================
' 课桌 The Desk · Windows 启动器
' ------------------------------------------------------------
' 用 Edge / Chrome 的「应用模式」把本地网页开成一个独立窗口：
' 没有地址栏、没有标签页，看起来与桌面程序一样；关掉窗口即退出。
' 不需要安装任何东西，也不需要联网。
'
' 找不到 Edge 或 Chrome 时，退回用系统默认浏览器打开。
' ============================================================
Option Explicit

Dim fso, sh, base, page, browsers, i, b, cmd, found

Set fso = CreateObject("Scripting.FileSystemObject")
Set sh  = CreateObject("WScript.Shell")

base = fso.GetParentFolderName(WScript.ScriptFullName)
page = base & "\app\index.html"

If Not fso.FileExists(page) Then
  MsgBox "找不到 app\index.html。" & vbCrLf & vbCrLf & _
         "请把压缩包完整解压后再运行本文件（不要只拖出单个文件）。", 16, "课桌 The Desk"
  WScript.Quit 1
End If

' 按顺序找：Edge（Windows 自带）→ Chrome → Chromium
browsers = Array( _
  sh.ExpandEnvironmentStrings("%ProgramFiles(x86)%") & "\Microsoft\Edge\Application\msedge.exe", _
  sh.ExpandEnvironmentStrings("%ProgramFiles%") & "\Microsoft\Edge\Application\msedge.exe", _
  sh.ExpandEnvironmentStrings("%ProgramFiles%") & "\Google\Chrome\Application\chrome.exe", _
  sh.ExpandEnvironmentStrings("%ProgramFiles(x86)%") & "\Google\Chrome\Application\chrome.exe", _
  sh.ExpandEnvironmentStrings("%LocalAppData%") & "\Google\Chrome\Application\chrome.exe" )

found = ""
For i = 0 To UBound(browsers)
  If fso.FileExists(browsers(i)) Then
    found = browsers(i)
    Exit For
  End If
Next

If found <> "" Then
  ' --app 打开无地址栏窗口；--user-data-dir 单独一份配置，避免和日常浏览器的扩展/缓存打架
  cmd = """" & found & """" & _
        " --app=""" & page & """" & _
        " --window-size=1280,880" & _
        " --user-data-dir=""" & base & "\profile""" & _
        " --no-first-run --no-default-browser-check"
  sh.Run cmd, 1, False
Else
  ' 兜底：默认浏览器
  sh.Run """" & page & """", 1, False
End If
