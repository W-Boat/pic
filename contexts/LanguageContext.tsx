/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { translations } from '../lib/translations';

type Language = 'en' | 'zh';
export type TranslationKey = keyof typeof translations['en'];

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const getInitialLanguage = (): Language => {
    try {
        const savedLang = localStorage.getItem('pixshop-lang');
        if (savedLang === 'en' || savedLang === 'zh') {
            return savedLang;
        }
        // Check browser language
        const browserLang = navigator.language || (navigator as any).userLanguage;
        if (browserLang.startsWith('zh')) {
            return 'zh';
        }
    } catch (error) {
        console.error("Could not access localStorage or navigator language.", error);
    }
    return 'en'; // Default to English
};


export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = useCallback((lang: Language) => {
    try {
        localStorage.setItem('pixshop-lang', lang);
    } catch (error) {
        console.error(`Could not save language '${lang}' to localStorage.`, error);
    }
    setLanguageState(lang);
  }, []);

  const t = useCallback((key: TranslationKey): string => {
    return translations[language]?.[key] || translations['en'][key] || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
