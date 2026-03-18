// Sound system using real audio files
// Falls back to Web Audio synthesis if files fail to load

let hanAudio = null;
let gongAudio = null;
let audioContext = null;

// Preload audio files
const preloadSounds = () => {
  // Use base path for GitHub Pages
  const basePath = import.meta.env.BASE_URL || '/';
  
  hanAudio = new Audio(`${basePath}han.wav`);
  hanAudio.preload = 'auto';
  
  gongAudio = new Audio(`${basePath}gong.wav`);
  gongAudio.preload = 'auto';
};

// Initialize on first import
preloadSounds();

// Fallback Web Audio synthesis
const getContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
};

const playToneFallback = (frequency, duration, type = 'sine') => {
  const ctx = getContext();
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
};

const playHanFallback = () => {
  const ctx = getContext();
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
};

const playGongFallback = () => {
  playToneFallback(180, 3, 'sine');
  setTimeout(() => playToneFallback(360, 2.5, 'sine'), 30);
  setTimeout(() => playToneFallback(540, 2, 'sine'), 60);
  setTimeout(() => playToneFallback(270, 2.8, 'triangle'), 20);
};

export const createSoundSystem = () => {
  return {
    resume: () => {
      if (audioContext) return audioContext.resume();
      return Promise.resolve();
    },
    
    playHan: () => {
      if (hanAudio) {
        // Clone and play to allow overlapping sounds
        const sound = hanAudio.cloneNode();
        sound.play().catch(() => {
          // Fallback to synthesis if file fails
          playHanFallback();
        });
      } else {
        playHanFallback();
      }
    },
    
    playGong: () => {
      if (gongAudio) {
        const sound = gongAudio.cloneNode();
        sound.play().catch(() => {
          playGongFallback();
        });
      } else {
        playGongFallback();
      }
    },
  };
};
