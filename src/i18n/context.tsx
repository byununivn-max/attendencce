import React, { createContext, useContext, useState, useCallback } from 'react';
import en from './locales/en.json';
import ko from './locales/ko.json';
import vi from './locales/vi.json';

type Language = 'en' | 'ko' | 'vi';

const translations = { en, ko, vi };

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('ko');

  const t = useCallback((key: string, params?: Record<string, string | number>) => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      if (value === undefined) break;
      value = value[k];
    }

    if (value === undefined) {
      // Fallback to English
      value = translations['en'];
      for (const k of keys) {
        if (value === undefined) break;
        value = value[k];
      }
    }

    if (typeof value === 'string' && params) {
      return value.replace(/{{(\w+)}}/g, (_, k) => String(params[k] || ''));
    }

    return typeof value === 'string' ? value : key;
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
