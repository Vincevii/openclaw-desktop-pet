# Desktop Pet - 项目规格说明书 (SPEC)

> **⚠️ 这是项目的官方规格说明文档。** 所有开发必须遵守此文件。
> 如有变更，必须同步更新此文档（通过 `git commit` 触发自动更新）。

---

## 1. 项目概述

| 属性 | 值 |
|------|-----|
| 项目名称 | Desktop Pet (桌面像素宠物) |
| 类型 | 桌面应用 (Electron) |
| 核心功能 | 像素风格桌面宠物 + 多 LLM 聊天助手 |
| 目标用户 | 想要桌面宠物陪伴 + AI 聊天的用户 |
| 当前版本 | 0.3.0 |

---

## 2. 设计原则

### 2.1 用户体验原则

- **轻量交互** — 宠物始终可见，双击即可聊天，无需额外操作
- **情绪反馈** — 宠物的表情和动画随对话内容变化，提供情感陪伴感
- **无侵入** — 窗口透明、始终置顶，不影响正常工作和娱乐
- **跨平台** — 支持 macOS / Windows / Linux
- **清晰可辨** — 宠物图像必须清晰可辨，一眼能看出是什么动物/角色

### 2.2 技术原则

- **安全第一** — API Key 仅在主进程处理，绝不暴露给渲染进程
- **零构建** — 纯 Vanilla JS，无需 webpack/vite 等构建工具
- **离线存储** — 所有数据本地保存，不上传任何用户信息
- **多后端支持** — 支持 OpenRouter 和 MiniMax Code Plan 两种 LLM 接入方式

---

## 3. 系统架构

### 3.1 进程模型

```
┌──────────────────────────────────────────────────────────────┐
│                        主进程 (main.js)                      │
│  • 窗口创建与管理                                             │
│  • IPC 消息路由                                               │
│  • LLM API 调用 (OpenRouter / MiniMax)                      │
│  • electron-store (配置存储)                                  │
│  • 设置对话框管理                                             │
└──────────────────────────────────────────────────────────────┘
                              ↕ IPC
┌────────────────────────┬────────────────────────────────────┐
│    宠物窗口 (index.html) │         聊天窗口 (chat.html)        │
│    • 256×256 像素画布    │    • 消息列表 + 输入框             │
│    • 拖拽交互           │    • 模型选择下拉框                  │
│    • 动画状态机         │    • 语音输入按钮                    │
│    • 粒子特效           │    • 设置按钮 (API Key)              │
└────────────────────────┴────────────────────────────────────┘
```

### 3.2 安全架构

| 安全措施 | 实现方式 |
|----------|----------|
| Context Isolation | ✅ 启用，nodeIntegration 禁用 |
| IPC 白名单 | 仅暴露安全方法 |
| API Key 保护 | 主进程存储，渲染进程不可见，通过设置对话框管理 |
| 设置分离 | API Key 等敏感配置通过专用设置对话框修改，不在主界面暴露 |

### 3.3 窗口规格

| 窗口 | 尺寸 | 透明 | 置顶 | 可拖拽 | 可调整大小 |
|------|------|------|------|--------|------------|
| 宠物窗口 | 256×256 | ✅ | ✅ | ✅ (拖拽移动) | ❌ |
| 聊天窗口 | 420×520 | ✅ | ✅ | ❌ | ✅ (最小 350×400) |
| 设置对话框 | 400×300 | ✅ | ✅ | ❌ | ❌ |

---

## 4. 功能规格

### 4.1 宠物动画系统

#### 4.1.1 状态机

| 状态 | 触发条件 | 动画特效 | 自动返回 |
|------|----------|----------|----------|
| `IDLE` | 默认 | 漂浮 + 随机微动作 | — |
| `HAPPY` | 检测到开心关键词 | ⭐ 星星粒子 | 120帧后 |
| `SAD` | 检测到悲伤关键词 | 💧 汗滴粒子 | 180帧后 |
| `LOVE` | 检测到喜爱关键词 | ❤️ 心形粒子 | 140帧后 |
| `SLEEPING` | — | 💤 ZZZ 漂浮 | 300帧后 |
| `EATING` | 检测到食物关键词 | — | 200帧后 |
| `THINKING` | LLM 调用中 | 💭 问号气泡 | 手动清除 |
| `SPEAKING` | LLM 响应中 | 💬 波动气泡 | 手动清除 |

