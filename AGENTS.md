# Desktop Pet - Agent Specification

> ⚠️ **This file is auto-generated.** Do not edit manually. Changes will be overwritten on every git commit.
> Generated: 2026-04-12

## Project Overview

**Name:** Desktop Pet (桌面像素宠物)  
**Type:** Desktop Application (Electron)  
**Description:** 桌面像素宠物 - 多LLM智能助手  
**Version:** 0.2.0  
**Tech Stack:** Electron 33+, Node.js 18+, vanilla JavaScript/CSS/HTML

## Architecture

### Process Model

```
┌─────────────────────────────────────────────────────────────┐
│                      MAIN PROCESS                           │
│  main.js                                                    │
│  ├── Window Management (BrowserWindow)                     │
│  ├── IPC Handlers (ipcMain)                                │
│  ├── LLM API Calls (net.fetch → OpenRouter)                │
│  ├── Secure API Key Storage (electron-store)               │
│  └── Drag State Management                                 │
└─────────────────────────────────────────────────────────────┘
                              │ IPC (invoke/send)
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    RENDERER PROCESS(ES)                     │
│                                                              │
│  ┌─────────────────┐      ┌─────────────────┐              │
│  │  Pet Window     │      │  Chat Window    │              │
│  │  src/index.html │      │  src/chat.html  │              │
│  │  └── pet.js     │      │  └── renderer.js│              │
│  │  └── skin-*     │      │  └── voice.js   │              │
│  └─────────────────┘      └─────────────────┘              │
│                                                              │
│  Shared via preload.js (contextBridge):                     │
│  ├── petAPI.openChat() / closeChat() / toggleChat()        │
│  ├── petAPI.callLLM({model, apiKey, messages})             │
│  └── petAPI.dragStart/Move/End()                           │
└─────────────────────────────────────────────────────────────┘
```

### Window Architecture

| Window | Size | Transparency | Always On Top | Resizable | Purpose |
|--------|------|--------------|---------------|-----------|---------|
| Pet | 128×128 | ✅ | ✅ | ❌ | Pixel sprite display + drag |
| Chat | 420×520 | ✅ | ✅ | ✅ | Chat UI + voice input |

### Security Model

- **Context Isolation:** Enabled (no nodeIntegration)
- **API Key Protection:** LLM calls made in main process, API key never exposed to renderer
- **IPC Bridge:** Only whitelisted methods exposed via `contextBridge`

## Module Inventory

### Core Modules

| File | Responsibility | Public API |
|------|----------------|------------|
| `main.js` | App lifecycle, window creation, IPC handlers, LLM API proxy | IPC: `pet-drag-start, pet-drag-move, pet-drag-end, toggle-chat, open-chat, ...` |
| `preload.js` | Secure IPC bridge | `window.petAPI.*` |
| `src/pet.js` | Pet animation, state machine, particle effects | `window.setPetState()`, `window.petEmote()`, `window.petGetSkins()`, etc. |
| `src/skin-manager.js` | Skin loading, rendering, custom PNG upload | `SkinManager.*` |
| `src/skin-registry.js` | Built-in skin definitions (pixel art data) | `SKINS`, `EYES`, `BLUSH` |
| `src/renderer.js` | Chat message handling, history, emotion detection | `LLM.*` |
| `src/voice.js` | Web Speech API integration | `Voice.*`, `Voice.toggle()` |

### Asset Files

| File | Purpose |
|------|---------|
| `src/index.html` | Pet window container (32×32 canvas) |
| `src/chat.html` | Chat window UI |
| `src/styles.css` | Shared + page-specific styles |

### Dependencies

**Production:** electron-store  
**Dev:** electron

## Data Flow

### Chat Flow

```
User Input → chat.html#user-input
                    ↓
              LLM.send(userMessage)
                    ↓
         ┌─ Add to history (this.history)
         ├─ Show "thinking..." indicator
         └─ window.setPetState(THINKING)
                    ↓
         petAPI.callLLM({model, apiKey, messages})
                    ↓
         IPC → main.js 'call-llm' handler
                    ↓
         net.fetch('https://openrouter.ai/api/v1/chat/completions')
                    ↓
         Response ← IPC
                    ↓
         ┌─ LLM.addMessage('bot', content)
         ├─ LLM.history.push({role: 'assistant', content})
         ├─ LLM.detectEmotion(text) → petEmote(emotion)
         └─ setTimeout → setPetState(IDLE)
```

### Emotion Detection Keywords

| Emotion | Keywords (ZH/EN) |
|----------|------------------|
| love |  |
| happy |  |
| sad |  |
| eat |  |

## Skin System

### Built-in Skins

- `cat-blue` (🐱 像素猫)
- `dragon-green` (🐉 小绿龙)
- `fox-orange` (🦊 小狐狸)
- `bunny-pink` (🐰 小白兔)
- `slime-purple` (👾 小紫兽)
- `ghost-white` (👻 小幽灵)
- `robot-blue` (🤖 小机器人)
- `werewolf-silver` (🌙 小狼人)
- `octopus-pink` (🐙 小章鱼)
- `alien-green` (👽 小外星人)

### Custom PNG Upload

1. User selects 32×32 PNG file
2. Validated: must be exactly 32×32 pixels
3. Stored in `localStorage` as base64 data URL
4. Rendered via `ctx.drawImage()` with state overlays

## State Machine (Pet)

### States

```javascript
STATES = {
  IDLE: 'idle',
  HAPPY: 'happy',
  SAD: 'sad',
  SLEEPING: 'sleeping',
  EATING: 'eating',
  LOVE: 'love',
  THINKING: 'thinking',
  SPEAKING: 'speaking',
}
```

### Idle Micro-Actions

breathe, lookL, lookR, wag, shake, sweat, stretch

### Particle Systems

| Type | Spawn Condition | Color |
|------|-----------------|-------|
| Hearts | `state === LOVE` every 12 frames | `#FF6B9D` |
| Stars | `state === HAPPY` every 20 frames | `#F39C12` |
| ZZZ | `state === SLEEPING` every 40 frames | `#9B59B6` |
| Sweat | `state === SAD` every 35 frames | `#5DADE2` |

## Supported LLM Models

| Model ID | Display Name |
|----------|--------------|
| `x-ai/grok-4.20` | Grok 4.20 |
| `z-ai/glm-5-turbo` | GLM-5 Turbo |
| `deepseek/deepseek-v3.2` | DeepSeek V3.2 |
| `minimax/minimax-m2.7` | MiniMax M2.7 |
| `openai/gpt-5.4` | GPT-5.4 |

API Endpoint: `https://openrouter.ai/api/v1/chat/completions`

## Voice Input

- **API:** Web Speech API (`SpeechRecognition`)
- **Language:** `zh-CN`
- **Browser Support:** Chrome only (graceful fallback)

## File Structure

```
desktop-pet/
├── AGENTS.md
├── README.md
├── main.js
├── package.json
├── preload.js
├── src/chat.html
├── src/index.html
├── src/llm.js
├── src/pet.js
├── src/renderer.js
├── src/skin-manager.js
├── src/skin-registry.js
├── src/styles.css
├── src/voice.js
```

## Development Notes

- **No build step required** — pure vanilla Electron
- **Node.js fetch:** Uses `electron.net.fetch` (not global `fetch`) for main process HTTP
- **Pixel art:** 32×32 canvas, `imageSmoothingEnabled = false` for crisp pixels
- **Persistence:** API keys and custom skins stored via `electron-store` / `localStorage`
