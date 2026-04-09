// Skin registry - defines all available pet skins
// Each skin has metadata + frame data for all animation states
// Frames are 32x32 pixel coordinates + colors for each body part

const SKINS = [
  {
    id: 'cat-blue',
    name: '🐱 像素猫',
    author: 'built-in',
    desc: '蓝色小猫咪',
    preview: null, // filled by generatePreviews()
    frames: {
      idle:     { parts: BODIES.cat, eye: EYES.normal, mouth: MOUTHS.neutral, blush: true,  tail: true  },
      happy:    { parts: BODIES.cat, eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: true,  tail: true  },
      sad:      { parts: BODIES.cat, eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false, tail: false },
      love:     { parts: BODIES.cat, eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: true,  tail: true  },
      sleeping: { parts: BODIES.cat, eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false, tail: false },
      eating:   { parts: BODIES.cat, eye: EYES.normal, mouth: MOUTHS.eat,      blush: false, tail: false },
      thinking: { parts: BODIES.cat, eye: EYES.normal, mouth: MOUTHS.neutral, blush: false, tail: true  },
      speaking: { parts: BODIES.cat, eye: EYES.normal, mouth: MOUTHS.speak,    blush: false, tail: true  },
    }
  },
  {
    id: 'dragon-green',
    name: '🐉 小绿龙',
    author: 'built-in',
    desc: '绿色小恐龙',
    preview: null,
    frames: {
      idle:     { parts: BODIES.dragon, eye: EYES.normal, mouth: MOUTHS.neutral, blush: false, tail: true,  horn: true  },
      happy:    { parts: BODIES.dragon, eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: false, tail: true,  horn: true  },
      sad:      { parts: BODIES.dragon, eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false, tail: false, horn: true  },
      love:     { parts: BODIES.dragon, eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: false, tail: true,  horn: true  },
      sleeping: { parts: BODIES.dragon, eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false, tail: false, horn: true  },
      eating:   { parts: BODIES.dragon, eye: EYES.normal, mouth: MOUTHS.eat,      blush: false, tail: false, horn: true  },
      thinking: { parts: BODIES.dragon, eye: EYES.normal, mouth: MOUTHS.neutral, blush: false, tail: true,  horn: true  },
      speaking: { parts: BODIES.dragon, eye: EYES.normal, mouth: MOUTHS.speak,    blush: false, tail: true,  horn: true  },
    }
  },
  {
    id: 'fox-orange',
    name: '🦊 小狐狸',
    author: 'built-in',
    desc: '橙色小狐狸',
    preview: null,
    frames: {
      idle:     { parts: BODIES.fox, eye: EYES.normal, mouth: MOUTHS.neutral, blush: true,  tail: true,  ear: 'pointed' },
      happy:    { parts: BODIES.fox, eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: true,  tail: true,  ear: 'pointed' },
      sad:      { parts: BODIES.fox, eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false, tail: false, ear: 'pointed' },
      love:     { parts: BODIES.fox, eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: true,  tail: true,  ear: 'pointed' },
      sleeping: { parts: BODIES.fox, eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false, tail: false, ear: 'pointed' },
      eating:   { parts: BODIES.fox, eye: EYES.normal, mouth: MOUTHS.eat,      blush: false, tail: false, ear: 'pointed' },
      thinking: { parts: BODIES.fox, eye: EYES.normal, mouth: MOUTHS.neutral, blush: false, tail: true,  ear: 'pointed' },
      speaking: { parts: BODIES.fox, eye: EYES.normal, mouth: MOUTHS.speak,    blush: false, tail: true,  ear: 'pointed' },
    }
  },
  {
    id: 'bunny-pink',
    name: '🐰 小白兔',
    author: 'built-in',
    desc: '粉色小兔子',
    preview: null,
    frames: {
      idle:     { parts: BODIES.bunny, eye: EYES.normal, mouth: MOUTHS.neutral, blush: true,  tail: 'pill', ear: 'long' },
      happy:    { parts: BODIES.bunny, eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: true,  tail: 'pill', ear: 'long' },
      sad:      { parts: BODIES.bunny, eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false, tail: 'pill', ear: 'droop' },
      love:     { parts: BODIES.bunny, eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: true,  tail: 'pill', ear: 'long' },
      sleeping: { parts: BODIES.bunny, eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false, tail: 'pill', ear: 'droop' },
      eating:   { parts: BODIES.bunny, eye: EYES.normal, mouth: MOUTHS.eat,      blush: false, tail: 'pill', ear: 'long' },
      thinking: { parts: BODIES.bunny, eye: EYES.normal, mouth: MOUTHS.neutral, blush: false, tail: 'pill', ear: 'long' },
      speaking: { parts: BODIES.bunny, eye: EYES.normal, mouth: MOUTHS.speak,    blush: false, tail: 'pill', ear: 'long' },
    }
  },
];

