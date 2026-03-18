// Sound system with iOS Safari compatibility
// 
// iOS Safari issues addressed:
// 1. Audio requires user interaction before playback
// 2. AudioContext must be created/resumed on user gesture
// 3. Audio elements need to be "unlocked" with silent play
// 4. cloneNode() doesn't work reliably on iOS - use audio pool instead
// 5. Sounds should play even when device is in silent mode (use Web Audio API)

import { HAN_SOUND_BASE64, GONG_SOUND_BASE64 } from './soundData';

let audioContext = null;
let hanBuffer = null;
let gongBuffer = null;
let isUnlocked = false;

// Detect iOS
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

// Get or create AudioContext (iOS requires webkit prefix on older versions)
const getContext = () => {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioContext = new AudioContextClass();
  }
  return audioContext;
};

// Convert Base64 data URL to ArrayBuffer
const base64ToArrayBuffer = (base64DataUrl) => {
  const base64 = base64DataUrl.split(',')[1];
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
};

// Load audio buffer from Base64 data
const loadAudioBuffer = async (base64DataUrl) => {
  const ctx = getContext();
  const arrayBuffer = base64ToArrayBuffer(base64DataUrl);
  return await ctx.decodeAudioData(arrayBuffer);
};

// Preload sounds into Web Audio buffers
const preloadSounds = async () => {
  try {
    const ctx = getContext();
    
    // Load both sounds in parallel
    const [han, gong] = await Promise.all([
      loadAudioBuffer(HAN_SOUND_BASE64),
      loadAudioBuffer(GONG_SOUND_BASE64)
    ]);
    
    hanBuffer = han;
    gongBuffer = gong;
    
    console.log('[Zazen] Audio buffers loaded successfully');
  } catch (err) {
    console.warn('[Zazen] Failed to preload audio buffers:', err);
  }
};

// Play a buffer through Web Audio API
const playBuffer = (buffer) => {
  if (!buffer) return false;
  
  try {
    const ctx = getContext();
    
    // Ensure context is running
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const source = ctx.createBufferSource();
    const gainNode = ctx.createGain();
    
    source.buffer = buffer;
    source.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Full volume
    gainNode.gain.value = 1.0;
    
    source.start(0);
    return true;
  } catch (err) {
    console.warn('[Zazen] Buffer playback failed:', err);
    return false;
  }
};

// Fallback Web Audio synthesis (for when buffers fail to load)
const playToneFallback = (frequency, duration, type = 'sine') => {
  try {
    const ctx = getContext();
    if (ctx.state === 'suspended') ctx.resume();
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = frequency;
    osc.type = type;
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.4, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
    osc.start(now);
    osc.stop(now + duration);
  } catch (err) {
    console.warn('[Zazen] Tone fallback failed:', err);
  }
};

const playHanFallback = () => {
  try {
    const ctx = getContext();
    if (ctx.state === 'suspended') ctx.resume();
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 1200;
    osc.type = 'square';
    filter.type = 'highpass';
    filter.frequency.value = 800;
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
    osc.start(now);
    osc.stop(now + 0.1);
  } catch (err) {
    console.warn('[Zazen] Han fallback failed:', err);
  }
};

const playGongFallback = () => {
  playToneFallback(180, 3, 'sine');
  setTimeout(() => playToneFallback(360, 2.5, 'sine'), 30);
  setTimeout(() => playToneFallback(540, 2, 'sine'), 60);
  setTimeout(() => playToneFallback(270, 2.8, 'triangle'), 20);
};

// Unlock audio on iOS - must be called from user gesture
const unlockAudio = async () => {
  if (isUnlocked) return true;
  
  try {
    const ctx = getContext();
    
    // Resume context if suspended
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    
    // Play a silent buffer to unlock audio on iOS
    const silentBuffer = ctx.createBuffer(1, 1, 22050);
    const source = ctx.createBufferSource();
    source.buffer = silentBuffer;
    source.connect(ctx.destination);
    source.start(0);
    
    // Also try to load buffers if not loaded yet
    if (!hanBuffer || !gongBuffer) {
      await preloadSounds();
    }
    
    isUnlocked = true;
    console.log('[Zazen] Audio unlocked successfully');
    return true;
  } catch (err) {
    console.warn('[Zazen] Audio unlock failed:', err);
    return false;
  }
};

export const createSoundSystem = () => {
  // Start preloading immediately (will complete when context is available)
  preloadSounds().catch(() => {});
  
  return {
    // Resume/unlock - call this on user interaction (button press)
    resume: async () => {
      return unlockAudio();
    },
    
    // Check if audio is ready
    isReady: () => isUnlocked && hanBuffer && gongBuffer,
    
    playHan: () => {
      if (!playBuffer(hanBuffer)) {
        playHanFallback();
      }
    },
    
    playGong: () => {
      if (!playBuffer(gongBuffer)) {
        playGongFallback();
      }
    },
  };
};
