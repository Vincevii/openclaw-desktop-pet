// Voice input module (Web Speech API)
const Voice = {
  recognition: null,
  isListening: false,
  lang: 'zh-CN',

  init() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.log('SpeechRecognition not supported');
      return false;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.lang = this.lang;
    this.recognition.continuous = false;
    this.recognition.interimResults = true;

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
    };

    return true;
  },

  toggle() {
    if (this.isListening) {
      this.stop();
    } else {
      this.start();
    }
  },

  start() {
    if (!this.recognition && !this.init()) {
      LLM.addMessage('system', '⚠️ 当前浏览器不支持语音识别，请使用 Chrome');
      return;
    }
    this.recognition.start();
    this.isListening = true;
    this.updateButton();
  },

  stop() {
    if (this.recognition) {
      this.recognition.stop();
    }
    this.isListening = false;
    this.updateButton();
  },

  updateButton() {
    const btn = document.getElementById('voice-btn');
    if (btn) {
      btn.style.background = this.isListening ? '#E74C3C' : '';
      btn.textContent = this.isListening ? '⏹' : '🎤';
    }
  }
};
