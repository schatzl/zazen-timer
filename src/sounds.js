// Sound system with iOS Safari compatibility
// Uses HTML Audio elements with proper iOS unlocking

import { HAN_SOUND_BASE64, GONG_SOUND_BASE64 } from './soundData';

let hanAudio = null;
let gongAudio = null;
let isUnlocked = false;

// Create and preload audio elements
const initAudio = () => {
  hanAudio = new Audio(HAN_SOUND_BASE64);
  hanAudio.preload = 'auto';
  hanAudio.load();
  
  gongAudio = new Audio(GONG_SOUND_BASE64);
  gongAudio.preload = 'auto';
  gongAudio.load();
};

// Initialize immediately
initAudio();

// Unlock audio on iOS - must be called from user gesture (button click)
const unlockAudio = async () => {
  if (isUnlocked) return true;
  
  try {
    // Play and immediately pause to unlock on iOS
    const unlockPromises = [];
    
    if (hanAudio) {
      hanAudio.muted = true;
      const p = hanAudio.play();
      if (p) unlockPromises.push(p.then(() => {
        hanAudio.pause();
        hanAudio.currentTime = 0;
        hanAudio.muted = false;
      }).catch(() => {}));
    }
    
    if (gongAudio) {
      gongAudio.muted = true;
      const p = gongAudio.play();
      if (p) unlockPromises.push(p.then(() => {
        gongAudio.pause();
        gongAudio.currentTime = 0;
        gongAudio.muted = false;
      }).catch(() => {}));
    }
    
    await Promise.all(unlockPromises);
    isUnlocked = true;
    console.log('[Zazen] Audio unlocked');
    return true;
  } catch (err) {
    console.warn('[Zazen] Audio unlock failed:', err);
    return false;
  }
};

// Play sound by creating a clone (allows overlapping)
const playSound = (audio) => {
  if (!audio) return;
  
  try {
    // Reset and play original if not currently playing
    if (audio.paused || audio.ended) {
      audio.currentTime = 0;
      audio.play().catch(err => {
        console.warn('[Zazen] Playback failed:', err);
      });
    } else {
      // Clone for overlapping playback
      const clone = audio.cloneNode();
      clone.play().catch(() => {});
    }
  } catch (err) {
    console.warn('[Zazen] Sound error:', err);
  }
};

export const createSoundSystem = () => {
  return {
    // Call this on user interaction (e.g., "Begin" button)
    resume: () => unlockAudio(),
    
    isReady: () => isUnlocked,
    
    playHan: () => playSound(hanAudio),
    
    playGong: () => playSound(gongAudio),
  };
};