// ── Body part definitions ─────────────────────────────────────────────────────
// Each body part: { x, y, w, h, color } relative to 32×32 canvas
const BODIES = {
  cat: [
    { x: 6,  y: 10, w: 20, h: 18, color: '#4A90D9' },  // main body
    { x: 4,  y: 13, w: 24, h: 12, color: '#4A90D9' },  // body wider
    { x: 8,  y: 6,  w: 16, h: 22, color: '#4A90D9' },  // body taller
    // shading
    { x: 6,  y: 22, w: 20, h: 4,  color: '#3A7BC8' },
    { x: 4,  y: 14, w: 2,  h: 8,  color: '#3A7BC8' },
    { x: 26, y: 14, w: 2,  h: 8,  color: '#3A7BC8' },
    // outline
    { x: 6,  y: 6,  w: 20, h: 2,  color: '#2C3E50' },
    { x: 6,  y: 28, w: 20, h: 2,  color: '#2C3E50' },
    { x: 4,  y: 8,  w: 2,  h: 18, color: '#2C3E50' },
    { x: 26, y: 8,  w: 2,  h: 18, color: '#2C3E50' },
    // highlight
    { x: 8,  y: 8,  w: 4,  h: 6,  color: '#87CEEB' },
    { x: 6,  y: 10, w: 2,  h: 4,  color: '#87CEEB' },
    // feet
    { x: 8,  y: 28, w: 6,  h: 3,  color: '#2C3E50' },
    { x: 18, y: 28, w: 6,  h: 3,  color: '#2C3E50' },
    // ears (green)
    { x: 6,  y: 4,  w: 4,  h: 5,  color: '#2ECC71' },
    { x: 22, y: 4,  w: 4,  h: 5,  color: '#2ECC71' },
    { x: 7,  y: 5,  w: 2,  h: 3,  color: '#FFB6C1' }, // inner ear
    { x: 23, y: 5,  w: 2,  h: 3,  color: '#FFB6C1' },
    // tail
    { x: 2,  y: 16, w: 4,  h: 3,  color: '#2ECC71' },
    { x: 1,  y: 18, w: 3,  h: 2,  color: '#2ECC71' },
  ],
  dragon: [
    { x: 5,  y: 11, w: 22, h: 17, color: '#27AE60' },
    { x: 3,  y: 14, w: 26, h: 11, color: '#27AE60' },
    { x: 7,  y: 7,  w: 18, h: 21, color: '#27AE60' },
    // shading
    { x: 5,  y: 22, w: 22, h: 4,  color: '#1E8449' },
    { x: 3,  y: 16, w: 2,  h: 7,  color: '#1E8449' },
    { x: 27, y: 16, w: 2,  h: 7,  color: '#1E8449' },
    // outline
    { x: 5,  y: 7,  w: 22, h: 2,  color: '#145A32' },
    { x: 5,  y: 28, w: 22, h: 2,  color: '#145A32' },
    { x: 3,  y: 9,  w: 2,  h: 17, color: '#145A32' },
    { x: 27, y: 9,  w: 2,  h: 17, color: '#145A32' },
    // highlight
    { x: 7,  y: 9,  w: 4,  h: 5,  color: '#58D68D' },
    // feet (bigger, dragon claws)
    { x: 6,  y: 28, w: 7,  h: 3,  color: '#145A32' },
    { x: 19, y: 28, w: 7,  h: 3,  color: '#145A32' },
    // horns (small triangles on head)
    { x: 7,  y: 3,  w: 3,  h: 5,  color: '#F39C12' },
    { x: 22, y: 3,  w: 3,  h: 5,  color: '#F39C12' },
    // tail spiky
    { x: 1,  y: 18, w: 4,  h: 3,  color: '#27AE60' },
    { x: 0,  y: 20, w: 3,  h: 3,  color: '#1E8449' },
  ],
  fox: [
    { x: 6,  y: 11, w: 20, h: 17, color: '#E67E22' },
    { x: 4,  y: 14, w: 24, h: 11, color: '#E67E22' },
    { x: 8,  y: 7,  w: 16, h: 21, color: '#E67E22' },
    // white belly
    { x: 10, y: 18, w: 12, h: 9,  color: '#FDFEFE' },
    // shading
    { x: 6,  y: 22, w: 20, h: 4,  color: '#CA6F1E' },
    // outline
    { x: 6,  y: 7,  w: 20, h: 2,  color: '#784212' },
    { x: 6,  y: 28, w: 20, h: 2,  color: '#784212' },
    { x: 4,  y: 9,  w: 2,  h: 16, color: '#784212' },
    { x: 26, y: 9,  w: 2,  h: 16, color: '#784212' },
    // highlight
    { x: 8,  y: 9,  w: 4,  h: 5,  color: '#F0B27A' },
    // feet
    { x: 7,  y: 28, w: 6,  h: 3,  color: '#784212' },
    { x: 19, y: 28, w: 6,  h: 3,  color: '#784212' },
    // pointed ears (triangle-ish)
    { x: 5,  y: 3,  w: 5,  h: 6,  color: '#E67E22' },
    { x: 22, y: 3,  w: 5,  h: 6,  color: '#E67E22' },
    { x: 6,  y: 4,  w: 3,  h: 4,  color: '#FDFEFE' },
    { x: 23, y: 4,  w: 3,  h: 4,  color: '#FDFEFE' },
    // fluffy tail (big and orange/white)
    { x: 0,  y: 14, w: 6,  h: 8,  color: '#E67E22' },
    { x: -1, y: 16, w: 4,  h: 5,  color: '#FDFEFE' },
  ],
  bunny: [
    { x: 7,  y: 12, w: 18, h: 16, color: '#FADBD8' },
    { x: 5,  y: 15, w: 22, h: 10, color: '#FADBD8' },
    { x: 9,  y: 8,  w: 14, h: 20, color: '#FADBD8' },
    // shading
    { x: 7,  y: 22, w: 18, h: 4,  color: '#E6B0AA' },
    { x: 5,  y: 17, w: 2,  h: 6,  color: '#E6B0AA' },
    { x: 25, y: 17, w: 2,  h: 6,  color: '#E6B0AA' },
    // outline
    { x: 7,  y: 8,  w: 18, h: 2,  color: '#A93226' },
    { x: 7,  y: 28, w: 18, h: 2,  color: '#A93226' },
    { x: 5,  y: 10, w: 2,  h: 16, color: '#A93226' },
    { x: 25, y: 10, w: 2,  h: 16, color: '#A93226' },
    // highlight
    { x: 9,  y: 10, w: 4,  h: 5,  color: '#FFFFFF' },
    // feet
    { x: 8,  y: 28, w: 6,  h: 3,  color: '#A93226' },
    { x: 18, y: 28, w: 6,  h: 3,  color: '#A93226' },
    // long ears
    { x: 9,  y: -2, w: 4,  h: 12, color: '#FADBD8' },
    { x: 19, y: -2, w: 4,  h: 12, color: '#FADBD8' },
    { x: 10, y: -1, w: 2,  h: 10, color: '#F1948A' }, // inner ear pink
    { x: 20, y: -1, w: 2,  h: 10, color: '#F1948A' },
    // outline ears
    { x: 9,  y: -2, w: 4,  h: 2,  color: '#A93226' },
    { x: 19, y: -2, w: 4,  h: 2,  color: '#A93226' },
    // pill tail
    { x: 1,  y: 22, w: 4,  h: 4,  color: '#FFFFFF' },
    { x: 0,  y: 23, w: 2,  h: 2,  color: '#A93226' },
  ],
};

