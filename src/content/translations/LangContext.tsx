import { createContext, useContext, useCallback, useState, useEffect, type ReactNode } from 'react';
import type { Lang, Translations } from '@/content/translations';
import { translations } from '@/content/translations';

type LangContextType = {
  lang: Lang;
  setLang: (next: Lang) => void;
};

const LangContext = createContext<LangContextType | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    const pathLang = window.location.pathname.split('/')[1] as Lang;
    if (pathLang === 'en' || pathLang === 'ru') {
      setLangState(pathLang);
    }
  }, []);

  const handlePopState = useCallback(() => {
    const pathLang = window.location.pathname.split('/')[1] as Lang;
    if (pathLang === 'en' || pathLang === 'ru') {
      setLangState(pathLang);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [handlePopState]);

  const setLang = useCallback(
    (next: Lang) => {
      setLangState(next);
      const current = window.location.pathname.split('/').slice(2).join('/');
      const target = `/${next}/${current}`.replace(/\/+$/, '/') || `/${next}/`;
      if (window.location.pathname !== target) {
        window.history.pushState(null, '', target);
      }
    },
    []
  );

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error('useLang must be used within LangProvider');
  }
  return ctx;
}

export function T({ key, lang }: { key: keyof Translations; lang: Lang }) {
  return translations[lang][key];
}

export type { Lang };
