import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Componente wrapper que anima el contenido cuando cambia el idioma
 * Usa un efecto más dramático y visible para toda la landing page
 */
export default function LanguageTransition({ children, className = "" }) {
  const { language } = useLanguage();
  const [key, setKey] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => {
      setKey(prev => prev + 1);
      setIsAnimating(false);
    }, 150); // Pequeño delay para el fade out

    return () => clearTimeout(timer);
  }, [language]);

  return (
    <motion.div
      key={`lang-${key}`}
      initial={{ opacity: 0.7, y: 10 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        transition: {
          duration: 0.4,
          ease: [0.25, 0.1, 0.25, 1],
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Componente para texto individual con animación de idioma
 * Más animado y dramático
 */
export function AnimatedText({ children, className = "", delay = 0 }) {
  const { language } = useLanguage();
  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey(prev => prev + 1);
  }, [language]);

  return (
    <motion.span
      key={`text-${key}`}
      initial={{ opacity: 0.7, y: 8 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        transition: {
          duration: 0.35,
          delay: delay,
          ease: [0.25, 0.1, 0.25, 1],
        }
      }}
      className={className}
    >
      {children}
    </motion.span>
  );
}