#### 4.1.2 空闲微动作

每隔 90-200 帧随机执行：
`breathe` | `lookL` | `lookR` | `wag` | `shake` | `sweat` | `stretch`

#### 4.1.3 粒子系统

| 粒子 | 颜色 | 生成条件 |
|------|------|----------|
| ❤️ 心形 | `#FF6B9D` | `state === LOVE`，每 12 帧 |
| ⭐ 星星 | `#F39C12` | `state === HAPPY`，每 20 帧 |
| 💤 ZZZ | `#9B59B6` | `state === SLEEPING`，每 40 帧 |
| 💧 汗滴 | `#5DADE2` | `state === SAD`，每 35 帧 |

### 4.2 聊天系统

#### 4.2.1 LLM 集成

支持两种接入方式：

**OpenRouter:**
- API 端点: `https://openrouter.ai/api/v1/chat/completions`
- 模型: 通过下拉框选择

**MiniMax Code Plan:**
- API 端点: `https://api.minimax.chat/v1/text/chatcompletion_pro`
- 需要 `MINIMAX_API_KEY` 环境变量或配置

#### 4.2.2 情感检测

根据 LLM 回复内容关键词匹配宠物情绪：

| 情绪 | 关键词示例 |
|------|-----------|
| love | 爱你、喜欢、love、好可爱、加油、amazing、wonderful |
| happy | 哈哈、开心、happy、lol、有意思、good、nice |
| sad | 难过、伤心、抱歉、sorry、sad、unfortunately |
| eat | 吃、饿了、美食、eat、food、点心 |

#### 4.2.3 消息类型

| 类型 | 来源 | 显示样式 |
|------|------|----------|
| `user` | 用户输入 | 右对齐，气泡样式 |
| `bot` | LLM 回复 | 左对齐，气泡样式 |
| `thinking` | LLM 调用中 | 左对齐，"思考中..." |
| `system` | 系统消息 | 居中，警告样式 |

### 4.3 支持的 LLM 模型

#### OpenRouter

| 模型 ID | 显示名称 |
|---------|----------|
| `x-ai/grok-4.20` | Grok 4.20 |
| `z-ai/glm-5-turbo` | GLM-5 Turbo |
| `deepseek/deepseek-v3.2` | DeepSeek V3.2 |
| `minimax/minimax-m2.7` | MiniMax M2.7 |
| `openai/gpt-5.4` | GPT-5.4 |

#### MiniMax Code Plan

| 模型 ID | 显示名称 |
|---------|----------|
| `MiniMax-Text-01` | MiniMax Text 01 |

### 4.4 语音输入

- **方案**: Web Speech API (`SpeechRecognition`)
- **语言**: `zh-CN`（简体中文）
- **兼容性**: 仅 Chrome/Edge 支持，其他浏览器显示提示
- **交互**: 点击 🎤 按钮开始，再次点击停止
- **降级**: 不支持时显示"浏览器不支持语音识别"

### 4.5 皮肤系统

#### 4.5.1 内置皮肤

存储在 `skin-registry.js`，每个皮肤包含：
- `id`: 唯一标识符
- `name`: 显示名称
- `frames`: 各状态的像素数据（parts、eye、mouth）

**设计原则**: 像素艺术必须简洁清晰，一眼能辨认出是什么角色

#### 4.5.2 自定义皮肤

- 支持上传 32×32 PNG 文件
- 验证：尺寸必须精确 32×32
- 存储：`localStorage`（base64 data URL）
- 管理：切换 / 删除自定义皮肤

---

## 5. IPC 契约

### 5.1 渲染进程 → 主进程