// ── Eye definitions ───────────────────────────────────────────────────────────
const EYES = {
  normal: [
    { x: 10, y: 13, w: 5, h: 5, color: '#FFFFFF' },
    { x: 18, y: 13, w: 5, h: 5, color: '#FFFFFF' },
    { x: 12, y: 15, w: 2, h: 2, color: '#2C3E50' },
    { x: 20, y: 15, w: 2, h: 2, color: '#2C3E50' },
    { x: 11, y: 14, w: 1, h: 1, color: '#87CEEB' }, // shine
    { x: 19, y: 14, w: 1, h: 1, color: '#87CEEB' },
  ],
  happy: [
    { x: 9,  y: 13, w: 7, h: 2, color: '#2C3E50' },
    { x: 17, y: 13, w: 7, h: 2, color: '#2C3E50' },
    { x: 8,  y: 12, w: 2, h: 2, color: '#2C3E50' },
    { x: 16, y: 12, w: 2, h: 2, color: '#2C3E50' },
    { x: 13, y: 11, w: 2, h: 2, color: '#2C3E50' },
    { x: 21, y: 11, w: 2, h: 2, color: '#2C3E50' },
  ],
  sad: [
    { x: 10, y: 13, w: 5, h: 5, color: '#FFFFFF' },
    { x: 18, y: 13, w: 5, h: 5, color: '#FFFFFF' },
    { x: 12, y: 15, w: 2, h: 2, color: '#2C3E50' },
    { x: 20, y: 15, w: 2, h: 2, color: '#2C3E50' },
    // tear
    { x: 13, y: 18, w: 1, h: 3, color: '#5DADE2' },
    { x: 13, y: 21, w: 1, h: 2, color: '#5DADE2' },
    // sad eyebrow
    { x: 9,  y: 12, w: 4, h: 1, color: '#2C3E50' },
    { x: 20, y: 12, w: 4, h: 1, color: '#2C3E50' },
  ],
  heart: [
    // Heart-shaped eyes drawn via small rects
    { x: 10, y: 12, w: 3, h: 3, color: '#FF6B9D' },
    { x: 14, y: 12, w: 3, h: 3, color: '#FF6B9D' },
    { x: 9,  y: 14, w: 2, h: 2, color: '#FF6B9D' },
    { x: 15, y: 14, w: 2, h: 2, color: '#FF6B9D' },
    { x: 11, y: 15, w: 2, h: 2, color: '#FF6B9D' },
    { x: 18, y: 12, w: 3, h: 3, color: '#FF6B9D' },
    { x: 22, y: 12, w: 3, h: 3, color: '#FF6B9D' },
    { x: 17, y: 14, w: 2, h: 2, color: '#FF6B9D' },
    { x: 23, y: 14, w: 2, h: 2, color: '#FF6B9D' },
    { x: 19, y: 15, w: 2, h: 2, color: '#FF6B9D' },
  ],
  sleep: [
    { x: 10, y: 15, w: 5, h: 1, color: '#2C3E50' },
    { x: 18, y: 15, w: 5, h: 1, color: '#2C3E50' },
  ],
};

