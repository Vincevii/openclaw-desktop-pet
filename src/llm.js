// LLM integration module
const LLM = {
  history: [],

  getModel() {
    const select = document.getElementById('model-select');
    return select?.value || 'z-ai/glm-5-turbo';
  },

  detectEmotion(text) {
    if (!text) return 'idle';
    const t = text.toLowerCase();
    const loveKws  = ['爱你', '喜欢', 'love', '好可爱', '好棒', '太棒了', '好厉害', '棒极了', '加油', 'best', 'amazing', 'wonderful', '❤️', '😍', '🥰'];
    const happyKws = ['哈哈', '笑', '开心', 'happy', 'lol', '有意思', 'good', 'nice', 'great', 'yes', '😊', '😄', '🎉'];
    const sadKws   = ['难过', '伤心', '抱歉', 'sorry', 'sad', 'unfortunately', '遗憾', '心疼', '不行', '😢', '😭'];
    const eatKws   = ['吃', '饿了', '美食', 'eat', 'food', '点心', '好吃', '饥饿'];

    for (const kw of loveKws)  { if (t.includes(kw)) return 'love'; }
    for (const kw of happyKws) { if (t.includes(kw)) return 'happy'; }
    for (const kw of sadKws)   { if (t.includes(kw)) return 'sad'; }
    for (const kw of eatKws)   { if (t.includes(kw)) return 'eat'; }
    return 'idle';
  },

  async send(userMessage) {
    if (!userMessage.trim()) return;

    // Add user message
    this.addMessage('user', userMessage);
    this.history.push({ role: 'user', content: userMessage });

    // Show thinking state
    const thinkingEl = this.addMessage('thinking', '思考中...');
    window.setPetState?.(1); // THINKING
    window.petEmote?.('idle');

    // Call LLM (API key is handled by main process)
    const response = await window.petAPI?.callLLM?.({
      model: this.getModel(),
      messages: this.history
    });

    // Remove thinking indicator
    thinkingEl?.remove();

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
