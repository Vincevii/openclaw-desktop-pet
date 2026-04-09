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
const FACES = { IDLE: 0, HAPPY: 1, SAD: 2, LOVE: 3, SLEEPING: 4, EATING: 5 };

let state        = STATES.IDLE;
let stateTimer   = 0;
let idleAction   = 'breathe'; // current idle micro-action
let idleTimer    = 0;
let frame        = 0;
let blinkTimer   = 0;
let isBlinking   = false;
let loveBeat     = 0;   // heart-eye pulse
let sweatDrops   = [];   // {x,y,vy,life}
let hearts       = [];   // {x,y,vy,vx,life,size}
let stars        = [];   // {x,y,vy,life,size}
let zzz          = [];   // {x,y,vy,life}
let tailWag      = 0;
let lookDir      = 0;    // -1 left, 0 center, 1 right
let bodyTilt     = 0;    // lean angle
let squishY      = 0;    // vertical squish for bounce
let bounceY      = 0;    // bounce offset
let floatPhase   = 0;    // idle floating

// ── Palette ──────────────────────────────────────────────────────────────────
const P = {
  body:   '#4A90D9',
  bodyD:  '#3A7BC8',   // darker shade
  eye:    '#FFFFFF',
  pupil:  '#2C3E50',
  pupilS: '#E74C3C',   // heart/special eye
  mouth:  '#E74C3C',
  cheek:  '#FFB6C1',
  accent: '#2ECC71',
  dark:   '#2C3E50',
  light:  '#87CEEB',
  star:   '#F39C12',
  love:   '#FF6B9D',
  sad:    '#5DADE2',
  sleep:  '#9B59B6',
};

// ── Pet position (screen-relative, for roaming) ──────────────────────────────
// Window manages position; we just animate visual offsets
let visualX = 0;  // small visual offset from base
let visualY = 0;

// ── Helpers ──────────────────────────────────────────────────────────────────
function rnd(a, b) { return a + Math.random() * (b - a); }
function ri(a, b)  { return Math.floor(rnd(a, b)); }

function spawnHeart(x, y) {
  hearts.push({ x, y, vy: rnd(-1.5, -0.8), vx: rnd(-0.4, 0.4), life: 1, size: rnd(2, 4) });
}
function spawnStar(x, y) {
  stars.push({ x, y, vy: rnd(-1.2, -0.6), vx: rnd(-0.3, 0.3), life: 1, size: rnd(1.5, 3) });
}
function spawnSweat(x, y) {
  sweatDrops.push({ x, y, vy: 0.5, life: 1 });
}
function spawnZZZ(x, y) {
  zzz.push({ x, y, vy: -0.4, life: 1 });
}

