// Skin registry - defines all available pet skins
// Simplified pixel art for clarity - each character is clear and recognizable
// 32x32 canvas with clean, simple shapes

const SKINS = [
  // ── Cat ─────────────────────────────────────────────────────────────────
  {
    id: 'cat-blue',
    name: '🐱 像素猫',
    author: 'built-in',
    desc: '蓝色小猫咪',
    preview: null,
    frames: {
      idle:     { parts: BODIES.cat,     eye: EYES.normal, mouth: MOUTHS.neutral, blush: true  },
      happy:    { parts: BODIES.cat,     eye: EYES.happy,  mouth: MOUTHS.smile, blush: true  },
      sad:      { parts: BODIES.cat,     eye: EYES.sad,    mouth: MOUTHS.sad,   blush: false },
      love:     { parts: BODIES.cat,     eye: EYES.love,   mouth: MOUTHS.smile, blush: true  },
      sleeping: { parts: BODIES.cat,     eye: EYES.closed, mouth: MOUTHS.sleep, blush: false },
      eating:   { parts: BODIES.cat,     eye: EYES.normal, mouth: MOUTHS.eat,   blush: false },
      thinking: { parts: BODIES.cat,     eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.cat,     eye: EYES.normal, mouth: MOUTHS.speak,  blush: false },
    }
  },
  // ── Dog ─────────────────────────────────────────────────────────────────
  {
    id: 'dog-brown',
    name: '🐶 小狗',
    author: 'built-in',
    desc: '棕色小狗狗',
    preview: null,
    frames: {
      idle:     { parts: BODIES.dog,     eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      happy:    { parts: BODIES.dog,     eye: EYES.happy,  mouth: MOUTHS.smile, blush: false },
      sad:      { parts: BODIES.dog,     eye: EYES.sad,    mouth: MOUTHS.sad,   blush: false },
      love:     { parts: BODIES.dog,     eye: EYES.love,   mouth: MOUTHS.smile, blush: true  },
      sleeping: { parts: BODIES.dog,     eye: EYES.closed, mouth: MOUTHS.sleep, blush: false },
      eating:   { parts: BODIES.dog,     eye: EYES.normal, mouth: MOUTHS.eat,   blush: false },
      thinking: { parts: BODIES.dog,     eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.dog,     eye: EYES.normal, mouth: MOUTHS.speak,  blush: false },
    }
  },
  // ── Bunny ────────────────────────────────────────────────────────────────
  {
    id: 'bunny-white',
    name: '🐰 小白兔',
    author: 'built-in',
    desc: '粉色小兔子',
    preview: null,
    frames: {
      idle:     { parts: BODIES.bunny,   eye: EYES.normal, mouth: MOUTHS.neutral, blush: true  },
      happy:    { parts: BODIES.bunny,   eye: EYES.happy,  mouth: MOUTHS.smile, blush: true  },
      sad:      { parts: BODIES.bunny,   eye: EYES.sad,    mouth: MOUTHS.sad,   blush: false },
      love:     { parts: BODIES.bunny,   eye: EYES.love,   mouth: MOUTHS.smile, blush: true  },
      sleeping: { parts: BODIES.bunny,   eye: EYES.closed, mouth: MOUTHS.sleep, blush: false },
      eating:   { parts: BODIES.bunny,   eye: EYES.normal, mouth: MOUTHS.eat,   blush: false },
      thinking: { parts: BODIES.bunny,   eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.bunny,   eye: EYES.normal, mouth: MOUTHS.speak,  blush: false },
    }
  },
  // ── Dragon ───────────────────────────────────────────────────────────────
  {
    id: 'dragon-green',
    name: '🐉 小绿龙',
    author: 'built-in',
    desc: '绿色小恐龙',
    preview: null,
    frames: {
      idle:     { parts: BODIES.dragon,  eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      happy:    { parts: BODIES.dragon,  eye: EYES.happy,  mouth: MOUTHS.smile, blush: false },
      sad:      { parts: BODIES.dragon,  eye: EYES.sad,    mouth: MOUTHS.sad,   blush: false },
      love:     { parts: BODIES.dragon,  eye: EYES.love,   mouth: MOUTHS.smile, blush: false },
      sleeping: { parts: BODIES.dragon,  eye: EYES.closed, mouth: MOUTHS.sleep, blush: false },
      eating:   { parts: BODIES.dragon,  eye: EYES.normal, mouth: MOUTHS.eat,   blush: false },
      thinking: { parts: BODIES.dragon,  eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.dragon,  eye: EYES.normal, mouth: MOUTHS.speak,  blush: false },
    }
  },
  // ── Fox ─────────────────────────────────────────────────────────────────
  {
    id: 'fox-orange',
    name: '🦊 小狐狸',
    author: 'built-in',
    desc: '橙色小狐狸',
    preview: null,
    frames: {
      idle:     { parts: BODIES.fox,     eye: EYES.normal, mouth: MOUTHS.neutral, blush: true  },
      happy:    { parts: BODIES.fox,     eye: EYES.happy,  mouth: MOUTHS.smile, blush: true  },
      sad:      { parts: BODIES.fox,     eye: EYES.sad,    mouth: MOUTHS.sad,   blush: false },
      love:     { parts: BODIES.fox,     eye: EYES.love,   mouth: MOUTHS.smile, blush: true  },
      sleeping: { parts: BODIES.fox,     eye: EYES.closed, mouth: MOUTHS.sleep, blush: false },
      eating:   { parts: BODIES.fox,     eye: EYES.normal, mouth: MOUTHS.eat,   blush: false },
      thinking: { parts: BODIES.fox,     eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.fox,     eye: EYES.normal, mouth: MOUTHS.speak,  blush: false },
    }
  },
  // ── Slime ────────────────────────────────────────────────────────────────
  {
    id: 'slime-purple',
    name: '👾 小紫兽',
    author: 'built-in',
    desc: '紫色果冻史莱姆',
    preview: null,
    frames: {
      idle:     { parts: BODIES.slime,   eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      happy:    { parts: BODIES.slime,   eye: EYES.happy,  mouth: MOUTHS.smile, blush: false },
      sad:      { parts: BODIES.slime,   eye: EYES.sad,    mouth: MOUTHS.sad,   blush: false },
      love:     { parts: BODIES.slime,   eye: EYES.love,   mouth: MOUTHS.smile, blush: false },
      sleeping: { parts: BODIES.slime,   eye: EYES.closed, mouth: MOUTHS.sleep, blush: false },
      eating:   { parts: BODIES.slime,   eye: EYES.normal, mouth: MOUTHS.eat,   blush: false },
      thinking: { parts: BODIES.slime,   eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.slime,   eye: EYES.normal, mouth: MOUTHS.speak,  blush: false },
    }
  },
];

// ── Body part definitions (simplified for clarity) ─────────────────────────

const BODIES = {
  // Cat - simple round face with ears and body
  cat: [
    // Head (main circle-ish shape)
    { x: 8,  y: 8,  w: 16, h: 14, color: '#5DADE2' },  // head
    { x: 6,  y: 10, w: 20, h: 10, color: '#5DADE2' },  // head wider
    // Ears
    { x: 7,  y: 4,  w: 5,  h: 6,  color: '#5DADE2' },  // left ear
    { x: 20, y: 4,  w: 5,  h: 6,  color: '#5DADE2' },  // right ear
    { x: 8,  y: 5,  w: 3,  h: 4,  color: '#F5B7B1' },  // left ear inner
    { x: 21, y: 5,  w: 3,  h: 4,  color: '#F5B7B1' },  // right ear inner
    // Body
    { x: 10, y: 20, w: 12, h: 10, color: '#5DADE2' },  // body
    // Tail
    { x: 2,  y: 18, w: 10, h: 4,  color: '#5DADE2' },  // tail base
    { x: 0,  y: 16, w: 4,  h: 4,  color: '#5DADE2' },  // tail tip
    // White belly patch
    { x: 12, y: 22, w: 8,  h: 6,  color: '#FDFEFE' },
    // Legs
    { x: 10, y: 28, w: 4,  h: 4,  color: '#4A89C7' },  // front left leg
    { x: 18, y: 28, w: 4,  h: 4,  color: '#4A89C7' },  // front right leg
  ],

  // Dog - friendly dog face
  dog: [
    // Head
    { x: 8,  y: 8,  w: 16, h: 14, color: '#C0392B' },  // head
    { x: 6,  y: 10, w: 20, h: 10, color: '#C0392B' },  // head wider
    // Ears (floppy)
    { x: 4,  y: 8,  w: 6,  h: 10, color: '#922B21' },  // left ear
    { x: 22, y: 8,  w: 6,  h: 10, color: '#922B21' },  // right ear
    // Snout
    { x: 11, y: 16, w: 10, h: 6,  color: '#FDFEFE' },  // white snout
    { x: 13, y: 17, w: 6,  h: 4,  color: '#2C3E50' },  // nose
    // Body
    { x: 10, y: 20, w: 12, h: 10, color: '#C0392B' },
    // Tail (wags)
    { x: 22, y: 16, w: 8,  h: 4,  color: '#C0392B' },
    { x: 28, y: 14, w: 4,  h: 4,  color: '#922B21' },
    // Legs
    { x: 10, y: 28, w: 4,  h: 4,  color: '#922B21' },
    { x: 18, y: 28, w: 4,  h: 4,  color: '#922B21' },
  ],

  // Bunny - round face with long ears
  bunny: [
    // Head
    { x: 9,  y: 10, w: 14, h: 12, color: '#FDFEFE' },  // head
    { x: 7,  y: 12, w: 18, h: 8,  color: '#FDFEFE' },  // head wider
    // Ears (long)
    { x: 9,  y: -2, w: 4,  h: 14, color: '#FDFEFE' },  // left ear
    { x: 19, y: -2, w: 4,  h: 14, color: '#FDFEFE' },  // right ear
    { x: 10, y: -1, w: 2,  h: 12, color: '#F5B7B1' },  // left ear pink
    { x: 20, y: -1, w: 2,  h: 12, color: '#F5B7B1' },  // right ear pink
    // Body
    { x: 10, y: 20, w: 12, h: 10, color: '#FDFEFE' },
    // Tail (fluffy ball)
    { x: 20, y: 22, w: 5,  h: 5,  color: '#FDFEFE' },
    // Pink nose
    { x: 14, y: 17, w: 4,  h: 3,  color: '#F5B7B1' },
    // Legs
    { x: 10, y: 28, w: 4,  h: 4,  color: '#E8E8E8' },
    { x: 18, y: 28, w: 4,  h: 4,  color: '#E8E8E8' },
  ],

  // Dragon - cute dragon face
  dragon: [
    // Head
    { x: 8,  y: 8,  w: 16, h: 14, color: '#27AE60' },  // head
    { x: 6,  y: 10, w: 20, h: 10, color: '#27AE60' },  // head wider
    // Horns
    { x: 8,  y: 2,  w: 4,  h: 8,  color: '#F39C12' },  // left horn
    { x: 20, y: 2,  w: 4,  h: 8,  color: '#F39C12' },  // right horn
    // Belly
    { x: 11, y: 16, w: 10, h: 6,  color: '#82E0AA' },  // lighter belly
    // Spines on back
    { x: 10, y: 6,  w: 3,  h: 4,  color: '#1E8449' },
    { x: 15, y: 5,  w: 3,  h: 5,  color: '#1E8449' },
    { x: 20, y: 6,  w: 3,  h: 4,  color: '#1E8449' },
    // Body
    { x: 10, y: 20, w: 12, h: 10, color: '#27AE60' },
    // Tail
    { x: 2,  y: 18, w: 10, h: 4,  color: '#27AE60' },
    { x: 0,  y: 16, w: 4,  h: 4,  color: '#1E8449' },  // tail spike
    // Legs
    { x: 10, y: 28, w: 4,  h: 4,  color: '#1E8449' },
    { x: 18, y: 28, w: 4,  h: 4,  color: '#1E8449' },
  ],

  // Fox - pointy ears, fluffy face
  fox: [
    // Head (triangle-ish)
    { x: 8,  y: 10, w: 16, h: 12, color: '#E67E22' },  // head
    { x: 6,  y: 12, w: 20, h: 8,  color: '#E67E22' },  // head wider
    // Ears (pointy)
    { x: 6,  y: 4,  w: 6,  h: 8,  color: '#E67E22' },  // left ear
    { x: 20, y: 4,  w: 6,  h: 8,  color: '#E67E22' },  // right ear
    { x: 8,  y: 6,  w: 3,  h: 5,  color: '#FDFEFE' },  // left ear inner
    { x: 22, y: 6,  w: 3,  h: 5,  color: '#FDFEFE' },  // right ear inner
    // White face patch
    { x: 10, y: 14, w: 12, h: 8,  color: '#FDFEFE' },  // white face
    // Nose
    { x: 14, y: 17, w: 4,  h: 3,  color: '#2C3E50' },
    // Body
    { x: 10, y: 20, w: 12, h: 10, color: '#E67E22' },
    // Tail (big fluffy)
    { x: 20, y: 16, w: 10, h: 8,  color: '#E67E22' },
    { x: 28, y: 14, w: 4,  h: 10, color: '#FDFEFE' },  // white tail tip
    // Legs
    { x: 10, y: 28, w: 4,  h: 4,  color: '#CA6F1E' },
    { x: 18, y: 28, w: 4,  h: 4,  color: '#CA6F1E' },
  ],

  // Slime - simple blob
  slime: [
    // Main blob body
    { x: 8,  y: 12, w: 16, h: 16, color: '#9B59B6' },  // main body
    { x: 6,  y: 14, w: 20, h: 12, color: '#9B59B6' },  // wider middle
    { x: 10, y: 10, w: 12, h: 18, color: '#AF7AC5' },  // lighter front
    // Highlight (gives 3D look)
    { x: 10, y: 12, w: 4,  h: 4,  color: '#D7BDE2' },  // shine
    // Outline
    { x: 8,  y: 10, w: 16, h: 2,  color: '#7D3C98' },  // top
    { x: 6,  y: 12, w: 2,  h: 16, color: '#7D3C98' },  // left
    { x: 24, y: 12, w: 2,  h: 16, color: '#7D3C98' },  // right
    // Bottom bumps
    { x: 8,  y: 26, w: 4,  h: 3,  color: '#7D3C98' },
    { x: 14, y: 26, w: 6,  h: 3,  color: '#7D3C98' },
    { x: 22, y: 26, w: 4,  h: 3,  color: '#7D3C98' },
  ],
};

// ── Eye definitions (clean and clear) ───────────────────────────────────────

const EYES = {
  // Normal happy eyes
  normal: [
    { x: 11, y: 13, w: 4, h: 4, color: '#FFFFFF' },  // left eye white
    { x: 18, y: 13, w: 4, h: 4, color: '#FFFFFF' },  // right eye white
    { x: 12, y: 14, w: 2, h: 2, color: '#2C3E50' },  // left pupil
    { x: 19, y: 14, w: 2, h: 2, color: '#2C3E50' },  // right pupil
  ],
  // Happy squinty eyes (for happy emotion)
  happy: [
    { x: 10, y: 14, w: 6, h: 2, color: '#2C3E50' },  // left happy
    { x: 17, y: 14, w: 6, h: 2, color: '#2C3E50' },  // right happy
  ],
  // Sad droopy eyes
  sad: [
    { x: 11, y: 13, w: 4, h: 4, color: '#FFFFFF' },  // left eye
    { x: 18, y: 13, w: 4, h: 4, color: '#FFFFFF' },  // right eye
    { x: 12, y: 14, w: 2, h: 2, color: '#2C3E50' },  // left pupil
    { x: 19, y: 14, w: 2, h: 2, color: '#2C3E50' },  // right pupil
    // Tear
    { x: 12, y: 17, w: 1, h: 3, color: '#5DADE2' },
    { x: 12, y: 20, w: 1, h: 2, color: '#5DADE2' },
    // Droopy brow
    { x: 10, y: 12, w: 5, h: 1, color: '#2C3E50' },
    { x: 18, y: 12, w: 5, h: 1, color: '#2C3E50' },
  ],
  // Love heart eyes
  love: [
    { x: 10, y: 13, w: 3, h: 3, color: '#FF6B9D' },  // heart left
    { x: 14, y: 13, w: 3, h: 3, color: '#FF6B9D' },  // heart right
    { x: 9,  y: 15, w: 2, h: 2, color: '#FF6B9D' },
    { x: 15, y: 15, w: 2, h: 2, color: '#FF6B9D' },
    { x: 11, y: 16, w: 2, h: 2, color: '#FF6B9D' },
    { x: 17, y: 13, w: 3, h: 3, color: '#FF6B9D' },  // heart right 2
    { x: 21, y: 13, w: 3, h: 3, color: '#FF6B9D' },
    { x: 16, y: 15, w: 2, h: 2, color: '#FF6B9D' },
    { x: 22, y: 15, w: 2, h: 2, color: '#FF6B9D' },
    { x: 18, y: 16, w: 2, h: 2, color: '#FF6B9D' },
  ],
  // Closed sleeping eyes
  closed: [
    { x: 10, y: 15, w: 6, h: 1, color: '#2C3E50' },  // left closed
    { x: 17, y: 15, w: 6, h: 1, color: '#2C3E50' },  // right closed
  ],
};

// ── Mouth definitions ────────────────────────────────────────────────────────

const MOUTHS = {
  neutral: [
    { x: 14, y: 19, w: 4, h: 2, color: '#E74C3C' },  // small mouth
  ],
  smile: [
    { x: 12, y: 18, w: 8, h: 2, color: '#E74C3C' },  // smile
    { x: 11, y: 19, w: 2, h: 1, color: '#E74C3C' },  // corner left
    { x: 19, y: 19, w: 2, h: 1, color: '#E74C3C' },  // corner right
  ],
  sad: [
    { x: 12, y: 21, w: 8, h: 2, color: '#E74C3C' },  // frown
    { x: 11, y: 20, w: 2, h: 1, color: '#E74C3C' },  // corner left
    { x: 19, y: 20, w: 2, h: 1, color: '#E74C3C' },  // corner right
  ],
  eat: [
    { x: 13, y: 18, w: 6, h: 4, color: '#E74C3C' },  // open mouth
    { x: 14, y: 17, w: 4, h: 1, color: '#2C3E50' },  // top lip
  ],
  speak: [
    { x: 13, y: 19, w: 6, h: 2, color: '#2ECC71' },  // talking mouth
    { x: 15, y: 18, w: 2, h: 1, color: '#2ECC71' },
    { x: 17, y: 20, w: 2, h: 1, color: '#2ECC71' },
  ],
  sleep: [
    { x: 14, y: 19, w: 4, h: 1, color: '#E74C3C' },  // small sleeping mouth
  ],
};

// ── Cheek blush (for cute cheeks) ─────────────────────────────────────────────
const BLUSH = [
  { x: 8,  y: 17, w: 3, h: 2, color: '#F5B7B1' },
  { x: 22, y: 17, w: 3, h: 2, color: '#F5B7B1' },
];
