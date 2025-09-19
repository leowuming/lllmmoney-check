# 🚀 API Key 检测工具

基于 Next.js 构建的现代化 API Key 检测工具，支持批量检测各种 AI API 提供商的 API Key 是否有效，包括余额查询、模型列表获取等功能。

## ✨ 主要功能

- 🔑 **批量检测**: 支持同时检测多个 API Key
- 🏢 **多提供商支持**: 支持 OpenAI、Anthropic、Google Gemini、X AI、OpenRouter、Groq、GitHub Models、SiliconFlow、DeepSeek、Moonshot、Aliyun、Zhipu 等
- 💰 **余额查询**: 支持查询部分提供商的账户余额
- 📋 **模型列表**: 动态获取各提供商的可用模型列表
- 📊 **结果分类**: 自动将检测结果分为有效、低额、零额、限流、无效、重复等类别
- 📁 **文件导入**: 支持 .txt 文件批量导入 API Key
- 📤 **结果导出**: 支持将检测结果导出为 CSV 文件
- 🔍 **搜索过滤**: 支持在结果中搜索和过滤
- 🌐 **代理支持**: 内置代理功能，解决跨域问题

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

打开 [http://localhost:3000](http://localhost:3000) 即可使用 API Key 检测工具。

## 🎯 使用说明

### 1. 选择 API 提供商
从下拉菜单中选择要检测的 API 提供商，系统会自动填充默认的 Base URL 和模型。

### 2. 配置参数
- **Base URL**: 可以自定义 API 基础地址
- **模型**: 可以手动输入模型名称或点击"获取模型"按钮从 API 获取可用模型列表
- **最低余额阈值**: 设置判断低余额的阈值
- **并发请求数**: 设置同时检测的 API Key 数量

### 3. 输入 API Keys
在文本框中输入要检测的 API Keys，支持以下格式：
- 多个 Key 用英文逗号分隔
- 多个 Key 用分号分隔
- 每个 Key 一行

也可以通过"导入文件"按钮上传 .txt 文件。

### 4. 开始检测
点击"开始检测"按钮，系统会自动检测所有 API Key 并显示进度。

### 5. 查看结果
检测结果会按类别显示在右侧面板中：
- **有效**: 可以正常使用的 API Key
- **低额**: 余额低于阈值的 API Key
- **零额**: 余额为 0 的 API Key
- **限流**: 被限流的 API Key
- **无效**: 无效的 API Key
- **重复**: 重复的 API Key

### 6. 导出结果
点击"导出结果"按钮可以将检测结果导出为 CSV 文件。

## 🏗️ 技术架构

### 前端技术栈
- **Next.js 15**: React 全栈框架
- **TypeScript 5**: 类型安全的 JavaScript
- **Tailwind CSS 4**: 实用优先的 CSS 框架
- **shadcn/ui**: 高质量的 UI 组件库
- **Lucide React**: 美观的图标库

### 后端技术栈
- **Next.js API Routes**: 服务端 API
- **代理请求**: 解决跨域问题的代理服务
- **TypeScript**: 类型安全的后端代码

## 📁 项目结构

```
src/
├── app/
│   ├── api-key-checker/          # API Key 检测工具页面
│   └── api/
│       ├── check-api-key/        # 检测 API Key 的 API
│       ├── get-models/           # 获取模型列表的 API
│       └── proxy/                # 代理请求的 API
├── components/
│   └── ui/                       # shadcn/ui 组件
├── hooks/                        # React hooks
├── lib/
│   ├── providers.ts              # Provider 配置
│   └── utils.ts                 # 工具函数
└── types/
    └── api-key-checker.ts        # 类型定义
```

## 🔧 配置说明

### Provider 配置
在 `src/lib/providers.ts` 中可以配置支持的 API 提供商：

```typescript
export const PROVIDERS: Record<string, ProviderConfig> = {
  openai: {
    id: 'openai',
    label: 'OpenAI',
    icon: '🤖',
    hasBalance: false,
    defaultBase: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    checkFunction: 'checkOpenAIToken',
    fetchModels: 'fetchOpenAIModels'
  },
  // ... 其他提供商配置
};
```

### 添加新的 Provider
1. 在 `providers.ts` 中添加新的 Provider 配置
2. 在 `check-api-key/route.ts` 中实现检测函数
3. 在 `get-models/route.ts` 中实现模型获取函数

## 🛡️ 安全说明

- 所有 API Key 检测都在服务端进行，不会暴露给客户端
- 代理请求会过滤敏感的响应头
- 支持 CORS 跨域请求

## 📝 开发说明

### 添加新的检测功能
1. 在 `check-api-key/route.ts` 中添加新的检测函数
2. 在 `providers.ts` 中配置对应的 Provider
3. 在 `get-models/route.ts` 中添加模型获取函数

### 自定义 UI
- 使用 shadcn/ui 组件库构建界面
- 可以通过 Tailwind CSS 自定义样式
- 支持响应式设计

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目。

## 📄 许可证

MIT License

---

基于 [Z.ai](https://chat.z.ai) 构建 🚀
