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
  
  console.log('[Zazen] Audio pools initialized, han:', hanPool.length, 'gong:', gongPool.length);
};

initAudio();

// Unlock all audio elements on iOS - must be called from user gesture
const unlockAudio = () => {
  if (isUnlocked) {
    console.log('[Zazen] Audio already unlocked');
    return;
  }
  
  console.log('[Zazen] Unlocking audio...');
  
  const allAudio = [...hanPool, ...gongPool, keepAwakeAudio];
  let unlockCount = 0;
  
  allAudio.forEach(audio => {
    audio.muted = true;
    audio.volume = 0;
    const p = audio.play();
    if (p) {
      p.then(() => {
        audio.pause();
        audio.currentTime = 0;
        audio.muted = false;
        audio.volume = audio === keepAwakeAudio ? 0.01 : 1;
        unlockCount++;
        if (unlockCount === allAudio.length) {
          isUnlocked = true;
          console.log('[Zazen] Audio pool unlocked successfully');
        }
      }).catch(e => {
        console.warn('[Zazen] Single unlock failed:', e.message);
        unlockCount++;
      });
    }
  });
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
const playFromPool = (pool, indexRef, name) => {
  if (!pool || pool.length === 0) {
    console.warn('[Zazen] Pool empty for', name);
    return;
  }
  
  if (!isUnlocked) {
    console.warn('[Zazen] Audio not unlocked yet, attempting play anyway');
  }
  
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
  
  console.log('[Zazen] Playing', name, 'readyState:', audio.readyState, 'duration:', audio.duration);
  
  try {
    audio.currentTime = 0;
    const playPromise = audio.play();
    if (playPromise) {
      playPromise
        .then(() => console.log('[Zazen]', name, 'playing'))
        .catch(err => console.warn('[Zazen]', name, 'playback failed:', err.message));
    }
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
    
    playHan: () => playFromPool(hanPool, hanIndexRef, 'han'),
    
    playGong: () => playFromPool(gongPool, gongIndexRef, 'gong'),
  };
};
