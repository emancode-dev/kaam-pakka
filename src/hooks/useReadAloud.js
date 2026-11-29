import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const SPEECH_LANG_MAP = {
  ur: 'ur-PK',
  'ur-Latn': 'ur-PK',
  en: 'en-US',
};

/**
 * Provides simple read-aloud controls using the browser Web Speech API,
 * with clean cancellation on unmount or language switch.
 */
export function useReadAloud() {
  const { i18n } = useTranslation();
  const [isSpeaking, setIsSpeaking] = useState(false);

  const isSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stop = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [isSupported]);

  const speak = useCallback(
    (text) => {
      if (!isSupported || !text) {
        return false;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = SPEECH_LANG_MAP[i18n.language] || 'ur-PK';
      utterance.rate = 0.92;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
      return true;
    },
    [i18n.language, isSupported]
  );

  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported]);

  return { isSpeaking, isSupported, speak, stop };
}
