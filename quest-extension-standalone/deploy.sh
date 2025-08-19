#!/bin/bash

# Quest Extension 部署脚本

echo "🚀 开始构建 Quest Extension..."

# 检查必要文件
echo "📋 检查必要文件..."
required_files=("manifest.json" "popup.html" "popup.js" "background.js" "content-script.js" "config.js" "api-service.js" "storage-service.js")
for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        echo "❌ 缺少必要文件: $file"
        exit 1
    fi
done

echo "✅ 所有必要文件检查通过"

# 创建构建目录
echo "📁 创建构建目录..."
build_dir="build"
rm -rf "$build_dir"
mkdir -p "$build_dir"

# 复制文件到构建目录
echo "📦 复制文件到构建目录..."
cp -r manifest.json popup.html popup.js background.js content-script.js config.js api-service.js storage-service.js "$build_dir/"
cp -r icons "$build_dir/"

# 创建生产版本（移除开发相关文件）
echo "🏭 创建生产版本..."
cd "$build_dir"

# 创建ZIP包
echo "📦 创建ZIP包..."
zip -r ../quest-extension-production.zip . -x "*.DS_Store" "*.git*"

echo "✅ 构建完成！"
echo "📦 扩展包: quest-extension-production.zip"
echo "📁 构建目录: $build_dir/"
echo ""
echo "🔧 安装说明:"
echo "1. 打开 Chrome 浏览器"
echo "2. 访问 chrome://extensions/"
echo "3. 开启开发者模式"
echo "4. 点击'加载已解压的扩展程序'"
echo "5. 选择 '$build_dir' 文件夹"
echo ""
echo "🎉 扩展安装完成！"
