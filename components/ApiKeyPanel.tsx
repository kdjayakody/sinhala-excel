import React, { useState } from 'react';
import { KeyRound, Eye, EyeOff, CheckCircle2, Trash2 } from 'lucide-react';
import {
  clearStoredApiKey,
  getApiKeySource,
  getStoredApiKey,
  setStoredApiKey,
} from '../services/apiKey';

interface ApiKeyPanelProps {
  onKeyChange: () => void;
}

const ApiKeyPanel: React.FC<ApiKeyPanelProps> = ({ onKeyChange }) => {
  const [draft, setDraft] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const source = getApiKeySource();
  const storedKey = getStoredApiKey();

  const handleSave = (event?: React.FormEvent) => {
    event?.preventDefault();
    if (!draft.trim()) return;
    setStoredApiKey(draft);
    setDraft('');
    setSaved(true);
    onKeyChange();
    window.setTimeout(() => setSaved(false), 2000);
  };

  const handleClear = () => {
    clearStoredApiKey();
    setDraft('');
    onKeyChange();
  };

  return (
    <section className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 mb-8">
      <div className="flex items-start gap-3">
        <div className="bg-indigo-50 text-indigo-600 p-2 rounded-lg shrink-0">
          <KeyRound className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-900">Gemini API key</h3>
          <p className="text-sm text-slate-600 mt-1 leading-relaxed">
            This public demo calls Gemini from your browser. Paste your own key from{' '}
            <a
              href="https://aistudio.google.com/apikey"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 font-medium hover:underline"
            >
              Google AI Studio
            </a>
            . The key stays in this browser only and is never committed to the repository.
          </p>

          <div className="mt-3 text-xs font-medium">
            {source === 'browser' && (
              <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-full px-2.5 py-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Using a key saved in this browser
              </span>
            )}
            {source === 'environment' && (
              <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-2.5 py-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Using the local environment key
              </span>
            )}
            {source === 'none' && (
              <span className="inline-flex items-center gap-1 text-amber-800 bg-amber-50 border border-amber-100 rounded-full px-2.5 py-1">
                Add a Gemini API key to generate spreadsheets
              </span>
            )}
          </div>

          <form className="mt-4 flex flex-col sm:flex-row gap-2" onSubmit={handleSave}>
            <div className="relative flex-1">
              <input
                type={showKey ? 'text' : 'password'}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={storedKey ? 'Paste a new key to replace the saved one' : 'Paste your Gemini API key'}
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-11 text-sm outline-none focus:border-indigo-400 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowKey((value) => !value)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600"
                aria-label={showKey ? 'Hide API key' : 'Show API key'}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <button
              type="submit"
              disabled={!draft.trim()}
              className={`shrink-0 whitespace-nowrap px-4 py-2.5 rounded-xl text-sm font-semibold text-white ${
                draft.trim() ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-slate-300 cursor-not-allowed'
              }`}
            >
              {saved ? 'Saved' : 'Save key'}
            </button>
            {storedKey && (
              <button
                type="button"
                onClick={handleClear}
                className="shrink-0 whitespace-nowrap px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 inline-flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-4 h-4 shrink-0" />
                Clear
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ApiKeyPanel;
