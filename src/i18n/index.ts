import React, { createContext, useContext, useState, ReactNode } from 'react';
import { es, Translations } from './es';
import { en } from './en';

export type Language = 'es' | 'en';

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const translations: Record<Language, Translations> = {
  es,
  en,
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

interface I18nProviderProps {
  children: ReactNode;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
  // Default to Spanish for LATAM market
  const [language, setLanguage] = useState<Language>('es');

  const value: I18nContextType = {
    language,
    setLanguage,
    t: translations[language],
  };

  return React.createElement(I18nContext.Provider, { value }, children);
};

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};

// Helper to get greeting based on time of day
export const getLocalizedGreeting = (t: Translations): string => {
  const hour = new Date().getHours();
  if (hour < 12) return t.home.goodMorning;
  if (hour < 18) return t.home.goodAfternoon;
  return t.home.goodEvening;
};

export { es, en };
export type { Translations };
