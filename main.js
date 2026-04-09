const { app, BrowserWindow, screen, ipcMain, net } = require('electron');
const path = require('path');

let petWindow;
let chatWindow;

// Drag state for pet window
let dragState = { isDragging: false, offsetX: 0, offsetY: 0 };

function createPetWindow() {
  const { width: screenWidth, height: screenHeight } = screen.getPrimaryDisplay().workAreaSize;
  
  petWindow = new BrowserWindow({
    width: 128,
    height: 128,
    x: screenWidth - 160,
    y: screenHeight - 160,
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

  // Handle drag via IPC (avoids deprecated @electron/remote)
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
  let chatY = petBounds.y - 392; // 520 - 128
  if (chatX < 0) chatX = petBounds.x + 128;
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

app.whenReady().then(() => {
  createPetWindow();
  createChatWindow();
});

app.on('window-all-closed', () => app.quit());

// IPC handlers
ipcMain.on('toggle-chat', () => createChatWindow());
ipcMain.on('open-chat', () => createChatWindow());
ipcMain.on('close-chat', () => { if (chatWindow) chatWindow.close(); });

// LLM call via main process (keep API key safe from renderer)
ipcMain.handle('call-llm', async (event, { model, apiKey, messages }) => {
  try {
    const response = await net.fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: 2048
      })
    });
    
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }
    
    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    return { content: data.choices[0].message.content };
  } catch (err) {
    return { error: err.message };
  }
});
