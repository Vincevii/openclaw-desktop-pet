const { app, BrowserWindow, screen, ipcMain } = require('electron');
const path = require('path');

let petWindow;
let chatWindow;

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
  petWindow.setIgnoreMouseEvents(false);
}

function createChatWindow() {
  if (chatWindow) {
    chatWindow.show();
    chatWindow.focus();
    return;
  }

  const { x: petX, y: petY } = petWindow.getBounds();

  chatWindow = new BrowserWindow({
    width: 420,
    height: 520,
    x: petX - 420,
    y: petY - 520 + 128,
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

// IPC
ipcMain.on('toggle-chat', () => createChatWindow());
ipcMain.on('open-chat', () => createChatWindow());

// LLM call via main process (keep API key safe)
ipcMain.handle('call-llm', async (event, { model, apiKey, messages }) => {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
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
    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    return { content: data.choices[0].message.content };
  } catch (err) {
    return { error: err.message };
  }
});

// Voice recognition via main process
ipcMain.handle('start-voice', async () => {
  const { exec } = require('child_process');
  // macOS: use say command + recording, fallback to browser SpeechRecognition in renderer
  return { supported: true, fallback: 'browser' };
});