// ── Pixel primitives ──────────────────────────────────────────────────────────
function px(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

// Draw a 3×3 heart pixel pattern at anchor (cx, cy)
function drawHeart(cx, cy, size, color) {
  const s = size;
  px(cx - s,  cy - s,  s, s, color);
  px(cx + s,  cy - s,  s, s, color);
  px(cx - s*2,cy,      s, s, color);
  px(cx + s*2,cy,      s, s, color);
  px(cx - s,  cy + s,  s, s, color);
  px(cx + s,  cy + s,  s, s, color);
  px(cx,      cy + s*2,s, s, color);
}

// Draw a 3×3 star pixel pattern
function drawStar(cx, cy, size, color) {
  const s = size;
  px(cx,      cy - s*2, s, s, color);
  px(cx - s,  cy - s,  s, s, color);
  px(cx + s,  cy - s,  s, s, color);
  px(cx - s*2,cy,      s, s, color);
  px(cx + s*2,cy,      s, s, color);
  px(cx - s,  cy + s,  s, s, color);
  px(cx + s,  cy + s,  s, s, color);
  px(cx,      cy + s*2, s, s, color);
}

// ── Main draw ────────────────────────────────────────────────────────────────
function drawPet() {
  ctx.clearRect(0, 0, 32, 32);

  // ── Floating / bounce offset ────────────────────────────────────────────
  floatPhase += 0.05;
  let floatOff = 0;
  if (state === STATES.IDLE)     floatOff = Math.sin(floatPhase) * 1.2;
  if (state === STATES.SLEEPING) floatOff = Math.sin(floatPhase * 0.3) * 0.4;
  if (state === STATES.HAPPY || state === STATES.LOVE) {
    floatOff = Math.abs(Math.sin(floatPhase * 1.5)) * -2; // jump on joy
  }

  const tilt = Math.sin(bodyTilt) * 1.5;
  const vy   = visualY + floatOff + bounceY + Math.sin(frame * 0.1) * squishY;

  // ── Tail wag ─────────────────────────────────────────────────────────────
  tailWag += 0.18;
  const tailX = 3 + Math.sin(tailWag) * 2;

  // ── Body ─────────────────────────────────────────────────────────────────
  const bx = 6 + tilt + visualX;
  const by = 10 + vy;

  // Shadow
  if (state !== STATES.SLEEPING) {
    px(bx, by + 24, 20, 1, 'rgba(0,0,0,0.2)');
  }

  px(bx,     by,      20, 18, P.body);
  px(bx - 2, by + 4,  24, 12, P.body);
  px(bx + 2, by - 4,  16, 22, P.body);

  // Body shading
  px(bx,     by + 14, 20, 4,  P.bodyD);
  px(bx - 2, by + 10, 2,  6,  P.bodyD);
  px(bx + 20,by + 10, 2,  6,  P.bodyD);

  // Highlight
  px(bx + 4, by + 2,  4,  6,  P.light);
  px(bx + 2, by + 4,  2,  4,  P.light);

  // Outline
  px(bx,     by - 4,  20, 2,  P.dark);
  px(bx,     by + 22, 20, 2,  P.dark);
  px(bx - 2, by,      2,  18, P.dark);
  px(bx + 20,by,      2,  18, P.dark);

  // ── Ears ─────────────────────────────────────────────────────────────────
  const earBob = state === STATES.HAPPY ? Math.sin(frame * 0.4) * 2 : 0;
  px(bx + 2,  by - 6 + earBob, 4, 5, P.accent);
  px(bx + 16,by - 6 + earBob, 4, 5, P.accent);
  // Inner ear
  px(bx + 3,  by - 5 + earBob, 2, 3, P.light);
  px(bx + 17,by - 5 + earBob, 2, 3, P.light);

  // ── Tail ─────────────────────────────────────────────────────────────────
  px(tailX,  by + 8,  3, 2, P.accent);
  px(tailX - 1, by + 10, 2, 2, P.accent);

  // ── Feet ─────────────────────────────────────────────────────────────────
  const footBob = state === STATES.EATING ? Math.sin(frame * 0.5) * 2 : 0;
  px(bx + 3,  by + 22, 6, 3, P.dark);
  px(bx + 15,by + 22, 6, 3, P.dark);
  px(bx + 4 + footBob,  by + 22, 4, 2, P.bodyD);
  px(bx + 16 + footBob, by + 22, 4, 2, P.bodyD);

  // ── Eyes ─────────────────────────────────────────────────────────────────
  const ex = bx + lookDir * 2; // look direction offset

  if (state === STATES.SLEEPING) {
    // Closed sleepy eyes (lines)
    px(10 + ex, by + 13, 5, 1, P.dark);
    px(18 + ex, by + 13, 5, 1, P.dark);
    // ZZZ
    spawnZZZ(bx + 22, by - 4);
  } else if (state === STATES.LOVE) {
    // Heart eyes
    const pulse = Math.sin(loveBeat) * 1;
    drawHeart(12 + ex + pulse, 15 + vy, 2, P.love);
    drawHeart(20 + ex - pulse, 15 + vy, 2, P.love);
    px(12 + ex, 15 + vy + 3, 1, 1, P.love); // connection
    px(20 + ex, 15 + vy + 3, 1, 1, P.love);
  } else if (state === STATES.HAPPY) {
    // Happy curved eyes (^ ^)
    px(10 + ex, 14 + vy, 5, 2, P.dark);
    px(18 + ex, 14 + vy, 5, 2, P.dark);
    px(9,  13 + vy, 2, 2, P.dark);
    px(17, 13 + vy, 2, 2, P.dark);
    px(13, 12 + vy, 2, 2, P.dark);
    px(21, 12 + vy, 2, 2, P.dark);
  } else if (state === STATES.SAD) {
    // Droopy eyes with tear
    px(10 + ex, 14 + vy, 5, 5, P.eye);
    px(18 + ex, 14 + vy, 5, 5, P.eye);
    px(12 + ex, 15 + vy, 2, 2, P.pupil);
    px(20 + ex, 15 + vy, 2, 2, P.pupil);
    // Tear
    px(13 + ex, 19 + vy, 1, 2, '#5DADE2');
    px(13 + ex, 21 + vy, 1, 2, '#5DADE2');
  } else if (isBlinking) {
    px(10 + ex, 15 + vy, 5, 2, P.dark);
    px(18 + ex, 15 + vy, 5, 2, P.dark);
  } else {
    px(10 + ex, 13 + vy, 5, 5, P.eye);
    px(18 + ex, 13 + vy, 5, 5, P.eye);
    px(12 + ex, 15 + vy, 2, 2, P.pupil);
    px(20 + ex, 15 + vy, 2, 2, P.pupil);
    // Eye shine
    px(11 + ex, 14 + vy, 1, 1, P.light);
    px(19 + ex, 14 + vy, 1, 1, P.light);
  }

  // ── Cheeks ────────────────────────────────────────────────────────────────
  if (state === STATES.LOVE || state === STATES.HAPPY) {
    const blush = Math.sin(frame * 0.1) * 0.5 + 0.5;
    ctx.globalAlpha = 0.4 + blush * 0.4;
    px(6,  by + 17, 4, 3, '#FF9999');
    px(22, by + 17, 4, 3, '#FF9999');
    ctx.globalAlpha = 1;
  } else {
    px(7,  by + 18, 3, 2, P.cheek);
    px(23, by + 18, 3, 2, P.cheek);
  }

  // ── Mouth ────────────────────────────────────────────────────────────────
  if (state === STATES.SPEAKING) {
    const mv = Math.sin(frame * 0.5) > 0 ? 3 : 1;
    px(13, by + 21, 6, mv, P.accent);
    px(15, by + 21 - mv, 2, mv, P.accent); // open mouth shape
  } else if (state === STATES.EATING) {
    // Munching mouth
    const mv = Math.abs(Math.sin(frame * 0.4)) > 0.5 ? 3 : 1;
    px(13, by + 21, 6, mv, P.mouth);
  } else if (state === STATES.HAPPY || state === STATES.LOVE) {
    // Big smile
    px(12, by + 21, 8, 2, P.mouth);
    px(11, by + 22, 2, 1, P.mouth);
    px(19, by + 22, 2, 1, P.mouth);
  } else if (state === STATES.SAD) {
    // Frown
    px(12, by + 23, 8, 2, P.mouth);
    px(11, by + 22, 2, 1, P.mouth);
    px(19, by + 22, 2, 1, P.mouth);
  } else if (state === STATES.SLEEPING) {
    px(13, by + 22, 6, 1, P.mouth); // slight open sleeping mouth
  } else {
    px(13, by + 22, 6, 2, P.mouth);
  }

  // ── Sweat (nervous/sad) ──────────────────────────────────────────────────
  if (state === STATES.SAD || idleAction === 'sweat') {
    if (frame % 30 === 0) spawnSweat(bx + 22, by + 8);
  }

  // ── Particles ────────────────────────────────────────────────────────────
  // Hearts (love / happy)
  if ((state === STATES.LOVE || state === STATES.HAPPY) && frame % 12 === 0) {
    spawnHeart(bx + 10 + ri(0, 10), by - 2);
  }
  // Stars (happy)
  if (state === STATES.HAPPY && frame % 20 === 0) {
    spawnStar(bx + 5 + ri(0, 15), by - 4);
  }

  drawParticles();
}

function drawParticles() {
  // Hearts
  hearts = hearts.filter(h => h.life > 0);
  hearts.forEach(h => {
    ctx.globalAlpha = h.life;
    drawHeart(h.x, h.y, h.size, P.love);
    h.x += h.vx; h.y += h.vy; h.life -= 0.015;
  });
  ctx.globalAlpha = 1;

  // Stars
  stars = stars.filter(s => s.life > 0);
  stars.forEach(s => {
    ctx.globalAlpha = s.life;
    drawStar(s.x, s.y, s.size, P.star);
    s.x += s.vx; s.y += s.vy; s.life -= 0.02;
  });
  ctx.globalAlpha = 1;

  // ZZZ
  zzz = zzz.filter(z => z.life > 0);
  zzz.forEach(z => {
    ctx.globalAlpha = z.life;
    ctx.fillStyle = P.sleep;
    ctx.font = '5px monospace';
    ctx.fillText('z', z.x, z.y);
    z.y += z.vy; z.life -= 0.012;
  });
  ctx.globalAlpha = 1;

  // Sweat
  sweatDrops = sweatDrops.filter(d => d.life > 0);
  sweatDrops.forEach(d => {
    ctx.globalAlpha = d.life;
    px(d.x, d.y, 1, 2, '#5DADE2');
    d.y += d.vy; d.life -= 0.025;
  });
  ctx.globalAlpha = 1;
}

// ── State transitions ────────────────────────────────────────────────────────
function setState(newState) {
  if (state === newState) return;
  state = newState;
  stateTimer = 0;

  // Spawn burst of hearts on LOVE
  if (newState === STATES.LOVE) {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => spawnHeart(12 + ri(-4, 4), 10 + ri(-4, 4)), i * 80);
    }
  }
  // Sweat on SAD
  if (newState === STATES.SAD) {
    for (let i = 0; i < 3; i++) setTimeout(() => spawnSweat(22 + ri(-2, 2), 8 + ri(-2, 2)), i * 100));
  }
}

