# Quest Extension - 独立版本

这是一个独立的浏览器扩展，用于收集和保存网页见解到你的Quest空间。

## 🚀 功能特性

- **Google OAuth登录** - 使用Google账户快速登录
- **见解收集** - 从任何网页收集见解并保存
- **标签管理** - 为见解添加自定义标签
- **用户空间** - 个人见解管理空间
- **API集成** - 与Quest后端API完全集成

## 📁 项目结构

```
quest-extension-standalone/
├── manifest.json          # 扩展清单文件
├── popup.html            # 扩展弹窗界面
├── popup.js              # 弹窗逻辑
├── background.js          # 后台脚本
├── content-script.js      # 内容脚本
├── config.js              # 配置文件
├── api-service.js         # API服务
├── storage-service.js     # 存储服务
├── icons/                 # 扩展图标
└── README.md             # 说明文档
```

## 🔧 安装方法

### 1. 开发模式安装

1. 打开Chrome浏览器，进入 `chrome://extensions/`
2. 开启"开发者模式"
3. 点击"加载已解压的扩展程序"
4. 选择 `quest-extension-standalone` 文件夹

### 2. 生产环境安装

1. 运行 `npm run build` 构建扩展
2. 将构建后的文件打包为 `.crx` 文件
3. 在Chrome扩展页面安装

## ⚙️ 配置说明

### API配置

在 `config.js` 文件中配置你的后端API：

```javascript
export const config = {
    API_BASE: 'https://your-api-domain.com/api/v1',
    // ... 其他配置
};
```

### Google OAuth配置

确保你的后端API提供以下端点：

- `GET /auth/google/config` - 返回Google OAuth客户端ID
- `POST /auth/google/callback` - 处理OAuth回调

## 🔌 API接口

扩展需要以下API接口：

### 认证接口
- `GET /auth/google/config` - 获取Google OAuth配置
- `POST /auth/google/callback` - Google OAuth回调处理
- `POST /auth/logout` - 用户登出

### 见解接口
- `POST /insights` - 保存见解
- `GET /insights` - 获取见解列表

### 用户接口
- `GET /user/profile` - 获取用户资料
- `GET /user-tags` - 获取用户标签

## 🛠️ 开发说明

### 模块化架构

扩展使用ES6模块化架构：

- **`config.js`** - 集中管理所有配置
- **`api-service.js`** - 处理所有API请求
- **`storage-service.js`** - 管理本地存储
- **`popup.js`** - 主要业务逻辑

### 存储机制

- 使用Chrome扩展的 `chrome.storage.local` API
- 支持用户会话、标签、设置等数据持久化
- 自动同步登录状态

### 错误处理

- 完整的错误处理机制
- 用户友好的错误提示
- 网络请求失败时的降级处理

## 📱 使用流程

1. **安装扩展** - 在Chrome中加载扩展
2. **登录账户** - 点击扩展图标，使用Google账户登录
3. **收集见解** - 在任意网页上点击扩展图标
4. **添加标签** - 为见解选择合适的标签
5. **保存见解** - 点击保存按钮完成收集

## 🔒 安全特性

- 使用HTTPS进行API通信
- OAuth 2.0认证流程
- 本地存储数据加密
- 权限最小化原则

## 🚨 故障排除

### 常见问题

1. **登录失败** - 检查网络连接和API配置
2. **扩展无响应** - 重新加载扩展或重启浏览器
3. **数据同步失败** - 检查后端API状态

### 调试方法

1. 打开Chrome开发者工具
2. 查看Console标签页的错误信息
3. 检查Network标签页的API请求状态

## 📞 技术支持

如有问题，请检查：

1. 后端API是否正常运行
2. 网络连接是否正常
3. 浏览器控制台是否有错误信息
4. 扩展权限是否正确配置

## 📄 许可证

本项目遵循MIT许可证。 