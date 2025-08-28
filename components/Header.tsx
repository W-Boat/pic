/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { AppMode } from '../App';

const SparkleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.624l-.219.874-.219-.874a1.5 1.5 0 00-1.023-1.023l-.874-.219.874-.219a1.5 1.5 0 001.023-1.023l.219-.874.219.874a1.5 1.5 0 001.023 1.023l.874.219-.874.219a1.5 1.5 0 00-1.023 1.023z" />
  </svg>
);

interface HeaderProps {
    activeMode: AppMode;
    setActiveMode: (mode: AppMode) => void;
}

const Header: React.FC<HeaderProps> = ({ activeMode, setActiveMode }) => {
  const { language, setLanguage, t } = useLanguage();
  return (
    <header className="w-full py-3 px-4 sm:px-8 border-b border-gray-700 bg-gray-800/30 backdrop-blur-sm sticky top-0 z-50 flex items-center justify-between gap-4">
      <div className="flex items-center justify-start gap-3 flex-shrink-0">
          <SparkleIcon className="w-6 h-6 text-blue-400" />
          <h1 className="text-xl font-bold tracking-tight text-gray-100">
            {t('headerTitle')}
          </h1>
      </div>

      <div className="flex items-center justify-center flex-grow">
        <div className="flex items-center gap-1 bg-gray-900/50 p-1 rounded-lg border border-gray-700">
            {(['editor', 'generator'] as const).map(mode => (
                <button
                    key={mode}
                    onClick={() => setActiveMode(mode)}
                    className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${activeMode === mode ? 'bg-blue-500 text-white' : 'text-gray-400 hover:bg-white/10'}`}
                >
                    {t(mode === 'editor' ? 'photoEditorMode' : 'imageGeneratorMode')}
                </button>
            ))}
        </div>
      </div>
      
      <div className="flex items-center justify-end gap-2 sm:gap-4 flex-shrink-0">
        <a
          href="https://www.aevume.icu"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 text-sm font-semibold rounded-md transition-colors text-gray-400 hover:bg-white/10 hover:text-gray-200"
        >
          {t('aboutButton')}
        </a>
        <div className="flex items-center gap-1 bg-gray-900/50 p-1 rounded-lg border border-gray-700">
            {(['en', 'zh'] as const).map(lang => (
                <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors ${language === lang ? 'bg-blue-500 text-white' : 'text-gray-400 hover:bg-white/10'}`}
                >
                    {t(lang === 'en' ? 'langEn' : 'langZh')}
                </button>
            ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
