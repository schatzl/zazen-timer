const CONFIGS_KEY = 'zazen-configs';
const SOUNDS_KEY = 'zazen-custom-sounds';

export const loadConfigs = () => {
  try {
    const stored = localStorage.getItem(CONFIGS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const saveConfigs = (configs) => {
  localStorage.setItem(CONFIGS_KEY, JSON.stringify(configs));
};

export const loadCustomSounds = () => {
  try {
    const stored = localStorage.getItem(SOUNDS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const saveCustomSounds = (sounds) => {
  localStorage.setItem(SOUNDS_KEY, JSON.stringify(sounds));
};

export const DEFAULTS = {
  rounds: 1,
  zazenMin: 25,
  kinhinMin: 0,
  prepareSeconds: 20,
  returnSeconds: 30,
};

export const generateConfigName = (config) => {
  const { rounds, zazenMin, kinhinMin } = config;
  if (rounds === 1) {
    return kinhinMin > 0 ? `${zazenMin}min + Kinhin` : `${zazenMin}min`;
  }
  return kinhinMin > 0 ? `${rounds}× ${zazenMin}min + Kinhin` : `${rounds}× ${zazenMin}min`;
};
