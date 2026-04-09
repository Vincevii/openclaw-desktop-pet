# 🐱 Desktop Pet - 桌面像素宠物

多 LLM 智能桌面宠物助手

## 功能

- 🎮 **像素风格宠物** - 桌面浮动，带动画效果（呼吸、眨眼、思考、说话）
- 🖱️ **拖拽移动** - 鼠标拖拽宠物到任意位置
- 🤖 **多模型切换** - 支持 Grok 4.20 / GLM-5 / DeepSeek V3.2 / MiniMax M2.7 / GPT-5.4
- 🎤 **语音输入** - Web Speech API 语音识别（Chrome）
- 💬 **聊天界面** - 双击宠物或自动弹出对话框
- 🔒 **安全设计** - API Key 在主进程中处理，不暴露给渲染进程
- 💾 **本地存储** - API Key 本地保存

## 快速开始

```bash
cd desktop-pet
npm install
npm start
```

## 系统要求

- **Node.js** 18+ (推荐 22)
- **Electron** 33+
- macOS / Windows / Linux
- OpenRouter API Key (`sk-or-v1-...`)

## 使用

1. 启动后在聊天窗口底部输入 OpenRouter API Key
2. 从下拉菜单选择 LLM 模型
3. 输入问题或点击 🎤 语音输入
4. 拖拽宠物移动位置，双击打开/关闭聊天窗口

## 项目结构

```
desktop-pet/
├── main.js         # Electron 主进程（窗口管理、IPC、LLM调用）
├── preload.js      # 安全桥接层
├── package.json    # 依赖配置
├── src/
│   ├── index.html  # 宠物窗口（32x32 像素画布）
│   ├── chat.html   # 聊天窗口
│   ├── pet.js      # 像素宠物动画与拖拽
│   ├── llm.js      # LLM 集成模块
│   ├── voice.js    # 语音输入模块
│   ├── renderer.js # 聊天逻辑
│   └── styles.css  # 样式
└── README.md
```

## 兼容性说明

- 移除了废弃的 `@electron/remote`，拖拽通过 IPC 实现
- 使用 `electron.net.fetch` 替代全局 `fetch` 以确保主进程网络兼容
- Electron 33 完整支持 Node.js 18-22
