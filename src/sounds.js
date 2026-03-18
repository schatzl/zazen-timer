export const createSoundSystem = () => {
  let audioContext = null;
  
  const getContext = () => {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
  };
  
  const playTone = (frequency, duration, type = 'sine') => {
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
  
  return {
    resume: () => {
      if (audioContext) return audioContext.resume();
      return Promise.resolve();
    },
    
    playHan: () => {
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
    },
    
    playGong: () => {
      playTone(180, 3, 'sine');
      setTimeout(() => playTone(360, 2.5, 'sine'), 30);
      setTimeout(() => playTone(540, 2, 'sine'), 60);
      setTimeout(() => playTone(270, 2.8, 'triangle'), 20);
    },
  };
};
