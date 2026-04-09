// Chat renderer logic
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('user-input');
  const sendBtn = document.getElementById('send-btn');
  const voiceBtn = document.getElementById('voice-btn');

  // Load saved API key
  const savedKey = localStorage.getItem('openrouter_api_key');
  if (savedKey) {
    document.getElementById('api-key').value = savedKey;
  }

  // Save API key on change
  document.getElementById('api-key').addEventListener('change', (e) => {
    localStorage.setItem('openrouter_api_key', e.target.value);
  });

  // Send on Enter (Shift+Enter for newline)
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  });

  sendBtn.addEventListener('click', handleSend);
  voiceBtn.addEventListener('click', () => Voice.toggle());

  // Auto-resize textarea
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 80) + 'px';
  });

  // Welcome message
  LLM.addMessage('system', '👋 你好！我是你的桌面宠物助手。输入问题或点击 🎤 语音输入。');
});

function handleSend() {
  const input = document.getElementById('user-input');
  const message = input.value.trim();
  if (!message) return;

  input.value = '';
  input.style.height = 'auto';
  LLM.send(message);
}
