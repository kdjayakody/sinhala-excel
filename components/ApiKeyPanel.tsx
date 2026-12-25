import React, { useEffect, useState } from 'react';
import { KeyRound, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import {
  clearStoredApiKey,
  getEnvApiKey,
  getStoredApiKey,
  hasGeminiApiKey,
  setStoredApiKey,
} from '../services/apiKey';

interface ApiKeyPanelProps {
  onKeyChange: (hasKey: boolean) => void;
}

const ApiKeyPanel: React.FC<ApiKeyPanelProps> = ({ onKeyChange }) => {
  const envKeyPresent = getEnvApiKey().length > 0;
  const [storedKey, setStoredKey] = useState('');
  const [draftKey, setDraftKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const existing = getStoredApiKey();
    setStoredKey(existing);
    setDraftKey(existing);
    setEditing(!hasGeminiApiKey());
    onKeyChange(hasGeminiApiKey());
  }, [onKeyChange]);

  const persistKey = () => {
    setStoredApiKey(draftKey);
    const nextStored = getStoredApiKey();
    setStoredKey(nextStored);
    setDraftKey(nextStored);
    setEditing(!hasGeminiApiKey());
    onKeyChange(hasGeminiApiKey());
  };

  const removeStoredKey = () => {
    clearStoredApiKey();
    setStoredKey('');
    setDraftKey('');
    setEditing(!getEnvApiKey());
    onKeyChange(hasGeminiApiKey());
  };

  const usingEnvOnly = envKeyPresent && !storedKey;
  const ready = hasGeminiApiKey();

  return (
    <div className="w-full mb-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div className="flex items-start gap-3">
        <div className="bg-indigo-50 text-indigo-600 p-2 rounded-lg shrink-0">
          <KeyRound className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="font-semibold text-slate-800">Gemini API key</h3>
              <p className="text-sm text-slate-500 mt-1">
                {ready
                  ? usingEnvOnly
                    ? 'Using the key from your local environment. You can still paste a different key for this browser.'
                    : 'Your key is stored only in this browser and is never committed to the repository.'
                  : 'This public demo does not include a shared API key. Paste your own Gemini key to generate spreadsheets.'}
              </p>
            </div>
            {ready && !editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 shrink-0"
              >
                {storedKey ? 'Change key' : 'Use a different key'}
              </button>
            )}
          </div>

          {ready && !editing && (
            <div className="mt-3 flex items-center gap-2 text-sm text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>API key ready</span>
            </div>
          )}

          {editing && (
            <form
              className="mt-4 space-y-3"
              onSubmit={(event) => {
                event.preventDefault();
                persistKey();
              }}
            >
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={draftKey}
                    onChange={(e) => setDraftKey(e.target.value)}
                    placeholder="Paste your Gemini API key"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-11 text-sm outline-none focus:border-indigo-400 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((value) => !value)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    title={showKey ? 'Hide key' : 'Show key'}
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={!draftKey.trim()}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold text-white ${
                    draftKey.trim()
                      ? 'bg-indigo-600 hover:bg-indigo-700'
                      : 'bg-slate-300 cursor-not-allowed'
                  }`}
                >
                  Save key
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <a
                  href="https://aistudio.google.com/apikey"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Get a Gemini API key
                </a>
                {storedKey && (
                  <button
                    type="button"
                    onClick={removeStoredKey}
                    className="font-medium text-slate-500 hover:text-red-600"
                  >
                    Remove saved key
                  </button>
                )}
                {ready && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftKey(storedKey);
                      setEditing(false);
                    }}
                    className="font-medium text-slate-500 hover:text-slate-700"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApiKeyPanel;