// ── Mouth definitions ────────────────────────────────────────────────────────
const MOUTHS = {
  neutral: [{ x: 13, y: 22, w: 6, h: 2, color: '#E74C3C' }],
  bigSmile: [
    { x: 12, y: 21, w: 8, h: 2, color: '#E74C3C' },
    { x: 11, y: 22, w: 2, h: 1, color: '#E74C3C' },
    { x: 19, y: 22, w: 2, h: 1, color: '#E74C3C' },
  ],
  frown: [
    { x: 12, y: 23, w: 8, h: 2, color: '#E74C3C' },
    { x: 11, y: 22, w: 2, h: 1, color: '#E74C3C' },
    { x: 19, y: 22, w: 2, h: 1, color: '#E74C3C' },
  ],
  eat: [
    { x: 13, y: 21, w: 6, h: 3, color: '#E74C3C' },
    { x: 14, y: 20, w: 4, h: 1, color: '#2C3E50' }, // top beak
  ],
  speak: [
    { x: 13, y: 21, w: 6, h: 2, color: '#2ECC71' },
    { x: 15, y: 20, w: 2, h: 1, color: '#2ECC71' },
  ],
  sleep: [{ x: 13, y: 22, w: 6, h: 1, color: '#E74C3C' }],
};

// ── Cheek blush ───────────────────────────────────────────────────────────────
const BLUSH = [
  { x: 6,  y: 18, w: 4, h: 3, color: '#FFB6C1' },
  { x: 22, y: 18, w: 4, h: 3, color: '#FFB6C1' },
];
