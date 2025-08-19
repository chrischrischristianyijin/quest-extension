#!/bin/bash

# Quest Extension 项目清理脚本
# 删除不需要的文件，只保留独立的扩展项目

echo "🧹 开始清理 Quest Extension 项目..."

# 确认操作
read -p "⚠️  这将删除重复的扩展版本和不需要的文件，只保留 quest-extension-standalone/。确定继续吗？(y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ 操作已取消"
    exit 1
fi

echo "🗑️  开始删除不需要的文件..."

# 删除重复的扩展版本
echo "📦 删除重复的扩展版本..."
rm -rf quest-extension-release
rm -rf quest-extension-only
rm -rf src/extension

# 删除构建和分发文件
echo "🏗️  删除构建文件..."
rm -rf dist
rm -rf node_modules

# 删除配置文件
echo "⚙️  删除配置文件..."
rm -f package.json
rm -f package-lock.json

# 删除系统文件
echo "💻 删除系统文件..."
find . -name ".DS_Store" -type f -delete
find . -name "Thumbs.db" -type f -delete

# 删除旧的README
echo "📚 删除旧文档..."
rm -f README.md

# 删除src目录（如果为空）
if [ -d "src" ] && [ -z "$(ls -A src)" ]; then
    echo "📁 删除空的src目录..."
    rmdir src
fi

# 更新.gitignore文件
echo "🔧 更新.gitignore文件..."
cat > .gitignore << 'EOF'
# macOS
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# Chrome Extension
*.crx
*.pem
*.zip

# Build
build/
dist/

# Logs
*.log

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
Thumbs.db
EOF

echo "✅ 清理完成！"
echo ""
echo "📁 现在你的项目结构应该是："
echo "quest-extension/"
echo "├── quest-extension-standalone/  # 🎯 独立的扩展项目（保留）"
echo "├── .git/                        # Git仓库（保留）"
echo "├── .gitignore                   # Git忽略文件（已更新）"
echo "└── cleanup-project.sh           # 本清理脚本"
echo ""
echo "🎉 项目现在非常干净！"
echo ""
echo "🔧 下一步操作："
echo "1. 进入 quest-extension-standalone/ 目录"
echo "2. 运行 ./deploy.sh 构建扩展"
echo "3. 在Chrome中测试扩展"
echo ""
echo "💡 建议："
echo "- 将 quest-extension-standalone/ 作为新的Git仓库"
echo "- 或者将整个项目重新初始化为Git仓库"
