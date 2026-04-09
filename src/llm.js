// LLM integration module
const LLM = {
  history: [],

  getApiKey() {
    const input = document.getElementById('api-key');
    return input?.value?.trim() || '';
  },

  getModel() {
    const select = document.getElementById('model-select');
    return select?.value || 'z-ai/glm-5-turbo';
  },

  async send(userMessage) {
    if (!userMessage.trim()) return;

    const apiKey = this.getApiKey();
    if (!apiKey) {
      this.addMessage('system', '⚠️ 请先输入 OpenRouter API Key');
      return;
    }

    // Add user message
    this.addMessage('user', userMessage);
    this.history.push({ role: 'user', content: userMessage });

    // Show thinking state
    const thinkingEl = this.addMessage('thinking', '思考中...');
    window.setPetState?.(1); // THINKING

    // Call LLM
    const response = await window.petAPI?.callLLM?.({
      model: this.getModel(),
      apiKey,
      messages: this.history
    });

    // Remove thinking indicator
    thinkingEl?.remove();
    window.setPetState?.(2); // SPEAKING

    if (response?.error) {
      this.addMessage('system', '❌ ' + response.error);
      window.setPetState?.(0); // IDLE
      return;
    }

    if (response?.content) {
      this.addMessage('bot', response.content);
      this.history.push({ role: 'assistant', content: response.content });
    }

    // Reset state after a moment
    setTimeout(() => window.setPetState?.(0), 1500);
  },

  addMessage(type, content) {
    const container = document.getElementById('messages');
    const el = document.createElement('div');
    el.className = `msg msg-${type}`;
    el.textContent = content;
    container.appendChild(el);
    container.scrollTop = container.scrollHeight;
    return el;
  },

  clear() {
    this.history = [];
    document.getElementById('messages').innerHTML = '';
  }
};
