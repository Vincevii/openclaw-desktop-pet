const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('petAPI', {
  toggleChat: () => ipcRenderer.send('toggle-chat'),
  openChat: () => ipcRenderer.send('open-chat'),
  callLLM: (payload) => ipcRenderer.invoke('call-llm', payload),
  startVoice: () => ipcRenderer.invoke('start-voice')
});
