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

  detectEmotion(text) {
    if (!text) return 'idle';
    const t = text.toLowerCase();
    const loveKws  = ['爱你', '喜欢', 'love', '好可爱', '好棒', '太棒了', '好厉害', '棒极了', '加油', 'best', 'amazing', 'wonderful'];
    const happyKws = ['哈哈', '笑', '开心', 'happy', 'lol', '哈哈', '有意思', 'good', 'nice', 'great', 'yes'];
    const sadKws   = ['难过', '伤心', '抱歉', 'sorry', 'sad', 'unfortunately', '遗憾', '心疼', '遗憾地', '不行'];
    const eatKws   = ['吃', '饿了', '美食', 'eat', 'food', '饿了', '点心'];

    for (const kw of loveKws)  { if (t.includes(kw)) return 'love'; }
    for (const kw of happyKws) { if (t.includes(kw)) return 'happy'; }
    for (const kw of sadKws)   { if (t.includes(kw)) return 'sad'; }
    for (const kw of eatKws)   { if (t.includes(kw)) return 'eat'; }
    return 'idle';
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
    window.petEmote?.('idle');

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
      window.petEmote?.('sad');
      setTimeout(() => window.setPetState?.(0), 1200);
      return;
    }

    if (response?.content) {
      this.addMessage('bot', response.content);
      this.history.push({ role: 'assistant', content: response.content });

      // Detect emotion from response and update pet
      const emotion = this.detectEmotion(response.content);
      if (emotion !== 'idle') {
        window.petEmote?.(emotion);
      }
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
