const { app, BrowserWindow, screen, ipcMain, net } = require('electron');
const path = require('path');
const Store = require('electron-store');

let petWindow;
let chatWindow;
let settingsWindow;

// Persistent settings store
const store = new Store({
  encryptionKey: 'desktop-pet-v1',
  defaults: {
    provider: 'openrouter',
    openrouterApiKey: '',
    minimaxApiKey: '',
    selectedModel: 'z-ai/glm-5-turbo',
    selectedSkin: 'cat-blue'
  }
});

// Drag state for pet window
let dragState = { isDragging: false, offsetX: 0, offsetY: 0 };

function createPetWindow() {
  const { width: screenWidth, height: screenHeight } = screen.getPrimaryDisplay().workAreaSize;
  
  petWindow = new BrowserWindow({
    width: 256,
    height: 256,
    x: screenWidth - 280,
    y: screenHeight - 280,
    transparent: true,
    frame: false,
    resizable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  petWindow.loadFile('src/index.html');

  // Handle drag via IPC
  ipcMain.on('pet-drag-start', (event, { mouseX, mouseY }) => {
    const [winX, winY] = petWindow.getPosition();
    dragState.isDragging = true;
    dragState.offsetX = mouseX - winX;
    dragState.offsetY = mouseY - winY;
  });

  ipcMain.on('pet-drag-move', (event, { screenX, screenY }) => {
    if (dragState.isDragging) {
      petWindow.setPosition(
        Math.round(screenX - dragState.offsetX),
        Math.round(screenY - dragState.offsetY)
      );
    }
  });

  ipcMain.on('pet-drag-end', () => {
    dragState.isDragging = false;
  });
}

function createChatWindow() {
  if (chatWindow) {
    chatWindow.show();
    chatWindow.focus();
    return;
  }

  const petBounds = petWindow.getBounds();
  const { width: screenW, height: screenH } = screen.getPrimaryDisplay().workAreaSize;

  // Position chat to the left of pet, clamped to screen
  let chatX = petBounds.x - 420;
  let chatY = petBounds.y - 264; // 520 - 256
  if (chatX < 0) chatX = petBounds.x + 256;
  if (chatY < 0) chatY = 0;
  if (chatX + 420 > screenW) chatX = Math.max(0, screenW - 420);

  chatWindow = new BrowserWindow({
    width: 420,
    height: 520,
    x: chatX,
    y: chatY,
    transparent: true,
    frame: false,
    resizable: true,
    minWidth: 350,
    minHeight: 400,
    alwaysOnTop: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  chatWindow.loadFile('src/chat.html');
  chatWindow.on('closed', () => { chatWindow = null; });
}

function createSettingsWindow() {
  if (settingsWindow) {
    settingsWindow.show();
    settingsWindow.focus();
    return;
  }

  const parentBounds = chatWindow ? chatWindow.getBounds() : petWindow.getBounds();
  const { width: screenW, height: screenH } = screen.getPrimaryDisplay().workAreaSize;

  let settingsX = Math.round(parentBounds.x + (parentBounds.width - 400) / 2);
  let settingsY = Math.round(parentBounds.y + (parentBounds.height - 300) / 2);
  
  // Keep on screen
  settingsX = Math.max(0, Math.min(settingsX, screenW - 400));
  settingsY = Math.max(0, Math.min(settingsY, screenH - 300));

  settingsWindow = new BrowserWindow({
    width: 400,
    height: 300,
    x: settingsX,
    y: settingsY,
    transparent: true,
    frame: false,
    resizable: false,
    alwaysOnTop: true,
    parent: chatWindow,
    modal: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  settingsWindow.loadFile('src/settings.html');
  settingsWindow.on('closed', () => { settingsWindow = null; });
}

app.whenReady().then(() => {
  createPetWindow();
  createChatWindow();
});

app.on('window-all-closed', () => app.quit());

// IPC handlers
ipcMain.on('toggle-chat', () => createChatWindow());
ipcMain.on('open-chat', () => createChatWindow());
ipcMain.on('close-chat', () => { if (chatWindow) chatWindow.close(); });
ipcMain.on('open-settings', () => createSettingsWindow());
ipcMain.on('close-settings', () => { if (settingsWindow) settingsWindow.close(); });

// Settings management
ipcMain.handle('get-settings', () => {
  return {
    provider: store.get('provider'),
    openrouterApiKey: store.get('openrouterApiKey') ? '********' : '',
    minimaxApiKey: store.get('minimaxApiKey') ? '********' : '',
    selectedModel: store.get('selectedModel'),
    selectedSkin: store.get('selectedSkin')
  };
});

ipcMain.handle('save-settings', (event, settings) => {
  if (settings.provider) store.set('provider', settings.provider);
  if (settings.openrouterApiKey && !settings.openrouterApiKey.startsWith('**')) {
    store.set('openrouterApiKey', settings.openrouterApiKey);
  }
  if (settings.minimaxApiKey && !settings.minimaxApiKey.startsWith('**')) {
    store.set('minimaxApiKey', settings.minimaxApiKey);
  }
  if (settings.selectedModel) store.set('selectedModel', settings.selectedModel);
  if (settings.selectedSkin) store.set('selectedSkin', settings.selectedSkin);
  return { success: true };
});

ipcMain.handle('get-provider-api-key', () => {
  const provider = store.get('provider');
  const apiKey = provider === 'minimax' 
    ? store.get('minimaxApiKey') 
    : store.get('openrouterApiKey');
  return { provider, apiKey };
});

// LLM call via main process (keep API key safe from renderer)
ipcMain.handle('call-llm', async (event, { model, messages }) => {
  try {
    const { provider, apiKey } = await getProviderConfig();
    
    if (!apiKey) {
      return { error: '请先在设置中配置 API Key' };
    }

    let endpoint, headers, body;

    if (provider === 'minimax') {
      // MiniMax Code Plan API
      endpoint = 'https://api.minimax.chat/v1/text/chatcompletion_pro';
      headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      };
      body = {
        model: model || 'MiniMax-Text-01',
        messages,
        max_tokens: 2048
      };
    } else {
      // OpenRouter API (default)
      endpoint = 'https://openrouter.ai/api/v1/chat/completions';
      headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      };
      body = {
        model: model || 'z-ai/glm-5-turbo',
        messages,
        max_tokens: 2048
      };
    }

    const response = await net.fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    });
    
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }
    
    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    
    // Handle MiniMax response format
    if (provider === 'minimax') {
      return { content: data.choices?.[0]?.message?.content || data.choices?.[0]?.text || '' };
    }
    
    return { content: data.choices[0].message.content };
  } catch (err) {
    return { error: err.message };
  }
});

async function getProviderConfig() {
  const provider = store.get('provider');
  const apiKey = provider === 'minimax' 
    ? store.get('minimaxApiKey') 
    : store.get('openrouterApiKey');
  return { provider, apiKey };
}
