import React, { useState, useEffect } from 'react';
import { Key, ExternalLink, Check, Sparkles } from 'lucide-react';

interface ApiKeyBarProps {
  apiKey: string;
  onUpdateApiKey: (key: string) => void;
}

export const ApiKeyBar: React.FC<ApiKeyBarProps> = ({
  apiKey,
  onUpdateApiKey,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputKey, setInputKey] = useState(apiKey);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setInputKey(apiKey);
  }, [apiKey]);

  // Handle Escape key to close dialog
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSave = () => {
    const trimmed = inputKey.trim();
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('VITE_GOOGLE_MAPS_API_KEY', trimmed);
    }
    onUpdateApiKey(trimmed);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setIsOpen(false);
    }, 1200);
  };

  const hasKey = Boolean(apiKey && apiKey.length > 5 && !apiKey.includes('MY_GOOGLE'));

  // Hide the "Maps Connected" icon/badge once an API key is active
  if (hasKey && !isOpen) {
    return null;
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          id="btn-maps-api-config"
          onClick={() => setIsOpen(true)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
            hasKey
              ? 'bg-[#0F261D] text-[#F6F3EA] border-[#D4AF37]/50 hover:bg-[#153528]'
              : 'bg-[#D4AF37]/20 text-[#E5C158] border-[#D4AF37]/60 hover:bg-[#D4AF37]/30'
          }`}
          title="Google Maps API Key configuration"
          aria-label="Google Maps API Key configuration"
        >
          <Key className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{hasKey ? 'Maps Connected' : 'Connect Maps API'}</span>
        </button>
      </div>

      {/* Modal Dialog */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040C09]/80 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            id="api-key-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="api-key-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0B1D15] border border-[#D4AF37]/45 text-[#F6F3EA] rounded-2xl p-6 max-w-md w-full shadow-2xl flex flex-col gap-4 relative"
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 id="api-key-modal-title" className="text-lg font-bold text-[#F6F3EA] flex items-center gap-2 font-serif-natural">
                  <Key className="w-5 h-5 text-[#D4AF37]" />
                  Google Maps Platform Key
                </h4>
                <p className="text-xs text-[#9FB5A8] mt-1">
                  Configure your Google Maps JavaScript API key or zero-cost Maps Demo Key.
                </p>
              </div>
              <button
                id="close-api-key-modal"
                onClick={() => setIsOpen(false)}
                className="text-[#9FB5A8] hover:text-[#F6F3EA] p-1.5 rounded-xl bg-[#11291E] border border-[#1D4233] transition cursor-pointer"
                aria-label="Close Google Maps API key dialog"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="input-maps-key" className="text-xs font-semibold text-[#E5C158]">
                API Key
              </label>
              <input
                id="input-maps-key"
                type="password"
                placeholder="AIzaSy..."
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                className="w-full bg-[#081510] border border-[#1D4233] rounded-xl px-3.5 py-2.5 text-sm text-[#F6F3EA] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] font-mono placeholder-[#9FB5A8]/50"
              />
            </div>

            <div className="bg-[#0F261D] border border-[#D4AF37]/30 rounded-xl p-3.5 text-xs text-[#C4D3CB] flex flex-col gap-2">
              <div className="flex items-center gap-1.5 font-semibold text-[#E5C158]">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Zero-Cost Prototyping</span>
              </div>
              <p className="leading-relaxed text-[11px] text-[#9FB5A8]">
                You can generate a free Maps Demo Key without a billing account or Cloud project:
              </p>
              <a
                href="https://mapsplatform.google.com/maps-demo-key?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noreferrer"
                className="text-[#E5C158] hover:text-[#F6F3EA] font-semibold underline flex items-center gap-1 text-xs"
              >
                <span>Get a free Google Maps Demo Key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="flex items-center justify-end gap-2 mt-2">
              <button
                id="btn-cancel-api-key"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#9FB5A8] hover:bg-[#11291E] transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                id="btn-save-api-key"
                onClick={handleSave}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[#D4AF37] hover:bg-[#E5C158] text-[#081510] shadow-sm flex items-center gap-1.5 transition cursor-pointer"
              >
                {saved ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Saved!</span>
                  </>
                ) : (
                  <span>Apply Key</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
