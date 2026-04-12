// Voice input module (Web Speech API)
// Note: Web Speech API works in Chromium/Electron but requires HTTPS or localhost
// In Electron, it depends on the Chromium version

const Voice = {
  recognition: null,
  isListening: false,
  lang: 'zh-CN',
  isSupported: false,

  init() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.log('SpeechRecognition not supported');
      this.isSupported = false;
      return false;
    }

    try {
      this.recognition = new SpeechRecognition();
      this.recognition.lang = this.lang;
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.isSupported = true;

      this.recognition.onresult = (event) => {
        const result = event.results[event.results.length - 1];
        const transcript = result[0].transcript;
        document.getElementById('user-input').value = transcript;

        if (result.isFinal) {
          this.stop();
        }
      };

      this.recognition.onend = () => {
        this.isListening = false;
        this.updateButton();
      };

      this.recognition.onerror = (e) => {
        console.error('Voice error:', e.error);
        this.isListening = false;
        this.updateButton();
        if (e.error === 'not-allowed') {
          LLM.addMessage?.('system', '⚠️ 语音权限被拒绝，请在系统设置中允许麦克风权限');
        }
      };

      return true;
    } catch (e) {
      console.error('SpeechRecognition init failed:', e);
      this.isSupported = false;
      return false;
    }
  },

  toggle() {
    if (!this.isSupported) {
      LLM.addMessage?.('system', '⚠️ 当前浏览器不支持语音识别，请使用 Chrome/Edge');
      return;
    }
    
    if (this.isListening) {
      this.stop();
    } else {
      this.start();
    }
  },

  start() {
    if (!this.recognition) {
      if (!this.init()) {
        LLM.addMessage?.('system', '⚠️ 语音识别初始化失败');
        return;
      }
    }
    
    try {
      this.recognition.start();
      this.isListening = true;
      this.updateButton();
      LLM.addMessage?.('system', '🎤 开始 listening...');
    } catch (e) {
      console.error('Voice start error:', e);
      this.isListening = false;
      this.updateButton();
    }
  },

  stop() {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {
        // Ignore if already stopped
      }
    }
    this.isListening = false;
    this.updateButton();
  },

  updateButton() {
    const btn = document.getElementById('voice-btn');
    if (btn) {
      if (this.isListening) {
        btn.style.background = '#E74C3C';
        btn.style.animation = 'pulse 1s infinite';
        btn.textContent = '⏹';
      } else {
        btn.style.background = '';
        btn.style.animation = '';
        btn.textContent = '🎤';
      }
    }
  }
};

// Add pulse animation for listening state
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
  }
`;
document.head.appendChild(style);

// Init on load
Voice.init();
