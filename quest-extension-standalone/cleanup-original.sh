#!/bin/bash

# Quest Extension 清理脚本
# 用于删除原来的混合项目文件，只保留扩展部分

echo "🧹 开始清理原始项目文件..."

# 确认操作
read -p "⚠️  这将删除原始项目中的后端和客户端文件，只保留扩展部分。确定继续吗？(y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ 操作已取消"
    exit 1
fi

# 备份重要文件
echo "📦 备份重要文件..."
backup_dir="backup-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup_dir"

# 备份配置文件
cp -r ../src/config.js "$backup_dir/" 2>/dev/null || echo "⚠️  无法备份 config.js"
cp -r ../supabase/config.js "$backup_dir/" 2>/dev/null || echo "⚠️  无法备份 supabase config.js"

echo "✅ 重要文件已备份到: $backup_dir"

# 删除后端相关文件
echo "🗑️  删除后端相关文件..."
rm -rf ../src/server
rm -rf ../src/client
rm -rf ../src/public
rm -rf ../supabase/migrations

# 删除配置文件
rm -f ../src/config.js
rm -f ../supabase/config.js

# 删除部署和配置脚本
rm -f ../deploy.sh
rm -f ../vercel.json
rm -f ../Dockerfile
rm -f ../package.json
rm -f ../package-lock.json

# 删除文档文件
rm -f ../DEPLOYMENT*.md
rm -f ../VERCEL*.md
rm -f ../GOOGLE_LOGIN_SETUP.md
rm -f ../INSIGHT_SAVE_FIX.md
rm -f ../VERIFICATION.md

# 删除测试和诊断文件
rm -f ../test-*.js
rm -f ../check-*.js
rm -f ../diagnose-*.js
rm -f ../migrate.js
rm -f ../add-tags-*.js
rm -f ../configure-extension.js
rm -f ../package-extension.js

# 删除日志文件
rm -f ../*.log
rm -f ../src/*.log

# 删除node_modules
rm -rf ../node_modules

# 删除其他不需要的文件
rm -f ../quest-extension.zip
rm -f ../.DS_Store
rm -f ../src/.DS_Store

echo "✅ 清理完成！"
echo ""
echo "📁 现在你的项目结构应该是："
echo "quest-extension/"
echo "├── quest-extension-standalone/  # 独立的扩展项目"
echo "├── quest-extension-release/     # 原始扩展发布版本"
echo "└── .git/                        # Git仓库"
echo ""
echo "🔧 下一步操作："
echo "1. 进入 quest-extension-standalone/ 目录"
echo "2. 运行 ./deploy.sh 构建扩展"
echo "3. 在Chrome中加载扩展进行测试"
echo ""
echo "⚠️  重要提醒："
echo "- 原始项目文件已被删除，无法恢复"
echo "- 如需恢复，请查看备份目录: $backup_dir"
echo "- 建议将 quest-extension-standalone/ 作为新的Git仓库"
