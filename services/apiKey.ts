const STORAGE_KEY = 'sinhala-excel.geminiApiKey';

const readEnvApiKey = (): string => {
  const fromApiKey = typeof process.env.API_KEY === 'string' ? process.env.API_KEY.trim() : '';
  if (fromApiKey) return fromApiKey;
  const fromGemini = typeof process.env.GEMINI_API_KEY === 'string' ? process.env.GEMINI_API_KEY.trim() : '';
  return fromGemini;
};

export const getEnvApiKey = (): string => readEnvApiKey();

export const getStoredApiKey = (): string => {
  try {
    return (localStorage.getItem(STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
};

export const getGeminiApiKey = (): string => getStoredApiKey() || getEnvApiKey();

export const hasGeminiApiKey = (): boolean => getGeminiApiKey().length > 0;

export const setStoredApiKey = (key: string): void => {
  const trimmed = key.trim();
  if (!trimmed) {
    clearStoredApiKey();
    return;
  }
  localStorage.setItem(STORAGE_KEY, trimmed);
};

export const clearStoredApiKey = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