| IPC 通道 | 方向 | 载荷 | 说明 |
|----------|------|------|------|
| `toggle-chat` | send | — | 切换聊天窗口显示 |
| `open-chat` | send | — | 打开聊天窗口 |
| `close-chat` | send | — | 关闭聊天窗口 |
| `open-settings` | send | — | 打开设置对话框 |
| `pet-drag-start` | send | `{mouseX, mouseY}` | 开始拖拽 |
| `pet-drag-move` | send | `{screenX, screenY}` | 拖拽中 |
| `pet-drag-end` | send | — | 结束拖拽 |
| `call-llm` | invoke | `{model, messages}` | 调用 LLM |
| `get-settings` | invoke | — | 获取设置 |
| `save-settings` | invoke | `{settings}` | 保存设置 |

### 5.2 preload.js 暴露的 API

```javascript
window.petAPI = {
  toggleChat: () => {},
  openChat: () => {},
  closeChat: () => {},
  openSettings: () => {},
  callLLM: (payload) => {},  // returns Promise<{content}|{error}>
  getSettings: () => {},       // returns Promise<{apiKey, provider, ...}>
  saveSettings: (settings) => {},
  dragStart: (pos) => {},
  dragMove: (pos) => {},
  dragEnd: () => {}
};
```

---

## 6. 设置管理

### 6.1 设置对话框

通过专用设置对话框管理，不在主界面暴露：
- API Key（OpenRouter 或 MiniMax）
- LLM Provider 选择（OpenRouter / MiniMax）
- 主题设置（未来）

### 6.2 存储

使用 `electron-store` 本地加密存储：
```javascript
{
  provider: 'openrouter' | 'minimax',
  openrouterApiKey: 'sk-or-v1-...',
  minimaxApiKey: '...',
  selectedModel: '...',
  selectedSkin: 'cat-blue'
}
```

---

## 7. 文件结构

```
desktop-pet/
├── AGENTS.md
├── README.md
├── main.js                # Electron 主进程 + 设置管理
├── preload.js             # IPC 桥接
├── package.json
└── src/
    ├── index.html         # 宠物窗口 (256×256)
    ├── chat.html          # 聊天窗口
    ├── settings.html      # 设置对话框
    ├── styles.css         # 共享样式
    ├── pet.js             # 宠物动画 & 状态机
    ├── skin-manager.js    # 皮肤管理
    ├── skin-registry.js   # 内置皮肤数据
    ├── renderer.js        # 聊天逻辑
    └── voice.js           # 语音输入
```

---

## 8. 约束与限制

| 约束 | 说明 |
|------|------|
| Electron 版本 | 必须 ≥33（完整支持 Node.js 18-22） |
| Node.js 版本 | 必须 ≥18 |
| 浏览器 | 语音输入仅 Chrome/Edge 支持 |
| API Key | 支持 OpenRouter 格式 (`sk-or-v1-...`) 和 MiniMax |
| 皮肤尺寸 | 自定义皮肤必须精确 32×32 PNG |
| 宠物窗口 | 固定 256×256，不可调整大小 |

---

## 9. 待办 / 已知问题

- [x] 宠物窗口太小 (128→256)
- [x] 宠物图像不清晰（简化像素艺术）
- [ ] 语音输入在 Electron 中不稳定
- [ ] 聊天窗口样式优化
- [x] API Key 外露（移至设置对话框）
- [x] MiniMax Code Plan 支持

---

## 10. 变更日志

| 版本 | 日期 | 变更内容 |
|------|------|----------|
| 0.3.0 | 2026-04-12 | 增大宠物窗口、优化像素艺术、设置对话框、MiniMax 支持 |
| 0.2.0 | 2026-04-09 | 新增 6 个怪物皮肤、皮肤系统重构 |
| 0.1.0 | 2026-04-07 | 初始版本，基础宠物 + 聊天 + 语音 |

---

> **📝 更新说明**: 本文件由 `scripts/update-agent-md.js` 自动生成。
> 代码变更后执行 `git commit` 会自动同步更新。
