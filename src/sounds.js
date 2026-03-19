// Simplified sound system using direct file playback
// Sounds are served as static files and cached by Service Worker
// Web Audio API provides reliable playback across all platforms

const SOUND_BASE_PATH = import.meta.env.BASE_URL || '/';
const HAN_URL = `${SOUND_BASE_PATH}han.wav`;
const GONG_URL = `${SOUND_BASE_PATH}gong.wav`;

let audioContext = null;
let hanBuffer = null;
let gongBuffer = null;
let isReady = false;
let initPromise = null;

// Silent oscillator for keep-awake (prevents iOS from suspending audio)
let keepAwakeOscillator = null;
let keepAwakeGain = null;

// Get or create AudioContext
const getAudioContext = () => {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioContext = new AudioContextClass();
    console.log('[Zazen] AudioContext created, state:', audioContext.state);
  }
  return audioContext;
};

// Load a sound file into an AudioBuffer
const loadSound = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to load ${url}: ${response.status}`);
  }
  const arrayBuffer = await response.arrayBuffer();
  const ctx = getAudioContext();
  return await ctx.decodeAudioData(arrayBuffer);
};

// Initialize: load both sounds into memory
const initSounds = async () => {
  if (initPromise) return initPromise;
  
  initPromise = (async () => {
    try {
      console.log('[Zazen] Loading sounds...');
      const [han, gong] = await Promise.all([
        loadSound(HAN_URL),
        loadSound(GONG_URL)
      ]);
      hanBuffer = han;
      gongBuffer = gong;
      isReady = true;
      console.log('[Zazen] Sounds loaded successfully');
    } catch (err) {
      console.error('[Zazen] Failed to load sounds:', err);
      throw err;
    }
  })();
  
  return initPromise;
};

// Resume AudioContext (must be called from user gesture on iOS)
const resumeAudio = async () => {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    console.log('[Zazen] Resuming AudioContext...');
    await ctx.resume();
    console.log('[Zazen] AudioContext resumed, state:', ctx.state);
  }
  
  // Ensure sounds are loaded
  if (!isReady) {
    await initSounds();
  }
};

// Play a sound buffer
const playBuffer = (buffer, name) => {
  if (!buffer) {
    console.warn('[Zazen] Buffer not loaded for', name);
    return;
  }
  
  const ctx = getAudioContext();
  if (ctx.state !== 'running') {
    console.warn('[Zazen] AudioContext not running, state:', ctx.state);
  }
  
  try {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
    console.log('[Zazen] Playing', name);
  } catch (err) {
    console.error('[Zazen] Playback error:', err);
  }
};

// Start keep-awake: silent oscillator to prevent iOS audio session from sleeping
const startKeepAwake = () => {
  if (keepAwakeOscillator) return;
  
  try {
    const ctx = getAudioContext();
    
    // Create nearly-silent oscillator
    keepAwakeOscillator = ctx.createOscillator();
    keepAwakeGain = ctx.createGain();
    
    keepAwakeOscillator.frequency.value = 20; // Sub-bass, inaudible
    keepAwakeGain.gain.value = 0.001; // Nearly silent
    
    keepAwakeOscillator.connect(keepAwakeGain);
    keepAwakeGain.connect(ctx.destination);
    keepAwakeOscillator.start();
    
    console.log('[Zazen] Keep-awake started');
  } catch (err) {
    console.warn('[Zazen] Keep-awake failed:', err);
  }
};

// Stop keep-awake
const stopKeepAwake = () => {
  if (keepAwakeOscillator) {
    try {
      keepAwakeOscillator.stop();
      keepAwakeOscillator.disconnect();
      keepAwakeGain.disconnect();
    } catch (err) {
      // Already stopped
    }
    keepAwakeOscillator = null;
    keepAwakeGain = null;
    console.log('[Zazen] Keep-awake stopped');
  }
};

// Pre-load sounds on module load (non-blocking)
initSounds().catch(() => {});

// Export sound system interface
export const createSoundSystem = () => {
  return {
    // Call on user interaction to unlock audio
    resume: () => resumeAudio(),
    
    // Check if sounds are loaded
    isReady: () => isReady,
    
    // Session management
    startSession: () => startKeepAwake(),
    stopSession: () => stopKeepAwake(),
    
    // Play sounds
    playHan: () => playBuffer(hanBuffer, 'han'),
    playGong: () => playBuffer(gongBuffer, 'gong'),
  };
};
