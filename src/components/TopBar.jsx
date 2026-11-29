import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useReadAloud } from '../hooks/useReadAloud';
import { SpeakerIcon, StopIcon } from './Icons';

const LANG_OPTIONS = [
  { code: 'ur', labelKey: 'languages.ur' },
  { code: 'en', labelKey: 'languages.en' },
  { code: 'ur-Latn', labelKey: 'languages.urLatn' },
];

export default function TopBar({ readText }) {
  const { t, i18n } = useTranslation();
  const { isSpeaking, isSupported, speak, stop } = useReadAloud();
  const [speechNotice, setSpeechNotice] = useState(false);

  const handleLanguageChange = (code) => {
    stop();
    setSpeechNotice(false);
    i18n.changeLanguage(code);
  };

  const handleReadAloud = () => {
    if (isSpeaking) {
      stop();
      return;
    }
    const ok = speak(readText || `${t('app.name')}. ${t('app.tagline')}`);
    if (!ok && !isSupported) {
      setSpeechNotice(true);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#0F5C5C] text-white shadow-md">
      <div className="truck-art-strip" aria-hidden="true" />
      <div className="max-w-md mx-auto px-3 py-2.5 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F4A900] text-[#0A3D3D] font-extrabold text-lg border-2 border-[#FFF8EC] shrink-0">
              KP
            </span>
            <span className="font-extrabold text-xl tracking-tight truncate">
              {t('app.name')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Visible Language Switcher */}
          <div
            role="group"
            aria-label={t('app.switchLanguage')}
            className="flex items-center bg-[#0A3D3D] rounded-xl p-1 border border-[#F4A900]/60"
          >
            {LANG_OPTIONS.map((option) => {
              const active = i18n.language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => handleLanguageChange(option.code)}
                  className={`min-h-[44px] px-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F4A900] text-[#0A3D3D]'
                      : 'text-[#FFF8EC] hover:bg-white/10'
                  }`}
                  aria-pressed={active}
                >
                  {t(option.labelKey)}
                </button>
              );
            })}
          </div>

          {/* Read-Aloud Button (min 56px height tap target) */}
          <button
            type="button"
            onClick={handleReadAloud}
            className={`tap-target px-3 rounded-xl font-bold text-sm flex items-center gap-1.5 border-2 cursor-pointer transition-colors ${
              isSpeaking
                ? 'bg-[#D9381E] text-white border-[#FFF8EC]'
                : 'bg-[#FFF8EC] text-[#0A3D3D] border-[#F4A900] hover:bg-[#FFF1C2]'
            }`}
            aria-label={isSpeaking ? t('app.stopReading') : t('app.readAloud')}
          >
            {isSpeaking ? (
              <StopIcon className="w-5 h-5 shrink-0" />
            ) : (
              <SpeakerIcon className="w-5 h-5 shrink-0" />
            )}
            <span className="hidden min-[390px]:inline">
              {isSpeaking ? t('app.stopReading') : t('app.readAloud')}
            </span>
          </button>
        </div>
      </div>

      {speechNotice && (
        <div className="bg-[#FEF3C7] text-[#B45309] text-sm font-semibold px-4 py-2 text-center border-t border-[#F4A900]">
          {t('app.speechUnsupported')}
        </div>
      )}
    </header>
  );
}
