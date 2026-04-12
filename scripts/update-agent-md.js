#!/usr/bin/env node
/**
 * update-agent-md.js
 * 
 * Analyzes the desktop-pet codebase and regenerates AGENTS.md.
 * This script is called by the git post-commit hook to keep AGENTS.md in sync.
 * 
 * Usage: node scripts/update-agent-md.js
 */

const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.join(__dirname, '..');

// ── File Readers ─────────────────────────────────────────────────────────────

function readFile(relPath) {
  try {
    return fs.readFileSync(path.join(PROJECT_ROOT, relPath), 'utf-8');
  } catch {
    return '';
  }
}

function readJson(relPath) {
  try {
    return JSON.parse(readFile(relPath));
  } catch {
    return null;
  }
}

function readDirJson(dir, filename) {
  const fullPath = path.join(PROJECT_ROOT, dir, filename);
  try {
    return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
  } catch {
    return null;
  }
}

// ── Code Analysis ────────────────────────────────────────────────────────────

function analyzeMainJs(content) {
  const ipcHandlers = [];
  const netFetchMatch = content.match(/net\.fetch\(['"]([^'"]+)['"]/);
  const apiEndpoint = netFetchMatch ? netFetchMatch[1] : 'N/A';
  
  // Extract IPC handlers
  const ipcOnMatches = content.matchAll(/ipcMain\.on\(['"]([^'"]+)['"]/g);
  for (const match of ipcOnMatches) ipcHandlers.push(match[1]);
  
  const ipcHandleMatches = content.matchAll(/ipcMain\.handle\(['"]([^'"]+)['"]/g);
  for (const match of ipcHandleMatches) ipcHandlers.push(match[1] + ' (async)');
  
  return { ipcHandlers, apiEndpoint };
}

function analyzePetJs(content) {
  const states = [];
  const stateMatch = content.match(/STATES\s*=\s*\{([^}]+)\}/s);
  if (stateMatch) {
    const stateLines = stateMatch[1].split(/,\s*/);
    stateLines.forEach(line => {
      const m = line.match(/(\w+):\s*['"]([^'"]+)['"]/);
      if (m) states.push({ key: m[1], value: m[2] });
    });
  }
  
  const idleActions = [];
  const idleMatch = content.match(/IDLE_ACTIONS\s*=\s*\[([^\]]+)\]/);
  if (idleMatch) {
    idleMatch[1].split(',').map(a => a.trim().replace(/['"]/g, '')).filter(Boolean)
      .forEach(a => idleActions.push(a));
  }
  
  const particles = [];
  if (content.includes('spawnHeart')) particles.push('hearts');
  if (content.includes('spawnStar')) particles.push('stars');
  if (content.includes('spawnZZZ')) particles.push('zzz');
  if (content.includes('spawnSweat')) particles.push('sweat');
  
  return { states, idleActions, particles };
}

function analyzeSkinRegistry(content) {
  const skins = [];
  const skinMatches = content.matchAll(/id:\s*['"]([^'"]+)['"][\s\S]*?name:\s*['"]([^'"]+)['"]/g);
  for (const match of skinMatches) {
    skins.push({ id: match[1], name: match[2] });
  }
  return skins;
}

function analyzeVoiceJs(content) {
  const langMatch = content.match(/lang:\s*['"]([^'"]+)['"]/);
  const lang = langMatch ? langMatch[1] : 'N/A';
  const hasSpeechRecognition = content.includes('SpeechRecognition');
  return { lang, hasSpeechRecognition };
}

function analyzeRendererJs(content) {
  const emotionKeywords = {};
  const loveKws = content.match(/loveKws\s*=\s*\[([^\]]+)\]/)?.[1] || '';
  const happyKws = content.match(/happyKws\s*=\s*\[([^\]]+)\]/)?.[1] || '';
  const sadKws = content.match(/sadKws\s*=\s*\[([^\]]+)\]/)?.[1] || '';
  const eatKws = content.match(/eatKws\s*=\s*\[([^\]]+)\]/)?.[1] || '';
  
  emotionKeywords.love = loveKws.match(/['"]([^'"]+)['"]/g)?.map(k => k.replace(/['"]/g, '')) || [];
  emotionKeywords.happy = happyKws.match(/['"]([^'"]+)['"]/g)?.map(k => k.replace(/['"]/g, '')) || [];
  emotionKeywords.sad = sadKws.match(/['"]([^'"]+)['"]/g)?.map(k => k.replace(/['"]/g, '')) || [];
  emotionKeywords.eat = eatKws.match(/['"]([^'"]+)['"]/g)?.map(k => k.replace(/['"]/g, '')) || [];
  
  return { emotionKeywords };
}

function analyzePackageJson(content) {
  const pkg = readJson('package.json');
  if (!pkg) return { deps: [], devDeps: [] };
  return {
    deps: Object.keys(pkg.dependencies || {}),
    devDeps: Object.keys(pkg.devDependencies || {}),
    version: pkg.version,
    description: pkg.description
  };
}

function analyzeModels(content) {
  const models = [];
  const modelMatches = content.matchAll(/value=['"]([^'"]+)['"][^>]*>[^<]*\(([^)]+)\)/g);
  for (const match of modelMatches) {
    models.push({ id: match[1], name: match[2].trim() });
  }
  // Fallback: look for option values
  if (models.length === 0) {
    const optionMatches = content.matchAll(/<option[^>]+value=['"]([^'"]+)['"][^>]*>([^<]+)<\/option>/g);
    for (const match of optionMatches) {
      if (!match[1].includes('zg')) models.push({ id: match[1], name: match[2].trim() });
    }
  }
  return models;
}

function analyzeHtml(htmlContent) {
  const windows = [];
  if (htmlContent.includes('id="pet"') || htmlContent.includes("canvas")) {
    windows.push({ type: 'pet', features: [] });
  }
  if (htmlContent.includes('id="messages"') || htmlContent.includes('id="user-input"')) {
    windows.push({ type: 'chat', features: [] });
  }
  return windows;
}

function getFileStructure() {
  const srcFiles = [];
  const srcPath = path.join(PROJECT_ROOT, 'src');
  
  function walkDir(dir, prefix = '') {
    try {
      const items = fs.readdirSync(dir);
      items.forEach(item => {
        const fullPath = path.join(dir, item);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
          walkDir(fullPath, prefix + item + '/');
        } else {
          srcFiles.push(prefix + item);
        }
      });
    } catch {}
  }
  
  walkDir(srcPath, 'src/');
  
  // Add root files
  ['main.js', 'preload.js', 'package.json', 'README.md', 'AGENTS.md'].forEach(f => {
    try {
      if (fs.statSync(path.join(PROJECT_ROOT, f)).isFile()) {
        srcFiles.push(f);
      }
    } catch {}
  });
  
  return srcFiles;
}

// ── Markdown Generator ───────────────────────────────────────────────────────

function generateMarkdown(analysis) {
  const { main, pet, skin, voice, renderer, pkg, models, html, structure } = analysis;
  
  const date = new Date().toISOString().split('T')[0];
  
  let md = `# Desktop Pet - Agent Specification

> ⚠️ **This file is auto-generated.** Do not edit manually. Changes will be overwritten on every git commit.
> Generated: ${date}

## Project Overview

**Name:** Desktop Pet (桌面像素宠物)  
**Type:** Desktop Application (Electron)  
**Description:** ${pkg.description || 'A pixel-style desktop pet with multi-LLM chatbot capabilities'}  
**Version:** ${pkg.version || 'N/A'}  
**Tech Stack:** Electron 33+, Node.js 18+, vanilla JavaScript/CSS/HTML

## Architecture

### Process Model

\`\`\`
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
\`\`\`

### Window Architecture

| Window | Size | Transparency | Always On Top | Resizable | Purpose |
|--------|------|--------------|---------------|-----------|---------|
| Pet | 128×128 | ✅ | ✅ | ❌ | Pixel sprite display + drag |
| Chat | 420×520 | ✅ | ✅ | ✅ | Chat UI + voice input |

### Security Model

- **Context Isolation:** Enabled (no nodeIntegration)
- **API Key Protection:** LLM calls made in main process, API key never exposed to renderer
- **IPC Bridge:** Only whitelisted methods exposed via \`contextBridge\`

## Module Inventory

### Core Modules

| File | Responsibility | Public API |
|------|----------------|------------|
| \`main.js\` | App lifecycle, window creation, IPC handlers, LLM API proxy | IPC: \`${main.ipcHandlers.slice(0, 5).join(', ')}${main.ipcHandlers.length > 5 ? ', ...' : ''}\` |
| \`preload.js\` | Secure IPC bridge | \`window.petAPI.*\` |
| \`src/pet.js\` | Pet animation, state machine, particle effects | \`window.setPetState()\`, \`window.petEmote()\`, \`window.petGetSkins()\`, etc. |
| \`src/skin-manager.js\` | Skin loading, rendering, custom PNG upload | \`SkinManager.*\` |
| \`src/skin-registry.js\` | Built-in skin definitions (pixel art data) | \`SKINS\`, \`EYES\`, \`BLUSH\` |
| \`src/renderer.js\` | Chat message handling, history, emotion detection | \`LLM.*\` |
| \`src/voice.js\` | Web Speech API integration | \`Voice.*\`, \`Voice.toggle()\` |

### Asset Files

| File | Purpose |
|------|---------|
| \`src/index.html\` | Pet window container (32×32 canvas) |
| \`src/chat.html\` | Chat window UI |
| \`src/styles.css\` | Shared + page-specific styles |

### Dependencies

**Production:** ${pkg.deps.join(', ') || 'N/A'}  
**Dev:** ${pkg.devDeps.join(', ') || 'N/A'}

## Data Flow

### Chat Flow

\`\`\`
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
         net.fetch('${main.apiEndpoint}')
                    ↓
         Response ← IPC
                    ↓
         ┌─ LLM.addMessage('bot', content)
         ├─ LLM.history.push({role: 'assistant', content})
         ├─ LLM.detectEmotion(text) → petEmote(emotion)
         └─ setTimeout → setPetState(IDLE)
\`\`\`

### Emotion Detection Keywords

| Emotion | Keywords (ZH/EN) |
|----------|------------------|
${Object.entries(renderer.emotionKeywords).map(([emotion, kws]) => 
`| ${emotion} | ${kws.slice(0, 8).join(', ')}${kws.length > 8 ? ', ...' : ''} |`
).join('\n')}

## Skin System

### Built-in Skins

${skin.length > 0 
  ? skin.map(s => `- \`${s.id}\` (${s.name})`).join('\n')
  : '> No built-in skins detected'}

### Custom PNG Upload

1. User selects 32×32 PNG file
2. Validated: must be exactly 32×32 pixels
3. Stored in \`localStorage\` as base64 data URL
4. Rendered via \`ctx.drawImage()\` with state overlays

## State Machine (Pet)

### States

\`\`\`javascript
STATES = {
${pet.states.map(s => `  ${s.key}: '${s.value}',`).join('\n')}
}
\`\`\`

### Idle Micro-Actions

${pet.idleActions.length > 0 ? pet.idleActions.join(', ') : 'N/A'}

### Particle Systems

| Type | Spawn Condition | Color |
|------|-----------------|-------|
${pet.particles.includes('hearts') ? '| Hearts | `state === LOVE` every 12 frames | `#FF6B9D` |' : ''}
${pet.particles.includes('stars') ? '| Stars | `state === HAPPY` every 20 frames | `#F39C12` |' : ''}
${pet.particles.includes('zzz') ? '| ZZZ | `state === SLEEPING` every 40 frames | `#9B59B6` |' : ''}
${pet.particles.includes('sweat') ? '| Sweat | `state === SAD` every 35 frames | `#5DADE2` |' : ''}

## Supported LLM Models

| Model ID | Display Name |
|----------|--------------|
${models.map(m => `| \`${m.id}\` | ${m.name} |`).join('\n')}

API Endpoint: \`${main.apiEndpoint}\`

## Voice Input

- **API:** Web Speech API (\`SpeechRecognition\`)
- **Language:** \`${voice.lang}\`
- **Browser Support:** Chrome only (graceful fallback)

## File Structure

\`\`\`
desktop-pet/
${structure.sort().map(f => `├── ${f}`).join('\n')}
\`\`\`

## Development Notes

- **No build step required** — pure vanilla Electron
- **Node.js fetch:** Uses \`electron.net.fetch\` (not global \`fetch\`) for main process HTTP
- **Pixel art:** 32×32 canvas, \`imageSmoothingEnabled = false\` for crisp pixels
- **Persistence:** API keys and custom skins stored via \`electron-store\` / \`localStorage\`
`;
  
  return md;
}

// ── Main ─────────────────────────────────────────────────────────────────────

function main() {
  console.log('Analyzing desktop-pet codebase...');
  
  const mainJs = readFile('main.js');
  const petJs = readFile('src/pet.js');
  const skinRegistryJs = readFile('src/skin-registry.js');
  const voiceJs = readFile('src/voice.js');
  const rendererJs = readFile('src/renderer.js');
  const chatHtml = readFile('src/chat.html');
  const pkg = analyzePackageJson();
  
  const analysis = {
    main: analyzeMainJs(mainJs),
    pet: analyzePetJs(petJs),
    skin: analyzeSkinRegistry(skinRegistryJs),
    voice: analyzeVoiceJs(voiceJs),
    renderer: analyzeRendererJs(rendererJs),
    models: analyzeModels(chatHtml),
    pkg,
    html: analyzeHtml(chatHtml),
    structure: getFileStructure()
  };
  
  const markdown = generateMarkdown(analysis);
  const outputPath = path.join(PROJECT_ROOT, 'AGENTS.md');
  
  fs.writeFileSync(outputPath, markdown, 'utf-8');
  console.log(`✅ AGENTS.md updated (${markdown.length} bytes)`);
}

main();
