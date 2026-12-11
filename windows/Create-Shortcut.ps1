# ============================================================
# 课桌 The Desk · 一键建快捷方式
# 在「桌面」和「开始菜单」各放一个带图标的快捷方式，指向启动器。
# 用法：右键 → 使用 PowerShell 运行（或：powershell -ExecutionPolicy Bypass -File 本文件）
# ============================================================
$ErrorActionPreference = 'Stop'
$base = Split-Path -Parent $MyInvocation.MyCommand.Path
# 找同目录下的 .vbs（不写死文件名，解压时编码出问题也能用）
$launcher = Get-ChildItem -Path $base -Filter *.vbs | Select-Object -First 1 -ExpandProperty FullName
$icon = Join-Path $base 'desk.ico'

if (-not (Test-Path $launcher)) { Write-Host '找不到 START-DESK.vbs' -ForegroundColor Red; exit 1 }

$ws = New-Object -ComObject WScript.Shell

function New-Shortcut([string]$path) {
  $lnk = $ws.CreateShortcut($path)
  $lnk.TargetPath = 'wscript.exe'
  $lnk.Arguments = '"' + $launcher + '"'
  $lnk.WorkingDirectory = $base
  $lnk.IconLocation = $icon
  $lnk.Description = '课桌 The Desk — 剑桥 IGCSE 学习桌'
  $lnk.Save()
  Write-Host "✓ $path"
}

New-Shortcut (Join-Path ([Environment]::GetFolderPath('Desktop')) '课桌 The Desk.lnk')
$startMenu = Join-Path ([Environment]::GetFolderPath('Programs')) '课桌 The Desk.lnk'
New-Shortcut $startMenu

Write-Host ''
Write-Host '装好了：桌面与开始菜单里都有「课桌 The Desk」，双击即可打开。' -ForegroundColor Green
Write-Host '想卸载：删掉这个文件夹与那两个快捷方式即可，不写注册表。'
