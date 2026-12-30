import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { LanguageCode } from '../utils/i18n';

interface LanguageFlagSwitcherProps {
  lang: LanguageCode;
  onChange: (lang: LanguageCode) => void;
  variant?: 'crystal' | 'compact' | 'header';
  align?: 'left' | 'right';
  idPrefix?: string;
}

export const FlagIcon: React.FC<{ code: LanguageCode }> = ({ code }) => {
  if (code === 'en') {
    return (
      <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] flex-shrink-0 shadow-xs" aria-hidden="true">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="2.8" />
        <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.4" />
        <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="4.4" />
        <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="2.4" />
      </svg>
    );
  }
  if (code === 'th') {
    return (
      <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] flex-shrink-0 shadow-xs" aria-hidden="true">
        <rect width="24" height="16" fill="#A51931" />
        <rect y="2.6" width="24" height="10.8" fill="#F4F5F8" />
        <rect y="5.2" width="24" height="5.6" fill="#2D2A4A" />
      </svg>
    );
  }
  if (code === 'ja') {
    return (
      <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] flex-shrink-0 shadow-xs" aria-hidden="true">
        <rect width="24" height="16" fill="#FFFFFF" />
        <circle cx="12" cy="8" r="4.3" fill="#BC002D" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="w-4 h-3 rounded-[2px] flex-shrink-0 shadow-xs" aria-hidden="true">
      <rect width="24" height="16" fill="#FFFFFF" />
      <path d="M12 4.2 A3.8 3.8 0 0 1 15.8 8 A1.9 1.9 0 0 1 12 8 A1.9 1.9 0 0 0 8.2 8 A3.8 3.8 0 0 1 12 4.2 Z" fill="#CD2E3A" />
      <path d="M12 11.8 A3.8 3.8 0 0 1 8.2 8 A1.9 1.9 0 0 1 12 8 A1.9 1.9 0 0 0 15.8 8 A3.8 3.8 0 0 1 12 11.8 Z" fill="#0047A0" />
      <path d="M4.2 3.2 L6.5 1.8 M4.8 4.1 L7.1 2.7 M17.5 1.8 L19.8 3.2 M16.9 2.7 L19.2 4.1 M4.2 12.8 L6.5 14.2 M17.5 14.2 L19.8 12.8" stroke="#111827" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
};

export const LANG_OPTIONS: { code: LanguageCode; short: string; label: string }[] = [
  { code: 'th', short: 'TH', label: 'ภาษาไทย' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'ja', short: 'JA', label: '日本語' },
  { code: 'ko', short: 'KO', label: '한국어' },
];

export const LanguageFlagSwitcher: React.FC<LanguageFlagSwitcherProps> = ({
  lang,
  onChange,
  variant = 'crystal',
  align = 'right',
  idPrefix = '',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const current = LANG_OPTIONS.find((opt) => opt.code === lang) || LANG_OPTIONS[1];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const buttonClasses =
    variant === 'crystal'
      ? 'btn-luxury-glass border border-[#E5C158]/65 px-2.5 py-1.5 text-[11px]'
      : variant === 'header'
        ? 'bg-[#0C3523] hover:bg-[#124B32] border border-[#D4AF37]/55 px-2 py-1.5 text-[11px]'
        : 'btn-luxury-glass border border-[#E5C158]/60 px-2.5 py-1.5 text-[10.5px]';

  return (
    <div ref={containerRef} className="relative inline-block flex-shrink-0">
      <button
        id={`${idPrefix}btn-lang-dropdown`}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.label}`}
        title={`Language: ${current.label}`}
        className={`flex items-center gap-1.5 rounded-xl font-bold text-[#F6F3EA] transition cursor-pointer whitespace-nowrap ${buttonClasses}`}
      >
        <FlagIcon code={current.code} />
        <span className="text-[#F5DC86] font-extrabold">{current.short}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-[#E5C158] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          id={`${idPrefix}lang-dropdown-menu`}
          role="listbox"
          aria-label="Select Language"
          className={`absolute top-full mt-1.5 z-[160] w-40 crystal-bubble-panel border border-[#E5C158]/70 rounded-2xl p-1.5 shadow-2xl space-y-1 ${
            align === 'left' ? 'left-0' : 'right-0'
          }`}
        >
          {LANG_OPTIONS.map((opt) => {
            const active = opt.code === lang;
            return (
              <button
                key={opt.code}
                id={`${idPrefix}btn-flag-lang-${opt.code}`}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'btn-luxury-gold text-[#081510]'
                    : 'text-[#EAF2ED] hover:text-white hover:bg-[#144B34]/75'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <FlagIcon code={opt.code} />
                  <span className="truncate">{opt.label}</span>
                </span>
                <span className={`text-[10px] font-extrabold flex items-center gap-1 ${active ? 'text-[#081510]' : 'text-[#F5DC86]'}`}>
                  {opt.short}
                  {active && <Check className="w-3 h-3" />}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
