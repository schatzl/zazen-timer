// Sound system with iOS Safari compatibility
// Uses audio pool for reliable overlapping playback

import { HAN_SOUND_BASE64, GONG_SOUND_BASE64 } from './soundData';

const POOL_SIZE = 3; // Multiple instances per sound type
let hanPool = [];
let gongPool = [];
let hanIndex = 0;
let gongIndex = 0;
let isUnlocked = false;

// Create audio pool
const createPool = (base64, size) => {
  const pool = [];
  for (let i = 0; i < size; i++) {
    const audio = new Audio(base64);
    audio.preload = 'auto';
    audio.load();
    pool.push(audio);
  }
  return pool;
};

// Initialize pools immediately
const initAudio = () => {
  hanPool = createPool(HAN_SOUND_BASE64, POOL_SIZE);
  gongPool = createPool(GONG_SOUND_BASE64, POOL_SIZE);
};

initAudio();

// Unlock all audio elements on iOS - must be called from user gesture
const unlockAudio = async () => {
  if (isUnlocked) return true;
  
  try {
    const allAudio = [...hanPool, ...gongPool];
    const unlockPromises = allAudio.map(audio => {
      audio.muted = true;
      audio.volume = 0;
      const p = audio.play();
      if (p) {
        return p.then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = false;
          audio.volume = 1;
        }).catch(() => {});
      }
      return Promise.resolve();
    });
    
    await Promise.all(unlockPromises);
    isUnlocked = true;
    console.log('[Zazen] Audio pool unlocked');
    return true;
  } catch (err) {
    console.warn('[Zazen] Audio unlock failed:', err);
    return false;
  }
};

// Play from pool - round-robin to avoid conflicts
const playFromPool = (pool, indexRef) => {
  if (!pool || pool.length === 0) return;
  
  // Find next available audio element
  const startIndex = indexRef.value;
  let audio = null;
  
  for (let i = 0; i < pool.length; i++) {
    const idx = (startIndex + i) % pool.length;
    const candidate = pool[idx];
    if (candidate.paused || candidate.ended) {
      audio = candidate;
      indexRef.value = (idx + 1) % pool.length;
      break;
    }
  }
  
  // If all busy, use the oldest one (will restart it)
  if (!audio) {
    audio = pool[startIndex];
    indexRef.value = (startIndex + 1) % pool.length;
  }
  
  try {
    audio.currentTime = 0;
    audio.play().catch(err => {
      console.warn('[Zazen] Playback failed:', err);
    });
  } catch (err) {
    console.warn('[Zazen] Sound error:', err);
  }
};

// Mutable index refs
const hanIndexRef = { value: 0 };
const gongIndexRef = { value: 0 };

export const createSoundSystem = () => {
  return {
    // Call this on user interaction (e.g., "Begin" button)
    resume: () => unlockAudio(),
    
    isReady: () => isUnlocked,
    
    playHan: () => playFromPool(hanPool, hanIndexRef),
    
    playGong: () => playFromPool(gongPool, gongIndexRef),
  };
};
