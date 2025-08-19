# 🚀 Quest Extension 快速开始指南

## 📋 前置要求

- Chrome 浏览器（推荐最新版本）
- 后端API服务正常运行
- Google OAuth 配置完成

## ⚡ 5分钟快速开始

### 1. 构建扩展
```bash
cd quest-extension-standalone
./deploy.sh
```

### 2. 安装扩展
1. 打开 Chrome 浏览器
2. 访问 `chrome://extensions/`
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择 `build/` 文件夹

### 3. 测试扩展
1. 点击 Chrome 工具栏中的扩展图标
2. 使用 Google 账户登录
3. 在任意网页上收集见解

## 🔧 配置说明

### API配置
编辑 `config.js` 文件：
```javascript
export const config = {
    API_BASE: 'https://your-api-domain.com/api/v1',
    // ... 其他配置
};
```

### 权限配置
确保 `manifest.json` 包含必要权限：
- `storage` - 本地存储
- `tabs` - 访问标签页
- `scripting` - 执行脚本
- `identity` - Google OAuth

## 🧪 开发模式

### 实时开发
1. 在 `quest-extension-standalone/` 目录下修改文件
2. 在 Chrome 扩展页面点击"重新加载"
3. 扩展会自动更新

### 调试技巧
1. 右键扩展图标 → "检查弹出内容"
2. 查看 Console 标签页的错误信息
3. 使用 Chrome DevTools 调试

## 📱 功能测试

### 基本功能
- [ ] 扩展图标显示正常
- [ ] 弹窗界面正常打开
- [ ] Google 登录流程正常
- [ ] 见解保存功能正常
- [ ] 标签选择功能正常

### 高级功能
- [ ] 自动获取当前页面URL
- [ ] 用户会话持久化
- [ ] 标签同步功能
- [ ] 错误处理机制

## 🚨 常见问题

### 扩展无法加载
- 检查文件路径是否正确
- 确认 manifest.json 格式正确
- 查看 Chrome 扩展页面的错误信息

### 登录失败
- 检查后端API是否正常运行
- 确认 Google OAuth 配置正确
- 查看浏览器控制台的错误信息

### 功能异常
- 检查网络连接
- 确认API端点配置正确
- 查看扩展权限是否完整

## 🔗 相关资源

- [Chrome 扩展开发文档](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 指南](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Chrome Identity API](https://developer.chrome.com/docs/extensions/reference/identity/)

## 📞 获取帮助

如果遇到问题：
1. 查看 README.md 详细文档
2. 检查浏览器控制台错误信息
3. 确认后端API状态
4. 查看扩展权限配置

---

**🎉 恭喜！你的 Quest Extension 已经准备就绪！**
