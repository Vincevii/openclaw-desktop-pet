const canvas = document.getElementById('pet');
const ctx = canvas.getContext('2d');

// ── States ──────────────────────────────────────────────────────────────────
const STATES = {
  IDLE:     'idle',
  HAPPY:   'happy',
  SAD:     'sad',
  SLEEPING: 'sleeping',
  EATING:  'eating',
  LOVE:    'love',
  THINKING: 'thinking',
  SPEAKING: 'speaking',
};

let state      = STATES.IDLE;
let stateTimer = 0;
let frame      = 0;
let blinkTimer = 0;
let isBlinking = false;
let loveBeat   = 0;
let tailWag    = 0;
let lookDir    = 0;
let bodyTilt   = 0;
let squishY    = 0;
let bounceY    = 0;
let floatPhase = 0;
let visualX    = 0;
let visualY    = 0;

// Idle micro-actions
const IDLE_ACTIONS = ['breathe', 'lookL', 'lookR', 'wag', 'shake', 'sweat', 'stretch'];
let idleAction    = 'breathe';
let idleTimer     = 0;
let idleActionTimer = 0;

// Particle pools
let hearts    = [];
let stars     = [];
let zzz       = [];
let sweatDrops = [];

// ── Idle micro-action update ─────────────────────────────────────────────────
function updateIdle() {
  idleActionTimer++;
  if (idleActionTimer > 90 + Math.floor(Math.random() * 110)) {
    idleAction = IDLE_ACTIONS[Math.floor(Math.random() * IDLE_ACTIONS.length)];
    idleActionTimer = 0;
    lookDir = 0;
  }

  switch (idleAction) {
    case 'lookL': lookDir = Math.max(lookDir - 0.05, -1); break;
    case 'lookR': lookDir = Math.min(lookDir + 0.05,  1); break;
    case 'shake':
      bodyTilt += 0.15;
      if (idleActionTimer > 20) { bodyTilt = 0; idleActionTimer = 0; idleAction = 'breathe'; }
      break;
    case 'wag':   tailWag += 0.35; break;
    case 'sweat':
      if (idleActionTimer === 1) spawnSweat(22, 8);
      break;
    case 'stretch':
      squishY = Math.sin(idleActionTimer * 0.15) * 2;
      if (idleActionTimer > 40) { squishY = 0; idleActionTimer = 0; idleAction = 'breathe'; }
      break;
    default: lookDir *= 0.95; break;
  }
}

// ── Blink logic ───────────────────────────────────────────────────────────────
function updateBlink() {
  blinkTimer++;
  if (!isBlinking && blinkTimer > 100 + Math.random() * 80) {
    isBlinking = true; blinkTimer = 0;
  }
  if (isBlinking && blinkTimer > 8 + Math.random() * 6) {
    isBlinking = false; blinkTimer = 0;
  }
}

// ── Particles ────────────────────────────────────────────────────────────────
function spawnHeart(x, y) {
  hearts.push({ x, y, vy: -1.2 + Math.random() * -0.5, vx: (Math.random() - 0.5) * 0.8, life: 1 });
}
function spawnStar(x, y) {
  stars.push({ x, y, vy: -0.8 + Math.random() * -0.4, vx: (Math.random() - 0.5) * 0.6, life: 1 });
}
function spawnSweat(x, y) {
  sweatDrops.push({ x, y, vy: 0.5, life: 1 });
}
function spawnZZZ(x, y) {
  zzz.push({ x, y, vy: -0.4, life: 1 });
}

function drawParticles() {
  // Hearts
  hearts = hearts.filter(h => h.life > 0);
  hearts.forEach(h => {
    ctx.globalAlpha = h.life;
    ctx.fillStyle = '#FF6B9D';
    _drawHeart(h.x, h.y, 2);
    h.x += h.vx; h.y += h.vy; h.life -= 0.018;
  });

  // Stars
  stars = stars.filter(s => s.life > 0);
  stars.forEach(s => {
    ctx.globalAlpha = s.life;
    ctx.fillStyle = '#F39C12';
    _drawStar(s.x, s.y, 1.5);
    s.x += s.vx; s.y += s.vy; s.life -= 0.02;
  });

  // ZZZ
  zzz = zzz.filter(z => z.life > 0);
  zzz.forEach(z => {
    ctx.globalAlpha = z.life;
    ctx.fillStyle = '#9B59B6';
    ctx.font = '5px monospace';
    ctx.fillText('z', z.x, z.y);
    z.y += z.vy; z.life -= 0.012;
  });

  // Sweat
  sweatDrops = sweatDrops.filter(d => d.life > 0);
  sweatDrops.forEach(d => {
    ctx.globalAlpha = d.life;
    ctx.fillStyle = '#5DADE2';
    ctx.fillRect(d.x, d.y, 1, 2);
    d.y += d.vy; d.life -= 0.025;
  });

  ctx.globalAlpha = 1;
}

function _drawHeart(cx, cy, s) {
  ctx.fillRect(cx - s,  cy - s,  s, s);
  ctx.fillRect(cx + s,  cy - s,  s, s);
  ctx.fillRect(cx - s*2,cy,       s, s);
  ctx.fillRect(cx + s*2,cy,       s, s);
  ctx.fillRect(cx - s,  cy + s,  s, s);
  ctx.fillRect(cx + s,  cy + s,  s, s);
  ctx.fillRect(cx,      cy + s*2,s, s);
}

function _drawStar(cx, cy, s) {
  ctx.fillRect(cx,      cy - s*2, s, s);
  ctx.fillRect(cx - s,  cy - s,  s, s);
  ctx.fillRect(cx + s,  cy - s,  s, s);
  ctx.fillRect(cx - s*2,cy,       s, s);
  ctx.fillRect(cx + s*2,cy,       s, s);
  ctx.fillRect(cx - s,  cy + s,  s, s);
  ctx.fillRect(cx + s,  cy + s,  s, s);
  ctx.fillRect(cx,      cy + s*2, s, s);
}

