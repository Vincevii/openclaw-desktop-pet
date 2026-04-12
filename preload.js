const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('petAPI', {
  // Chat window controls
  toggleChat: () => ipcRenderer.send('toggle-chat'),
  openChat: () => ipcRenderer.send('open-chat'),
  closeChat: () => ipcRenderer.send('close-chat'),
  
  // Settings dialog
  openSettings: () => ipcRenderer.send('open-settings'),
  closeSettings: () => ipcRenderer.send('close-settings'),
  
  // Settings management
  getSettings: () => ipcRenderer.invoke('get-settings'),
  saveSettings: (settings) => ipcRenderer.invoke('save-settings', settings),
  
  // LLM (main process keeps API key safe)
  callLLM: (payload) => ipcRenderer.invoke('call-llm', payload),

  // Pet window drag (avoids deprecated @electron/remote)
  dragStart: (pos) => ipcRenderer.send('pet-drag-start', pos),
  dragMove: (pos) => ipcRenderer.send('pet-drag-move', pos),
  dragEnd: () => ipcRenderer.send('pet-drag-end'),
});
