# 🐱 Desktop Pet - 桌面像素宠物

多 LLM 智能桌面宠物助手

## 功能

- 🎮 **像素风格宠物** - 桌面浮动，带动画效果
- 🤖 **多模型切换** - 支持 Grok 4.20 / GLM-5 / DeepSeek V3.2 / MiniMax M2.7 / GPT-5.4
- 🎤 **语音输入** - Web Speech API 语音识别
- 💬 **聊天界面** - 点击宠物弹出对话框
- 💾 **本地存储** - API Key 本地保存

## 快速开始

```bash
cd desktop-pet
npm install
npm start
```

## 配置

1. 在聊天窗口底部输入你的 **OpenRouter API Key** (`sk-or-v1-...`)
2. 从下拉菜单选择 LLM 模型
3. 输入问题或点击 🎤 语音输入

## 项目结构

```
desktop-pet/
├── main.js        # Electron 主进程
├── preload.js     # 安全桥接
├── package.json   # 依赖配置
├── src/
│   ├── index.html # 宠物窗口
│   ├── chat.html  # 聊天窗口
│   ├── pet.js     # 像素宠物动画
│   ├── llm.js     # LLM 集成
│   ├── voice.js   # 语音输入
│   ├── renderer.js# 聊天逻辑
│   └── styles.css # 样式
└── assets/        # 图片资源
```

## 运行要求

- macOS / Windows / Linux
- Node.js 18+
- OpenRouter API Key