// ── Main draw ────────────────────────────────────────────────────────────────
function drawPet() {
  ctx.clearRect(0, 0, 32, 32);

  // Floating offset
  floatPhase += 0.05;
  let floatOff = 0;
  if (state === STATES.IDLE)     floatOff = Math.sin(floatPhase) * 1.2;
  if (state === STATES.SLEEPING) floatOff = Math.sin(floatPhase * 0.3) * 0.4;
  if (state === STATES.HAPPY || state === STATES.LOVE) {
    floatOff = Math.abs(Math.sin(floatPhase * 1.5)) * -2;
  }

  const tilt = Math.sin(bodyTilt) * 1.5;
  const vy   = visualY + floatOff + bounceY;

  // Tail wag visual
  if (idleAction === 'wag') {
    const tx = 2 + Math.sin(tailWag) * 3;
    ctx.fillStyle = '#2ECC71';
    ctx.fillRect(Math.round(tx), 17 + vy, 3, 2);
    ctx.fillRect(Math.round(tx - 1), 19 + vy, 2, 2);
  }

  // Override eye with blinking
  const effectiveState = isBlinking ? 'sleeping' : state;

  // Use SkinManager to render
  SkinManager.renderFrame(ctx, effectiveState, frame, lookDir, vy, squishY);

  // Particle spawning
  if (state === STATES.LOVE && frame % 12 === 0) {
    spawnHeart(12 + Math.random() * 8, 10 + vy);
  }
  if (state === STATES.HAPPY && frame % 20 === 0) {
    spawnStar(8 + Math.random() * 12, 6 + vy);
  }
  if (state === STATES.SLEEPING && frame % 40 === 0) {
    spawnZZZ(22 + Math.random() * 4, 4 + vy);
  }
  if ((state === STATES.SAD || idleAction === 'sweat') && frame % 35 === 0) {
    spawnSweat(22 + Math.random() * 3, 8 + Math.random() * 4);
  }

  drawParticles();
}

// ── Animation loop ───────────────────────────────────────────────────────────
function animate(ts = 0) {
  frame++;

  updateBlink();
  loveBeat += 0.12;
  bounceY  *= 0.85;
  squishY  *= 0.9;
  visualX  *= 0.92;

  if (state === STATES.IDLE) {
    updateIdle();
  } else {
    stateTimer++;
    const maxTimes = {
      [STATES.HAPPY]:   120,
      [STATES.SAD]:     180,
      [STATES.LOVE]:    140,
      [STATES.EATING]:  200,
      [STATES.SLEEPING]:300,
      [STATES.THINKING]:99999,
      [STATES.SPEAKING]:99999,
    };
    const maxT = maxTimes[state] ?? 100;
    if (stateTimer > maxT && state !== STATES.THINKING && state !== STATES.SPEAKING) {
      setState(STATES.IDLE);
    }
  }

  drawPet();
  requestAnimationFrame(animate);
}

// ── State transitions ─────────────────────────────────────────────────────────
function setState(newState) {
  if (state === newState) return;
  state = newState;
  stateTimer = 0;

  if (newState === STATES.LOVE) {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => spawnHeart(12 + (Math.random() - 0.5) * 8, 10 + (Math.random() - 0.5) * 4), i * 80);
    }
  }
  if (newState === STATES.SAD) {
    for (let i = 0; i < 3; i++) {
      setTimeout(() => spawnSweat(22 + (Math.random() - 0.5) * 4, 8 + (Math.random() - 0.5) * 4), i * 100);
    }
  }
}

// ── External API ─────────────────────────────────────────────────────────────
window.setPetState = (s) => {
  switch (s) {
    case 0: setState(STATES.IDLE);     break;
    case 1: setState(STATES.THINKING); break;
    case 2: setState(STATES.SPEAKING); break;
    default:
      if (Object.values(STATES).includes(s)) setState(s);
  }
};

window.petEmote = (emotion) => {
  const map = {
    happy: STATES.HAPPY, sad: STATES.SAD, love: STATES.LOVE,
    sleep: STATES.SLEEPING, eat: STATES.EATING, idle: STATES.IDLE,
  };
  if (map[emotion]) setState(map[emotion]);
};

// Get/Set active skin
window.petGetSkins = () => SkinManager.getAllSkins().map(s => ({
  id: s.id, name: s.name, author: s.author, preview: s.preview
}));
window.petSetSkin  = (id) => SkinManager.setActiveSkin(id);
window.petGetActiveSkin = () => SkinManager.activeSkin?.id;
window.petUploadSkin = (file) => SkinManager.uploadPNG(file);
window.petDeleteSkin = (id) => SkinManager.deleteCustomSkin(id);

// Drag support via IPC
let isDragging = false;
document.addEventListener('mousedown', (e) => {
  isDragging = true;
  window.petAPI?.dragStart?.({ mouseX: e.screenX, mouseY: e.screenY });
  bounceY = -3; squishY = 2;
});
document.addEventListener('mousemove', (e) => {
  if (isDragging) window.petAPI?.dragMove?.({ screenX: e.screenX, screenY: e.screenY });
});
document.addEventListener('mouseup', () => {
  if (isDragging) { isDragging = false; window.petAPI?.dragEnd?.(); }
});
document.addEventListener('dblclick', () => { window.petAPI?.openChat?.(); });
document.addEventListener('click', (e) => {
  if (e.detail === 1) { bounceY = -2; squishY = 1.5; }
});

// Start
animate();
