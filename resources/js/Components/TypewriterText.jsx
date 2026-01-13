import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Componente que muestra texto con efecto de escritura letra por letra cuando cambia el idioma
 */
export default function TypewriterText({ children, className = "", speed = 30 }) {
  const { language } = useLanguage();
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const previousLanguageRef = useRef(language);
  const textRef = useRef(String(children));

  useEffect(() => {
    // Solo activar cuando cambia el idioma
    if (previousLanguageRef.current !== language) {
      previousLanguageRef.current = language;
      textRef.current = String(children);
      setDisplayedText('');
      setIsTyping(true);
    } else {
      // Si no cambió el idioma, mostrar el texto completo
      textRef.current = String(children);
      setDisplayedText(String(children));
      setIsTyping(false);
    }
  }, [language, children]);

  useEffect(() => {
    if (!isTyping) return;

    const textToType = textRef.current;
    let currentIndex = 0;
    setDisplayedText('');

    const typingInterval = setInterval(() => {
      if (currentIndex < textToType.length) {
        setDisplayedText(textToType.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, speed);

    return () => clearInterval(typingInterval);
  }, [isTyping, speed]);

  // Si no está escribiendo, mostrar el texto completo
  if (!isTyping) {
    return <span className={className}>{String(children)}</span>;
  }

  return (
    <span className={className}>
      {displayedText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-0.5 h-[1em] bg-current ml-0.5 align-middle"
      />
    </span>
  );
}

