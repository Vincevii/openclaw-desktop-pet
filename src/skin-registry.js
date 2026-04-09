// Skin registry - defines all available pet skins
// Each skin has metadata + frame data for all animation states
// Frames are 32x32 pixel coordinates + colors for each body part

const SKINS = [
  // ── Original Animals ────────────────────────────────────────────────────────
  {
    id: 'cat-blue',
    name: '🐱 像素猫',
    author: 'built-in',
    desc: '蓝色小猫咪',
    preview: null,
    frames: {
      idle:     { parts: BODIES.cat,     eye: EYES.normal, mouth: MOUTHS.neutral, blush: true  },
      happy:    { parts: BODIES.cat,     eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: true  },
      sad:      { parts: BODIES.cat,     eye: EYES.sad,    mouth: MOUTHS.frown,   blush: false },
      love:     { parts: BODIES.cat,     eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: true  },
      sleeping: { parts: BODIES.cat,     eye: EYES.sleep,  mouth: MOUTHS.sleep,   blush: false },
      eating:   { parts: BODIES.cat,     eye: EYES.normal, mouth: MOUTHS.eat,     blush: false },
      thinking: { parts: BODIES.cat,     eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.cat,     eye: EYES.normal, mouth: MOUTHS.speak,   blush: false },
    }
  },
  {
    id: 'dragon-green',
    name: '🐉 小绿龙',
    author: 'built-in',
    desc: '绿色小恐龙',
    preview: null,
    frames: {
      idle:     { parts: BODIES.dragon,  eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      happy:    { parts: BODIES.dragon,  eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: false },
      sad:      { parts: BODIES.dragon,  eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false },
      love:     { parts: BODIES.dragon,  eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: false },
      sleeping: { parts: BODIES.dragon,  eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false },
      eating:   { parts: BODIES.dragon,  eye: EYES.normal, mouth: MOUTHS.eat,      blush: false },
      thinking: { parts: BODIES.dragon,  eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.dragon,  eye: EYES.normal, mouth: MOUTHS.speak,   blush: false },
    }
  },
  {
    id: 'fox-orange',
    name: '🦊 小狐狸',
    author: 'built-in',
    desc: '橙色小狐狸',
    preview: null,
    frames: {
      idle:     { parts: BODIES.fox,     eye: EYES.normal, mouth: MOUTHS.neutral, blush: true  },
      happy:    { parts: BODIES.fox,     eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: true  },
      sad:      { parts: BODIES.fox,     eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false },
      love:     { parts: BODIES.fox,     eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: true  },
      sleeping: { parts: BODIES.fox,     eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false },
      eating:   { parts: BODIES.fox,     eye: EYES.normal, mouth: MOUTHS.eat,      blush: false },
      thinking: { parts: BODIES.fox,     eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.fox,     eye: EYES.normal, mouth: MOUTHS.speak,   blush: false },
    }
  },
  {
    id: 'bunny-pink',
    name: '🐰 小白兔',
    author: 'built-in',
    desc: '粉色小兔子',
    preview: null,
    frames: {
      idle:     { parts: BODIES.bunny,    eye: EYES.normal, mouth: MOUTHS.neutral, blush: true  },
      happy:    { parts: BODIES.bunny,    eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: true  },
      sad:      { parts: BODIES.bunny,    eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false },
      love:     { parts: BODIES.bunny,    eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: true  },
      sleeping: { parts: BODIES.bunny,    eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false },
      eating:   { parts: BODIES.bunny,    eye: EYES.normal, mouth: MOUTHS.eat,      blush: false },
      thinking: { parts: BODIES.bunny,    eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.bunny,    eye: EYES.normal, mouth: MOUTHS.speak,   blush: false },
    }
  },
  // ── Cute Monsters ──────────────────────────────────────────────────────────
  {
    id: 'slime-purple',
    name: '👾 小紫兽',
    author: 'built-in',
    desc: '紫色果冻史莱姆',
    preview: null,
    frames: {
      idle:     { parts: BODIES.slime,    eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      happy:    { parts: BODIES.slime,    eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: false },
      sad:      { parts: BODIES.slime,    eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false },
      love:     { parts: BODIES.slime,    eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: false },
      sleeping: { parts: BODIES.slime,    eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false },
      eating:   { parts: BODIES.slime,    eye: EYES.normal, mouth: MOUTHS.eat,      blush: false },
      thinking: { parts: BODIES.slime,    eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.slime,    eye: EYES.normal, mouth: MOUTHS.speak,   blush: false },
    }
  },
  {
    id: 'ghost-white',
    name: '👻 小幽灵',
    author: 'built-in',
    desc: '白飘飘的小幽灵',
    preview: null,
    frames: {
      idle:     { parts: BODIES.ghost,    eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      happy:    { parts: BODIES.ghost,    eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: false },
      sad:      { parts: BODIES.ghost,    eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false },
      love:     { parts: BODIES.ghost,    eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: false },
      sleeping: { parts: BODIES.ghost,    eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false },
      eating:   { parts: BODIES.ghost,    eye: EYES.normal, mouth: MOUTHS.eat,      blush: false },
      thinking: { parts: BODIES.ghost,    eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.ghost,    eye: EYES.normal, mouth: MOUTHS.speak,   blush: false },
    }
  },
  {
    id: 'robot-blue',
    name: '🤖 小机器人',
    author: 'built-in',
    desc: '蓝钢小机器人',
    preview: null,
    frames: {
      idle:     { parts: BODIES.robot,    eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      happy:    { parts: BODIES.robot,    eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: false },
      sad:      { parts: BODIES.robot,    eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false },
      love:     { parts: BODIES.robot,    eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: false },
      sleeping: { parts: BODIES.robot,    eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false },
      eating:   { parts: BODIES.robot,    eye: EYES.normal, mouth: MOUTHS.eat,      blush: false },
      thinking: { parts: BODIES.robot,    eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.robot,    eye: EYES.normal, mouth: MOUTHS.speak,   blush: false },
    }
  },
  {
    id: 'werewolf-silver',
    name: '🌙 小狼人',
    author: 'built-in',
    desc: '银灰月亮狼人',
    preview: null,
    frames: {
      idle:     { parts: BODIES.werewolf, eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      happy:    { parts: BODIES.werewolf, eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: false },
      sad:      { parts: BODIES.werewolf, eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false },
      love:     { parts: BODIES.werewolf, eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: false },
      sleeping: { parts: BODIES.werewolf, eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false },
      eating:   { parts: BODIES.werewolf, eye: EYES.normal, mouth: MOUTHS.eat,      blush: false },
      thinking: { parts: BODIES.werewolf, eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.werewolf, eye: EYES.normal, mouth: MOUTHS.speak,   blush: false },
    }
  },
  {
    id: 'octopus-pink',
    name: '🐙 小章鱼',
    author: 'built-in',
    desc: '粉色八爪小章鱼',
    preview: null,
    frames: {
      idle:     { parts: BODIES.octopus,  eye: EYES.normal, mouth: MOUTHS.neutral, blush: true  },
      happy:    { parts: BODIES.octopus,  eye: EYES.happy,  mouth: MOUTHS.bigSmile, blush: true  },
      sad:      { parts: BODIES.octopus,  eye: EYES.sad,    mouth: MOUTHS.frown,    blush: false },
      love:     { parts: BODIES.octopus,  eye: EYES.heart,  mouth: MOUTHS.bigSmile, blush: true  },
      sleeping: { parts: BODIES.octopus,  eye: EYES.sleep,  mouth: MOUTHS.sleep,    blush: false },
      eating:   { parts: BODIES.octopus,  eye: EYES.normal, mouth: MOUTHS.eat,      blush: false },
      thinking: { parts: BODIES.octopus,  eye: EYES.normal, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.octopus,  eye: EYES.normal, mouth: MOUTHS.speak,   blush: false },
    }
  },
  {
    id: 'alien-green',
    name: '👽 小外星人',
    author: 'built-in',
    desc: '大眼睛绿外星人',
    preview: null,
    frames: {
      idle:     { parts: BODIES.alien,     eye: EYES.bigAlien, mouth: MOUTHS.neutral, blush: false },
      happy:    { parts: BODIES.alien,     eye: EYES.bigAlien, mouth: MOUTHS.bigSmile, blush: false },
      sad:      { parts: BODIES.alien,     eye: EYES.bigAlien, mouth: MOUTHS.frown,    blush: false },
      love:     { parts: BODIES.alien,     eye: EYES.heart,   mouth: MOUTHS.bigSmile, blush: false },
      sleeping: { parts: BODIES.alien,     eye: EYES.sleep,   mouth: MOUTHS.sleep,    blush: false },
      eating:   { parts: BODIES.alien,     eye: EYES.bigAlien, mouth: MOUTHS.eat,     blush: false },
      thinking: { parts: BODIES.alien,     eye: EYES.bigAlien, mouth: MOUTHS.neutral, blush: false },
      speaking: { parts: BODIES.alien,     eye: EYES.bigAlien, mouth: MOUTHS.speak,   blush: false },
    }
  },
];

// ── Body part definitions ─────────────────────────────────────────────────────
const BODIES = {
  // Original animals
  cat: [
    { x: 6,  y: 10, w: 20, h: 18, color: '#4A90D9' },
    { x: 4,  y: 13, w: 24, h: 12, color: '#4A90D9' },
    { x: 8,  y: 6,  w: 16, h: 22, color: '#4A90D9' },
    { x: 6,  y: 22, w: 20, h: 4,  color: '#3A7BC8' },
    { x: 4,  y: 14, w: 2,  h: 8,  color: '#3A7BC8' },
    { x: 26, y: 14, w: 2,  h: 8,  color: '#3A7BC8' },
    { x: 6,  y: 6,  w: 20, h: 2,  color: '#2C3E50' },
    { x: 6,  y: 28, w: 20, h: 2,  color: '#2C3E50' },
    { x: 4,  y: 8,  w: 2,  h: 18, color: '#2C3E50' },
    { x: 26, y: 8,  w: 2,  h: 18, color: '#2C3E50' },
    { x: 8,  y: 8,  w: 4,  h: 6,  color: '#87CEEB' },
    { x: 6,  y: 10, w: 2,  h: 4,  color: '#87CEEB' },
    { x: 8,  y: 28, w: 6,  h: 3,  color: '#2C3E50' },
    { x: 18, y: 28, w: 6,  h: 3,  color: '#2C3E50' },
    { x: 6,  y: 4,  w: 4,  h: 5,  color: '#2ECC71' },
    { x: 22, y: 4,  w: 4,  h: 5,  color: '#2ECC71' },
    { x: 7,  y: 5,  w: 2,  h: 3,  color: '#FFB6C1' },
    { x: 23, y: 5,  w: 2,  h: 3,  color: '#FFB6C1' },
    { x: 2,  y: 16, w: 4,  h: 3,  color: '#2ECC71' },
    { x: 1,  y: 18, w: 3,  h: 2,  color: '#2ECC71' },
  ],
  dragon: [
    { x: 5,  y: 11, w: 22, h: 17, color: '#27AE60' },
    { x: 3,  y: 14, w: 26, h: 11, color: '#27AE60' },
    { x: 7,  y: 7,  w: 18, h: 21, color: '#27AE60' },
    { x: 5,  y: 22, w: 22, h: 4,  color: '#1E8449' },
    { x: 3,  y: 16, w: 2,  h: 7,  color: '#1E8449' },
    { x: 27, y: 16, w: 2,  h: 7,  color: '#1E8449' },
    { x: 5,  y: 7,  w: 22, h: 2,  color: '#145A32' },
    { x: 5,  y: 28, w: 22, h: 2,  color: '#145A32' },
    { x: 3,  y: 9,  w: 2,  h: 17, color: '#145A32' },
    { x: 27, y: 9,  w: 2,  h: 17, color: '#145A32' },
    { x: 7,  y: 9,  w: 4,  h: 5,  color: '#58D68D' },
    { x: 6,  y: 28, w: 7,  h: 3,  color: '#145A32' },
    { x: 19, y: 28, w: 7,  h: 3,  color: '#145A32' },
    { x: 7,  y: 3,  w: 3,  h: 5,  color: '#F39C12' },
    { x: 22, y: 3,  w: 3,  h: 5,  color: '#F39C12' },
    { x: 1,  y: 18, w: 4,  h: 3,  color: '#27AE60' },
    { x: 0,  y: 20, w: 3,  h: 3,  color: '#1E8449' },
  ],
  fox: [
    { x: 6,  y: 11, w: 20, h: 17, color: '#E67E22' },
    { x: 4,  y: 14, w: 24, h: 11, color: '#E67E22' },
    { x: 8,  y: 7,  w: 16, h: 21, color: '#E67E22' },
    { x: 10, y: 18, w: 12, h: 9,  color: '#FDFEFE' },
    { x: 6,  y: 22, w: 20, h: 4,  color: '#CA6F1E' },
    { x: 6,  y: 7,  w: 20, h: 2,  color: '#784212' },
    { x: 6,  y: 28, w: 20, h: 2,  color: '#784212' },
    { x: 4,  y: 9,  w: 2,  h: 16, color: '#784212' },
    { x: 26, y: 9,  w: 2,  h: 16, color: '#784212' },
    { x: 8,  y: 9,  w: 4,  h: 5,  color: '#F0B27A' },
    { x: 7,  y: 28, w: 6,  h: 3,  color: '#784212' },
    { x: 19, y: 28, w: 6,  h: 3,  color: '#784212' },
    { x: 5,  y: 3,  w: 5,  h: 6,  color: '#E67E22' },
    { x: 22, y: 3,  w: 5,  h: 6,  color: '#E67E22' },
    { x: 6,  y: 4,  w: 3,  h: 4,  color: '#FDFEFE' },
    { x: 23, y: 4,  w: 3,  h: 4,  color: '#FDFEFE' },
    { x: 0,  y: 14, w: 6,  h: 8,  color: '#E67E22' },
    { x: -1, y: 16, w: 4,  h: 5,  color: '#FDFEFE' },
  ],
  bunny: [
    { x: 7,  y: 12, w: 18, h: 16, color: '#FADBD8' },
    { x: 5,  y: 15, w: 22, h: 10, color: '#FADBD8' },
    { x: 9,  y: 8,  w: 14, h: 20, color: '#FADBD8' },
    { x: 7,  y: 22, w: 18, h: 4,  color: '#E6B0AA' },
    { x: 5,  y: 17, w: 2,  h: 6,  color: '#E6B0AA' },
    { x: 25, y: 17, w: 2,  h: 6,  color: '#E6B0AA' },
    { x: 7,  y: 8,  w: 18, h: 2,  color: '#A93226' },
    { x: 7,  y: 28, w: 18, h: 2,  color: '#A93226' },
    { x: 5,  y: 10, w: 2,  h: 16, color: '#A93226' },
    { x: 25, y: 10, w: 2,  h: 16, color: '#A93226' },
    { x: 9,  y: 10, w: 4,  h: 5,  color: '#FFFFFF' },
    { x: 8,  y: 28, w: 6,  h: 3,  color: '#A93226' },
    { x: 18, y: 28, w: 6,  h: 3,  color: '#A93226' },
    { x: 9,  y: -2, w: 4,  h: 12, color: '#FADBD8' },
    { x: 19, y: -2, w: 4,  h: 12, color: '#FADBD8' },
    { x: 10, y: -1, w: 2,  h: 10, color: '#F1948A' },
    { x: 20, y: -1, w: 2,  h: 10, color: '#F1948A' },
    { x: 9,  y: -2, w: 4,  h: 2,  color: '#A93226' },
    { x: 19, y: -2, w: 4,  h: 2,  color: '#A93226' },
    { x: 1,  y: 22, w: 4,  h: 4,  color: '#FFFFFF' },
    { x: 0,  y: 23, w: 2,  h: 2,  color: '#A93226' },
  ],

  // ── Monster Bodies ───────────────────────────────────────────────────────
  slime: [
    // Squishy blob body
    { x: 5,  y: 14, w: 22, h: 14, color: '#8E44AD' },
    { x: 3,  y: 17, w: 26, h: 10, color: '#8E44AD' },
    { x: 7,  y: 10, w: 18, h: 18, color: '#9B59B6' },
    // Jelly highlight (translucent feel)
    { x: 8,  y: 12, w: 5,  h: 5,  color: '#BB8FCE' },
    { x: 6,  y: 14, w: 2,  h: 3,  color: '#D7BDE2' },
    // Outline
    { x: 5,  y: 10, w: 22, h: 2,  color: '#5B2C6F' },
    { x: 5,  y: 28, w: 22, h: 2,  color: '#5B2C6F' },
    { x: 3,  y: 12, w: 2,  h: 16, color: '#5B2C6F' },
    { x: 27, y: 12, w: 2,  h: 16, color: '#5B2C6F' },
    // Bottom wobble
    { x: 7,  y: 27, w: 4,  h: 2,  color: '#5B2C6F' },
    { x: 13, y: 27, w: 6,  h: 2,  color: '#5B2C6F' },
    { x: 21, y: 27, w: 4,  h: 2,  color: '#5B2C6F' },
    // Feet (blob feet)
    { x: 7,  y: 28, w: 6,  h: 3,  color: '#7D3C98' },
    { x: 19, y: 28, w: 6,  h: 3,  color: '#7D3C98' },
  ],
  ghost: [
    // Ghostly body - rounded top, wavy bottom
    { x: 7,  y: 6,  w: 18, h: 22, color: '#FDFEFE' },
    { x: 5,  y: 8,  w: 22, h: 18, color: '#FDFEFE' },
    { x: 8,  y: 4,  w: 16, h: 24, color: '#FDFEFE' },
    // Wavy bottom (3 bumps)
    { x: 7,  y: 26, w: 4,  h: 4,  color: '#FDFEFE' },
    { x: 12, y: 26, w: 8,  h: 4,  color: '#FDFEFE' },
    { x: 21, y: 26, w: 4,  h: 4,  color: '#FDFEFE' },
    // Outline (slightly purple tint)
    { x: 8,  y: 4,  w: 16, h: 2,  color: '#D5D8DC' },
    { x: 5,  y: 8,  w: 2,  h: 18, color: '#D5D8DC' },
    { x: 25, y: 8,  w: 2,  h: 18, color: '#D5D8DC' },
    // Inner shadow
    { x: 10, y: 10, w: 3,  h: 4,  color: '#E8E8E8' },
    // Outline wavy bottom
    { x: 7,  y: 28, w: 4,  h: 2,  color: '#D5D8DC' },
    { x: 12, y: 28, w: 8,  h: 2,  color: '#D5D8DC' },
    { x: 21, y: 28, w: 4,  h: 2,  color: '#D5D8DC' },
    { x: 6,  y: 26, w: 2,  h: 2,  color: '#D5D8DC' },
    { x: 11, y: 26, w: 2,  h: 2,  color: '#D5D8DC' },
    { x: 20, y: 26, w: 2,  h: 2,  color: '#D5D8DC' },
  ],
  robot: [
    // Boxy body
    { x: 5,  y: 9,  w: 22, h: 19, color: '#5D6D7E' },
    { x: 3,  y: 12, w: 26, h: 14, color: '#5D6D7E' },
    { x: 7,  y: 7,  w: 18, h: 21, color: '#85929E' },
    // Chest panel
    { x: 10, y: 16, w: 12, h: 8,  color: '#2C3E50' },
    { x: 12, y: 18, w: 3,  h: 2,  color: '#E74C3C' }, // red light
    { x: 17, y: 18, w: 3,  h: 2,  color: '#2ECC71' }, // green light
    // Outline
    { x: 5,  y: 7,  w: 22, h: 2,  color: '#2C3E50' },
    { x: 5,  y: 28, w: 22, h: 2,  color: '#2C3E50' },
    { x: 3,  y: 9,  w: 2,  h: 19, color: '#2C3E50' },
    { x: 27, y: 9,  w: 2,  h: 19, color: '#2C3E50' },
    // Antenna
    { x: 14, y: 2,  w: 2,  h: 5,  color: '#5D6D7E' },
    { x: 13, y: 1,  w: 4,  h: 2,  color: '#E74C3C' },
    // Feet
    { x: 6,  y: 28, w: 7,  h: 3,  color: '#2C3E50' },
    { x: 19, y: 28, w: 7,  h: 3,  color: '#2C3E50' },
    // Arms
    { x: 1,  y: 13, w: 4,  h: 3,  color: '#5D6D7E' },
    { x: 27, y: 13, w: 4,  h: 3,  color: '#5D6D7E' },
    { x: 0,  y: 13, w: 2,  h: 4,  color: '#2C3E50' },
    { x: 30, y: 13, w: 2,  h: 4,  color: '#2C3E50' },
  ],
  werewolf: [
    // Furry body
    { x: 5,  y: 11, w: 22, h: 17, color: '#7F8C8D' },
    { x: 3,  y: 14, w: 26, h: 11, color: '#7F8C8D' },
    { x: 7,  y: 7,  w: 18, h: 21, color: '#95A5A6' },
    // Darker fur patches
    { x: 5,  y: 16, w: 8,  h: 8,  color: '#566573' },
    { x: 19, y: 18, w: 6,  h: 6,  color: '#566573' },
    // Outline
    { x: 5,  y: 7,  w: 22, h: 2,  color: '#2C3E50' },
    { x: 5,  y: 28, w: 22, h: 2,  color: '#2C3E50' },
    { x: 3,  y: 9,  w: 2,  h: 17, color: '#2C3E50' },
    { x: 27, y: 9,  w: 2,  h: 17, color: '#2C3E50' },
    // Highlight
    { x: 8,  y: 9,  w: 4,  h: 4,  color: '#ABB2B9' },
    // Wolf ears (pointy)
    { x: 5,  y: 3,  w: 5,  h: 6,  color: '#7F8C8D' },
    { x: 22, y: 3,  w: 5,  h: 6,  color: '#7F8C8D' },
    { x: 6,  y: 4,  w: 3,  h: 4,  color: '#95A5A6' },
    { x: 23, y: 4,  w: 3,  h: 4,  color: '#95A5A6' },
    // Moon symbol on chest
    { x: 13, y: 14, w: 6,  h: 6,  color: '#F7DC6F' },
    { x: 14, y: 13, w: 5,  h: 5,  color: '#F7DC6F' },
    { x: 15, y: 14, w: 4,  h: 4,  color: '#7F8C8D' },
    // Tail
    { x: 0,  y: 16, w: 5,  h: 4,  color: '#7F8C8D' },
    { x: -1, y: 18, w: 3,  h: 3,  color: '#95A5A6' },
    // Feet
    { x: 7,  y: 28, w: 6,  h: 3,  color: '#2C3E50' },
    { x: 19, y: 28, w: 6,  h: 3,  color: '#2C3E50' },
  ],
  octopus: [
    // Round head
    { x: 6,  y: 8,  w: 20, h: 16, color: '#F1948A' },
    { x: 4,  y: 11, w: 24, h: 12, color: '#F1948A' },
    { x: 8,  y: 6,  w: 16, h: 18, color: '#F5B7B1' },
    // Outline
    { x: 6,  y: 6,  w: 20, h: 2,  color: '#922B21' },
    { x: 4,  y: 8,  w: 2,  h: 16, color: '#922B21' },
    { x: 26, y: 8,  w: 2,  h: 16, color: '#922B21' },
    // Highlight
    { x: 8,  y: 8,  w: 5,  h: 5,  color: '#FFFFFF' },
    // Tentacles (8 curling ones)
    { x: 4,  y: 24, w: 4,  h: 4,  color: '#E74C3C' },
    { x: 1,  y: 26, w: 5,  h: 3,  color: '#E74C3C' },
    { x: 0,  y: 28, w: 3,  h: 2,  color: '#C0392B' },
    { x: 9,  y: 24, w: 4,  h: 4,  color: '#E74C3C' },
    { x: 8,  y: 27, w: 3,  h: 3,  color: '#E74C3C' },
    { x: 19, y: 24, w: 4,  h: 4,  color: '#E74C3C' },
    { x: 20, y: 27, w: 3,  h: 3,  color: '#E74C3C' },
    { x: 24, y: 24, w: 4,  h: 4,  color: '#E74C3C' },
    { x: 26, y: 26, w: 5,  h: 3,  color: '#E74C3C' },
    { x: 30, y: 28, w: 3,  h: 2,  color: '#C0392B' },
    // Tentacle outline
    { x: 4,  y: 27, w: 4,  h: 1,  color: '#922B21' },
    { x: 9,  y: 27, w: 4,  h: 1,  color: '#922B21' },
    { x: 19, y: 27, w: 4,  h: 1,  color: '#922B21' },
    { x: 24, y: 27, w: 4,  h: 1,  color: '#922B21' },
  ],
  alien: [
    // Alien head (big round)
    { x: 4,  y: 10, w: 24, h: 18, color: '#2ECC71' },
    { x: 2,  y: 14, w: 28, h: 12, color: '#27AE60' },
    { x: 6,  y: 7,  w: 20, h: 21, color: '#58D68D' },
    // Big alien eyes
    { x: 6,  y: 12, w: 9,  h: 7,  color: '#1A5276' }, // left eye socket
    { x: 17, y: 12, w: 9,  h: 7,  color: '#1A5276' }, // right eye socket
    { x: 7,  y: 13, w: 7,  h: 5,  color: '#2C3E50' },   // left pupil
    { x: 18, y: 13, w: 7,  h: 5,  color: '#2C3E50' },   // right pupil
    { x: 8,  y: 14, w: 2,  h: 2,  color: '#FFFFFF' },   // left shine
    { x: 19, y: 14, w: 2,  h: 2,  color: '#FFFFFF' },   // right shine
    // Outline
    { x: 4,  y: 7,  w: 24, h: 2,  color: '#145A32' },
    { x: 4,  y: 28, w: 24, h: 2,  color: '#145A32' },
    { x: 2,  y: 9,  w: 2,  h: 19, color: '#145A32' },
    { x: 28, y: 9,  w: 2,  h: 19, color: '#145A32' },
    // Antenna
    { x: 13, y: 3,  w: 2,  h: 5,  color: '#27AE60' },
    { x: 17, y: 3,  w: 2,  h: 5,  color: '#27AE60' },
    { x: 12, y: 1,  w: 3,  h: 3,  color: '#F39C12' },
    { x: 17, y: 1,  w: 3,  h: 3,  color: '#F39C12' },
    { x: 13, y: 2,  w: 1,  h: 1,  color: '#F1C40F' },
    { x: 18, y: 2,  w: 1,  h: 1,  color: '#F1C40F' },
    // Small body
    { x: 10, y: 26, w: 12, h: 5,  color: '#27AE60' },
    { x: 10, y: 28, w: 12, h: 2,  color: '#145A32' },
    // Highlight on head
    { x: 6,  y: 9,  w: 4,  h: 3,  color: '#82E0AA' },
  ],
};

// ── Eye definitions ───────────────────────────────────────────────────────────
const EYES = {
  normal: [
    { x: 10, y: 13, w: 5, h: 5, color: '#FFFFFF' },
    { x: 18, y: 13, w: 5, h: 5, color: '#FFFFFF' },
    { x: 12, y: 15, w: 2, h: 2, color: '#2C3E50' },
    { x: 20, y: 15, w: 2, h: 2, color: '#2C3E50' },
    { x: 11, y: 14, w: 1, h: 1, color: '#87CEEB' },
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
    { x: 13, y: 18, w: 1, h: 3, color: '#5DADE2' },
    { x: 13, y: 21, w: 1, h: 2, color: '#5DADE2' },
    { x: 9,  y: 12, w: 4, h: 1, color: '#2C3E50' },
    { x: 20, y: 12, w: 4, h: 1, color: '#2C3E50' },
  ],
  heart: [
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
  // Big alien eyes (override normal for alien)
  bigAlien: [
    { x: 6,  y: 12, w: 9, h: 7, color: '#1A5276' },
    { x: 17, y: 12, w: 9, h: 7, color: '#1A5276' },
    { x: 7,  y: 13, w: 7, h: 5, color: '#2C3E50' },
    { x: 18, y: 13, w: 7, h: 5, color: '#2C3E50' },
    { x: 8,  y: 14, w: 2, h: 2, color: '#FFFFFF' },
    { x: 19, y: 14, w: 2, h: 2, color: '#FFFFFF' },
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
    { x: 14, y: 20, w: 4, h: 1, color: '#2C3E50' },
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
