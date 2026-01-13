/**
 * Helper para obtener el texto traducido de un proyecto
 * @param {string|object} value - Puede ser un string (español) o un objeto {es: string, en: string}
 * @param {string} language - Idioma actual ('es' o 'en')
 * @returns {string} Texto en el idioma seleccionado
 */
export function getTranslatedText(value, language = 'es') {
  // Si el valor es null o undefined, retornar string vacío
  if (value === null || value === undefined) {
    return '';
  }

  // Si es un objeto con traducciones
  if (typeof value === 'object' && !Array.isArray(value)) {
    // Verificar si tiene las propiedades 'es' o 'en'
    if ('es' in value || 'en' in value) {
      // Intentar obtener el valor en el idioma solicitado
      const translated = value[language];
      // Si existe la traducción, retornarla
      if (translated !== null && translated !== undefined && translated !== '') {
        return translated;
      }
      // Si no existe, intentar con español como fallback
      if (value.es !== null && value.es !== undefined && value.es !== '') {
        return value.es;
      }
      // Si tampoco existe español, intentar con inglés
      if (value.en !== null && value.en !== undefined && value.en !== '') {
        return value.en;
      }
      // Si nada existe, retornar string vacío
      return '';
    }
  }
  
  // Si es un string, retornarlo directamente (fallback)
  if (typeof value === 'string') {
    return value;
  }
  
  // Si es otro tipo, convertir a string
  return String(value || '');
}

/**
 * Helper para obtener un array de textos traducidos
 * @param {array} items - Array de objetos con traducciones o strings
 * @param {string} language - Idioma actual ('es' o 'en')
 * @returns {array} Array de textos en el idioma seleccionado
 */
export function getTranslatedArray(items, language = 'es') {
  if (!Array.isArray(items)) {
    return [];
  }
  
  return items.map(item => getTranslatedText(item, language));
}

