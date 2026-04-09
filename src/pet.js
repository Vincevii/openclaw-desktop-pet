const canvas = document.getElementById('pet');
const ctx = canvas.getContext('2d');

const STATES = { IDLE: 0, THINKING: 1, SPEAKING: 2 };
let state = STATES.IDLE;
let frame = 0;
let blinkTimer = 0;
let isBlinking = false;

// Pixel art pet (16x16 color palette)
const PALETTE = {
  body: '#4A90D9',
  eye: '#FFFFFF',
  pupil: '#2C3E50',
  mouth: '#E74C3C',
  cheek: '#FFB6C1',
  accent: '#2ECC71',
  dark: '#2C3E50',
  light: '#87CEEB',
  think: '#F39C12',
};

function drawPet() {
  ctx.clearRect(0, 0, 32, 32);
  
  const bounce = Math.sin(frame * 0.1) * 1;
  const squish = state === STATES.SPEAKING ? Math.sin(frame * 0.5) * 0.5 : 0;

  // Body (rounded blob)
  ctx.fillStyle = PALETTE.body;
  ctx.fillRect(6, 8 + bounce, 20, 18 + squish);
  ctx.fillRect(4, 12 + bounce, 24, 12 + squish);
  ctx.fillRect(8, 6 + bounce, 16, 22 + squish);

  // Light highlight
  ctx.fillStyle = PALETTE.light;
  ctx.fillRect(8, 8 + bounce, 4, 6);
  ctx.fillRect(6, 10 + bounce, 2, 4);

  // Dark outline
  ctx.fillStyle = PALETTE.dark;
  ctx.fillRect(6, 6 + bounce, 20, 2);
  ctx.fillRect(6, 26 + bounce + squish, 20, 2);
  ctx.fillRect(4, 8 + bounce, 2, 18 + squish);
  ctx.fillRect(26, 8 + bounce, 2, 18 + squish);

  // Ears
  ctx.fillStyle = PALETTE.accent;
  ctx.fillRect(6, 4 + bounce, 4, 4);
  ctx.fillRect(22, 4 + bounce, 4, 4);

  // Eyes
  if (!isBlinking) {
    ctx.fillStyle = PALETTE.eye;
    ctx.fillRect(10, 13 + bounce, 5, 5);
    ctx.fillRect(18, 13 + bounce, 5, 5);
    ctx.fillStyle = PALETTE.pupil;
    ctx.fillRect(12, 15 + bounce, 2, 2);
    ctx.fillRect(20, 15 + bounce, 2, 2);
  } else {
    ctx.fillStyle = PALETTE.dark;
    ctx.fillRect(10, 15 + bounce, 5, 2);
    ctx.fillRect(18, 15 + bounce, 5, 2);
  }

  // Cheeks
  ctx.fillStyle = PALETTE.cheek;
  ctx.fillRect(8, 19 + bounce, 3, 2);
  ctx.fillRect(22, 19 + bounce, 3, 2);

  // Mouth
  ctx.fillStyle = state === STATES.SPEAKING ? PALETTE.accent : PALETTE.mouth;
  if (state === STATES.SPEAKING) {
    const mouthH = Math.abs(Math.sin(frame * 0.3)) > 0.5 ? 3 : 1;
    ctx.fillRect(14, 21 + bounce, 4, mouthH);
  } else {
    ctx.fillRect(14, 22 + bounce, 4, 2);
  }

  // Feet
  ctx.fillStyle = PALETTE.dark;
  ctx.fillRect(8, 26 + bounce + squish, 5, 3);
  ctx.fillRect(19, 26 + bounce + squish, 5, 3);

  // State indicators
  if (state === STATES.THINKING) {
    ctx.fillStyle = PALETTE.think;
    ctx.fillRect(27, 4 + bounce, 3, 1);
    ctx.fillRect(29, 2 + bounce, 1, 1);
    ctx.fillRect(27, 2 + bounce, 1, 1);
  }

  if (state === STATES.SPEAKING) {
    const wave = Math.sin(frame * 0.3) * 2;
    ctx.fillStyle = PALETTE.accent;
    ctx.fillRect(27, 16 + wave, 2, 1);
    ctx.fillRect(29, 14 + wave, 2, 1);
    ctx.fillRect(27, 18 + wave, 2, 1);
  }
}

function animate() {
  frame++;
  
  blinkTimer++;
  if (blinkTimer > 120 + Math.random() * 60) {
    isBlinking = true;
    if (blinkTimer > 125 + Math.random() * 60) {
      isBlinking = false;
      blinkTimer = 0;
    }
  }

  drawPet();
  requestAnimationFrame(animate);
}

// Drag support via IPC (no @electron/remote dependency)
let isDragging = false;

document.addEventListener('mousedown', (e) => {
  isDragging = true;
  window.petAPI?.dragStart?.({ mouseX: e.screenX, mouseY: e.screenY });
});

document.addEventListener('mousemove', (e) => {
  if (isDragging) {
    window.petAPI?.dragMove?.({ screenX: e.screenX, screenY: e.screenY });
  }
});

document.addEventListener('mouseup', () => {
  if (isDragging) {
    isDragging = false;
    window.petAPI?.dragEnd?.();
  }
});

// Double-click opens chat
document.addEventListener('dblclick', () => {
  window.petAPI?.openChat?.();
});

// Expose state for external control
window.setPetState = (s) => { state = s; };

animate();
