import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { UI_MESSAGES, type UiMessages } from './messages.ts';
import type { SupportedLocale } from './types.ts';

const STORAGE_KEY = 'yesode-docs-locale';

function detectInitialLocale(): SupportedLocale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'es' || saved === 'pt-BR') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'pt-BR';
}

interface I18nContextValue {
  locale: SupportedLocale;
  setLocale: (locale: SupportedLocale) => void;
  t: UiMessages;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(detectInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = UI_MESSAGES[locale].brandTitle;
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale: setLocaleState,
      t: UI_MESSAGES[locale],
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
