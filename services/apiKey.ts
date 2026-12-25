const STORAGE_KEY = 'sinhala_excel_gemini_api_key';

const readStorage = (): string => {
  try {
    return localStorage.getItem(STORAGE_KEY)?.trim() ?? '';
  } catch {
    return '';
  }
};

export const getStoredApiKey = (): string => readStorage();

export const setStoredApiKey = (key: string): void => {
  const trimmed = key.trim();
  try {
    if (!trimmed) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    localStorage.setItem(STORAGE_KEY, trimmed);
  } catch {
    // Ignore storage failures (private mode, blocked storage).
  }
};

export const clearStoredApiKey = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures.
  }
};

export const getEnvApiKey = (): string => {
  const key = (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim();
  return key;
};

export const getGeminiApiKey = (): string => getStoredApiKey() || getEnvApiKey();

export const hasGeminiApiKey = (): boolean => Boolean(getGeminiApiKey());

export const getApiKeySource = (): 'browser' | 'environment' | 'none' => {
  if (getStoredApiKey()) return 'browser';
  if (getEnvApiKey()) return 'environment';
  return 'none';
};
