#!/bin/bash
# ============================================================
# rename-repo.sh — GitHub 仓库改名，并把所有引用一次改干净
# ------------------------------------------------------------
# 为什么需要令牌：改名是仓库级 API 操作（PATCH /repos/{owner}/{repo}），
# SSH 密钥只能推送，改不了仓库名。
#
# 用法：
#   GITHUB_TOKEN=ghp_xxx bash tools/rename-repo.sh 新仓库名
#   GITHUB_TOKEN=ghp_xxx bash tools/rename-repo.sh 新仓库名 --dry   # 只看会改什么
#
# 做的事：
#   1. 调 GitHub API 改名（旧名会自动 301 重定向，老链接不会断）
#   2. 更新 git remote
#   3. 改写代码与文档里的仓库 slug（update.js / main.swift / version.json /
#      build-macos.sh / README / HANDOVER）
#   4. 跑一遍校验，提交并推送
# ============================================================
set -euo pipefail

NEW="${1:-}"
MODE="${2:-}"
if [ -z "$NEW" ]; then
  echo "用法：GITHUB_TOKEN=ghp_xxx bash tools/rename-repo.sh 新仓库名 [--dry]"
  exit 2
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

OWNER="Leica-Shen"
OLD_REPO="accounting-studio"
NEW_REPO="$NEW"
OLD_SLUG="$OWNER/$OLD_REPO"
NEW_SLUG="$OWNER/$NEW_REPO"

echo "→ $OLD_SLUG  →  $NEW_SLUG"

# ---------- 1. API 改名 ----------
if [ "$MODE" = "--dry" ]; then
  echo "（--dry：跳过 API 与写盘，只列出将改写的文件）"
  grep -rln "$OLD_SLUG" --include="*.js" --include="*.json" --include="*.md" \
    --include="*.swift" --include="*.sh" . 2>/dev/null | grep -v '^./build/' | grep -v '^./.tmp/'
  exit 0
fi

: "${GITHUB_TOKEN:?需要 GITHUB_TOKEN（仓库改名要 API 授权；SSH 密钥做不到）}"

HTTP=$(curl -sS -o /tmp/rename.json -w "%{http_code}" \
  -X PATCH \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  "https://api.github.com/repos/$OLD_SLUG" \
  -d "{\"name\":\"$NEW_REPO\"}")

if [ "$HTTP" != "200" ]; then
  echo "✗ 改名失败（HTTP $HTTP）"
  python3 -c "import json;d=json.load(open('/tmp/rename.json'));print('  ',d.get('message',''))" 2>/dev/null || true
  echo "  常见原因：令牌没有 repo 权限 / 名字被占用 / 令牌过期"
  exit 1
fi
echo "✓ GitHub 已改名（旧地址会自动重定向）"

# ---------- 2. remote ----------
git remote set-url origin "git@github.com:$NEW_SLUG.git"
echo "✓ remote 已指向 $NEW_SLUG"

# ---------- 3. 改引用 ----------
FILES=$(grep -rl "$OLD_SLUG" --include="*.js" --include="*.json" --include="*.md" \
  --include="*.swift" --include="*.sh" . 2>/dev/null | grep -v '^./build/' | grep -v '^./.tmp/' || true)
for f in $FILES; do
  sed -i '' "s#$OLD_SLUG#$NEW_SLUG#g" "$f"
  echo "  改写 $f"
done
# 本地目录名与 README 里的目录树
for f in README.md HANDOVER.md; do
  [ -f "$f" ] && sed -i '' "s#$OLD_REPO/#$NEW_REPO/#g" "$f"
done

# ---------- 4. 校验 → 提交 → 推送 ----------
node tools/check-en.js >/dev/null 2>&1 && echo "✓ 英文模式仍无中文残留" || echo "! 英文模式检查有残留，请复查"
node tools/audit-bank.js >/dev/null 2>&1 && echo "✓ 题库结构 OK" || echo "! 题库结构有问题，请复查"

git add -A
git commit -q -m "chore: 仓库更名为 $NEW_REPO，同步所有引用

- GitHub 仓库：$OLD_SLUG → $NEW_SLUG（旧链接 301 重定向）
- 更新 remote、update.js 的 REPO、桌面壳 API、version.json、build 脚本与文档"

GIT_SSH_COMMAND="ssh -i \"$HOME/.ssh/metre_github\" -o IdentitiesOnly=yes" git push origin main
echo
echo "✓ 完成。新地址：https://github.com/$NEW_SLUG"
echo "  提示：GitHub 会保留旧地址的重定向，但建议把 README 与各处链接都换成新名。"
