// Skin Manager - handles skin loading, rendering, and custom uploads
// Shared rendering pipeline for both built-in skins and custom PNG uploads

const SkinManager = {
  canvas: null,
  ctx: null,

  // All available skins (built-in + custom)
  skins: [],

  // Currently active skin
  activeSkin: null,

  // Custom upload storage key
  STORAGE_KEY: 'desktop-pet-custom-skins',
  ACTIVE_KEY:  'desktop-pet-active-skin',

  init() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 32;
    this.canvas.height = 32;
    this.ctx = this.canvas.getContext('2d');

    // Load built-in skins
    this.skins = JSON.parse(JSON.stringify(SKINS)); // deep clone

    // Load custom skins from localStorage
    this._loadCustomSkins();

    // Restore active skin
    const savedId = localStorage.getItem(this.ACTIVE_KEY);
    if (savedId) {
      this.setActiveSkin(savedId, false);
    }
    if (!this.activeSkin) {
      this.setActiveSkin('cat-blue', false);
    }

    // Generate previews for built-in skins
    this._generatePreviews();
  },

  _loadCustomSkins() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return;
      const custom = JSON.parse(raw);
      custom.forEach(skin => {
        if (skin.id && skin.pngData) {
          this.skins.push(skin);
        }
      });
    } catch (e) { /* ignore */ }
  },

  _saveCustomSkins() {
    const custom = this.skins.filter(s => s.author === 'custom');
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(custom));
  },

  _generatePreviews() {
    this.skins.forEach(skin => {
      if (!skin.preview && skin.frames) {
        // Render a frame as preview
        this.activeSkin = skin;
        const frame = skin.frames.idle;
        if (frame) {
          this.ctx.clearRect(0, 0, 32, 32);
          this._drawFrame(frame, 0, false);
          skin.preview = this.canvas.toDataURL('image/png');
        }
      }
    });
  },

  // Return all available skins
  getAllSkins() {
    return this.skins;
  },

  // Get skin by ID
  getSkin(id) {
    return this.skins.find(s => s.id === id);
  },

  // Set active skin by ID
  setActiveSkin(id, save = true) {
    const skin = this.skins.find(s => s.id === id);
    if (skin) {
      this.activeSkin = skin;
      if (save) localStorage.setItem(this.ACTIVE_KEY, id);
    }
  },

  // Upload custom PNG skin
  async uploadPNG(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const pngData = e.target.result; // base64 data URL

        // Validate: load as image and check size
        const img = new Image();
        img.onload = () => {
          if (img.width !== 32 || img.height !== 32) {
            reject(new Error('图片必须是 32×32 像素'));
            return;
          }

          // Create skin from PNG - the PNG becomes the idle frame
          // Generate other emotion frames from the same PNG (recoloring approach)
          const id = 'custom-' + Date.now();
          const skin = {
            id,
            name: file.name.replace(/\.png$/i, '').substring(0, 20),
            author: 'custom',
            desc: '自定义皮肤',
            pngData,       // raw PNG for idle/primary frame
            frames: null,  // null means use pngData directly for all states
            preview: pngData,
            _img: img,     // cached Image object
          };

          this.skins.push(skin);
          this._saveCustomSkins();
          this.setActiveSkin(id);
          resolve(skin);
        };
        img.onerror = () => reject(new Error('无法读取图片'));
        img.src = pngData;
      };
      reader.onerror = () => reject(new Error('文件读取失败'));
      reader.readAsDataURL(file);
    });
  },

  // Delete a custom skin
  deleteCustomSkin(id) {
    const idx = this.skins.findIndex(s => s.id === id && s.author === 'custom');
    if (idx !== -1) {
      this.skins.splice(idx, 1);
      this._saveCustomSkins();
      // If deleted skin was active, switch to default
      if (this.activeSkin?.id === id) {
        this.setActiveSkin('cat-blue');
      }
    }
  },

  // Render a frame to the given canvas context
  // Returns the canvas for chaining
  renderFrame(ctx, state, animFrame, lookDir = 0, floatOff = 0, squish = 0) {
    if (!this.activeSkin) return;

    ctx.clearRect(0, 0, 32, 32);

    if (this.activeSkin.pngData && !this.activeSkin.frames) {
      // Custom PNG skin - draw the PNG with animation effects overlaid
      if (this.activeSkin._img) {
        ctx.save();
        // apply visual offsets
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(this.activeSkin._img, 0, 0);
        ctx.restore();
      }
      // Overlay animation effects based on state
      this._overlayEffects(ctx, state, animFrame, floatOff);
      return;
    }

    // Built-in skin - use frame data
    const stateKey = state || 'idle';
    const frame = this.activeSkin.frames?.[stateKey] || this.activeSkin.frames?.idle;
    if (!frame) return;

    this._drawFrame(frame, lookDir, floatOff, squish);
    this._overlayEffects(ctx, state, animFrame, floatOff);
  },

  _drawFrame(frame, lookDir, floatOff, squish) {
    const c = this.ctx;
    const vy = floatOff;

    // Draw body parts
    (frame.parts || []).forEach(p => {
      c.fillStyle = p.color;
      c.fillRect(Math.round(p.x), Math.round(p.y + vy), p.w, p.h + Math.round(squish));
    });

    // Draw eyes — frame.eye is either an array or a named key (e.g. 'bigAlien')
    const eyeOff = Math.round(lookDir * 2);
    const eyeData = typeof frame.eye === 'string' ? EYES[frame.eye] : (frame.eye || []);
    (eyeData || []).forEach(p => {
      c.fillStyle = p.color;
      c.fillRect(Math.round(p.x + eyeOff), Math.round(p.y + vy), p.w, p.h);
    });

    // Draw mouth
    const mouthOff = Math.round(lookDir * 0.5);
    (frame.mouth || []).forEach(p => {
      c.fillStyle = p.color;
      c.fillRect(Math.round(p.x + mouthOff), Math.round(p.y + vy), p.w, p.h);
    });

    // Draw blush
    if (frame.blush) {
      BLUSH.forEach(p => {
        c.fillStyle = p.color;
        c.fillRect(p.x, p.y + vy, p.w, p.h);
      });
    }
  },

  _overlayEffects(ctx, state, animFrame, floatOff) {
    const vy = floatOff;
    const pulse = Math.sin(animFrame * 0.12) * 1;

    if (state === 'love') {
      // Heart particles
      ctx.fillStyle = '#FF6B9D';
      const hx = 12 + Math.sin(animFrame * 0.2) * 4;
      const hy = 8 + Math.cos(animFrame * 0.15) * 3 + vy;
      this._drawMiniHeart(ctx, hx, hy, 2 + pulse * 0.5);
      this._drawMiniHeart(ctx, hx + 8, hy - 2, 1.5);
    }
    if (state === 'happy') {
      ctx.fillStyle = '#F39C12';
      const sx = 14 + Math.sin(animFrame * 0.25) * 5;
      const sy = 6 + vy;
      this._drawMiniStar(ctx, sx, sy, 1.5);
    }
    if (state === 'sleeping') {
      ctx.fillStyle = '#9B59B6';
      ctx.font = '5px monospace';
      ctx.fillText('z', 22 + Math.sin(animFrame * 0.05) * 2, 4 + vy);
      ctx.fillText('z', 25 + Math.sin(animFrame * 0.07) * 1, 2 + vy);
    }
    if (state === 'thinking') {
      ctx.fillStyle = '#F39C12';
      ctx.fillRect(26, 4 + vy, 3, 1);
      ctx.fillRect(28, 2 + vy, 1, 1);
      ctx.fillRect(26, 2 + vy, 1, 1);
    }
    if (state === 'speaking') {
      const wave = Math.sin(animFrame * 0.3) * 2;
      ctx.fillStyle = '#2ECC71';
      ctx.fillRect(27, 16 + wave + vy, 2, 1);
      ctx.fillRect(29, 14 + wave + vy, 2, 1);
      ctx.fillRect(27, 18 + wave + vy, 2, 1);
    }
    if (state === 'sad') {
      ctx.fillStyle = '#5DADE2';
      ctx.fillRect(13, 19 + vy, 1, 2);
      ctx.fillRect(13, 21 + vy, 1, 2);
    }
  },

  _drawMiniHeart(ctx, cx, cy, size) {
    const s = size;
    ctx.fillRect(cx - s, cy - s, s, s, ctx.fillStyle);
    ctx.fillRect(cx + s, cy - s, s, s);
    ctx.fillRect(cx - s*2, cy, s, s);
    ctx.fillRect(cx + s*2, cy, s, s);
    ctx.fillRect(cx - s, cy + s, s, s);
    ctx.fillRect(cx + s, cy + s, s, s);
    ctx.fillRect(cx, cy + s*2, s, s);
  },

  _drawMiniStar(ctx, cx, cy, size) {
    const s = size;
    ctx.fillRect(cx, cy - s*2, s, s);
    ctx.fillRect(cx - s, cy - s, s, s);
    ctx.fillRect(cx + s, cy - s, s, s);
    ctx.fillRect(cx - s*2, cy, s, s);
    ctx.fillRect(cx + s*2, cy, s, s);
    ctx.fillRect(cx - s, cy + s, s, s);
    ctx.fillRect(cx + s, cy + s, s, s);
    ctx.fillRect(cx, cy + s*2, s, s);
  },
};

// Init on load
SkinManager.init();