// ── Idle action system ───────────────────────────────────────────────────────
const IDLE_ACTIONS = ['breathe', 'lookL', 'lookR', 'wag', 'shake', 'sweat', 'stretch'];
let idleActionTimer = 0;

function updateIdle(dt) {
  idleTimer++;
  idleActionTimer++;

  // Change idle micro-action every 90-200 frames
  if (idleActionTimer > 90 + ri(0, 110)) {
    idleAction = IDLE_ACTIONS[ri(0, IDLE_ACTIONS.length)];
    idleActionTimer = 0;
    lookDir = 0;
  }

  // Apply idle micro-actions
  switch (idleAction) {
    case 'lookL': lookDir = Math.max(lookDir - 0.05, -1); break;
    case 'lookR': lookDir = Math.min(lookDir + 0.05,  1); break;
    case 'shake':
      bodyTilt += 0.15;
      if (idleActionTimer > 20) { bodyTilt = 0; idleActionTimer = 0; idleAction = 'breathe'; }
      break;
    case 'wag':
      tailWag += 0.35;
      break;
    case 'sweat':
      if (idleActionTimer === 1) spawnSweat(22, 8);
      break;
    case 'stretch':
      squishY = Math.sin(idleActionTimer * 0.15) * 2;
      if (idleActionTimer > 40) { squishY = 0; idleActionTimer = 0; idleAction = 'breathe'; }
      break;
    default: // breathe
      lookDir *= 0.95; // slowly return to center
      break;
  }
}

