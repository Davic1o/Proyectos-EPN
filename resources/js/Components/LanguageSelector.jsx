import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/utils/translations';

/**
 * Componente toggle de idioma
 * Cambia entre ES y EN con un solo click
 */
export default function LanguageSelector() {
  const { language, changeLanguage } = useLanguage();

  const toggleLanguage = () => {
    const newLanguage = language === 'es' ? 'en' : 'es';
    changeLanguage(newLanguage);
  };

  const currentFlag = language === 'es' ? '🇪🇸' : '🇺🇸';
  const currentCode = language.toUpperCase();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors text-secondary-700 hover:text-secondary-700 hover:bg-secondary-50 dark:text-gray-200 dark:hover:text-white dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/60"
      aria-label={t('language.cambiarIdioma', language)}
      title={`${t('language.cambiarIdioma', language)}: ${currentCode}`}
    >
      <Globe className="w-4 h-4" />
      <span className="hidden sm:inline">{currentFlag}</span>
      <span className="hidden md:inline font-semibold">{currentCode}</span>
    </button>
  );
}
