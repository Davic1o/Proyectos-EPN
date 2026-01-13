import React, { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_KEY = 'app_language';
const DEFAULT_LANGUAGE = 'es';

const LanguageContext = createContext({
  language: DEFAULT_LANGUAGE,
  changeLanguage: () => {},
  isSpanish: true,
  isEnglish: false,
});

/**
 * Provider de contexto para el idioma de la aplicación
 * Almacena el idioma en localStorage y lo comparte con todos los componentes
 */
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    // Intentar recuperar el idioma del localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && ['es', 'en'].includes(stored)) {
        return stored;
      }
    }
    return DEFAULT_LANGUAGE;
  });

  // Sincronizar con localStorage cuando cambia el idioma
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, language);
    }
  }, [language]);

  const changeLanguage = (newLanguage) => {
    if (['es', 'en'].includes(newLanguage)) {
      setLanguage(newLanguage);
    }
  };

  const value = {
    language,
    changeLanguage,
    isSpanish: language === 'es',
    isEnglish: language === 'en',
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Hook para usar el contexto de idioma
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