// ── Blink ─────────────────────────────────────────────────────────────────────
function updateBlink() {
  blinkTimer++;
  if (!isBlinking && blinkTimer > 100 + Math.random() * 80) {
    isBlinking = true;
    blinkTimer = 0;
  }
  if (isBlinking && blinkTimer > 8 + Math.random() * 6) {
    isBlinking = false;
    blinkTimer = 0;
  }
}

// ── Main loop ─────────────────────────────────────────────────────────────────
let lastTime = 0;
function animate(ts = 0) {
  const dt = ts - lastTime;
  lastTime = ts;
  frame++;

  updateBlink();

  // Love beat pulse
  loveBeat += 0.12;

  // Bounce decay
  bounceY *= 0.85;
  squishY *= 0.9;
  visualX *= 0.92;

  // Idle action updates
  if (state === STATES.IDLE) {
    updateIdle(dt);
  } else {
    // Return to idle after state expires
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
    const maxT = maxTimes[state] || 100;
    if (stateTimer > maxT && state !== STATES.THINKING && state !== STATES.SPEAKING) {
      setState(STATES.IDLE);
    }
  }

  drawPet();
  requestAnimationFrame(animate);
}

// ── External API ─────────────────────────────────────────────────────────────
window.setPetState = (s) => {
  switch (s) {
    case 0: setState(STATES.IDLE);     break;
    case 1: setState(STATES.THINKING); break;
    case 2: setState(STATES.SPEAKING); break;
    default: setState(s);
  }
};

// Trigger specific emotions from outside
window.petEmote = (emotion) => {
  switch (emotion) {
    case 'happy':   setState(STATES.HAPPY);   break;
    case 'sad':     setState(STATES.SAD);     break;
    case 'love':    setState(STATES.LOVE);    break;
    case 'sleep':   setState(STATES.SLEEPING); break;
    case 'eat':     setState(STATES.EATING);  break;
    case 'idle':    setState(STATES.IDLE);    break;
  }
};

// Drag support via IPC
let isDragging = false;
document.addEventListener('mousedown', (e) => {
  isDragging = true;
  window.petAPI?.dragStart?.({ mouseX: e.screenX, mouseY: e.screenY });
  // Bounce on grab
  bounceY = -3;
  squishY = 2;
});
document.addEventListener('mousemove', (e) => {
  if (isDragging) window.petAPI?.dragMove?.({ screenX: e.screenX, screenY: e.screenY });
});
document.addEventListener('mouseup', () => {
  if (isDragging) { isDragging = false; window.petAPI?.dragEnd?.(); }
});
document.addEventListener('dblclick', () => { window.petAPI?.openChat?.(); });

// Also bounce on single click
document.addEventListener('click', (e) => {
  if (e.detail === 1) {
    bounceY = -2;
    squishY = 1.5;
  }
});

// Start
animate();
