// Sound system with iOS Safari compatibility
// Uses audio pool for reliable overlapping playback
// Includes silent audio loop to prevent sleep during sessions

import { HAN_SOUND_BASE64, GONG_SOUND_BASE64 } from './soundData';

const POOL_SIZE = 3; // Multiple instances per sound type
let hanPool = [];
let gongPool = [];
let isUnlocked = false;
let keepAwakeAudio = null;
let keepAwakeInterval = null;

// Minimal silent audio (100ms of silence as WAV)
const SILENT_AUDIO = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';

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
  
  // Create keep-awake audio element
  keepAwakeAudio = new Audio(SILENT_AUDIO);
  keepAwakeAudio.loop = false;
  keepAwakeAudio.volume = 0.01; // Nearly silent
};

initAudio();

// Unlock all audio elements on iOS - must be called from user gesture
const unlockAudio = async () => {
  if (isUnlocked) return true;
  
  try {
    const allAudio = [...hanPool, ...gongPool, keepAwakeAudio];
    const unlockPromises = allAudio.map(audio => {
      audio.muted = true;
      audio.volume = 0;
      const p = audio.play();
      if (p) {
        return p.then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = false;
          audio.volume = audio === keepAwakeAudio ? 0.01 : 1;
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

// Start silent audio loop to prevent iOS from sleeping
const startKeepAwake = () => {
  if (keepAwakeInterval) return;
  
  console.log('[Zazen] Starting keep-awake audio');
  
  // Play silent audio every 5 seconds to keep audio session active
  const playKeepAwake = () => {
    if (keepAwakeAudio) {
      keepAwakeAudio.currentTime = 0;
      keepAwakeAudio.play().catch(() => {});
    }
  };
  
  playKeepAwake();
  keepAwakeInterval = setInterval(playKeepAwake, 5000);
};

// Stop silent audio loop
const stopKeepAwake = () => {
  if (keepAwakeInterval) {
    clearInterval(keepAwakeInterval);
    keepAwakeInterval = null;
    console.log('[Zazen] Stopped keep-awake audio');
  }
  if (keepAwakeAudio) {
    keepAwakeAudio.pause();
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
    
    // Start/stop keep-awake for session
    startSession: () => startKeepAwake(),
    stopSession: () => stopKeepAwake(),
    
    playHan: () => playFromPool(hanPool, hanIndexRef),
    
    playGong: () => playFromPool(gongPool, gongIndexRef),
  };
};
