# Sistema de Traducción Automática

Este documento explica cómo funciona el sistema de traducción automática implementado con **LibreTranslate** (100% gratuito y open source).

## Configuración

### 1. Configurar variables de entorno

El sistema está **habilitado por defecto** y no requiere API keys. Solo necesitas agregar esta línea a tu archivo `.env` (opcional):

```env
TRANSLATION_ENABLED=true
```

**¡Eso es todo!** No necesitas registrarte ni obtener credenciales. El sistema usa LibreTranslate, que es completamente gratuito.

### 3. Ejecutar migraciones

```bash
php artisan migrate
```

Esto creará las siguientes tablas de traducciones:
- `proyecto_translations`
- `proyecto_miembro_translations`
- `proyecto_objetivo_especifico_translations`
- `proyecto_resultado_esperado_translations`
- `proyecto_hito_translations`
- `proyecto_estado_arte_aspecto_translations`

## Funcionamiento

### Traducción Automática

Cuando se crea o actualiza un proyecto, el sistema automáticamente:

1. Detecta los campos traducibles en español
2. Los traduce a inglés usando **LibreTranslate** (API gratuita)
3. Si LibreTranslate falla, intenta con **MyMemory** como respaldo
4. Guarda las traducciones en las tablas correspondientes
5. Cachea las traducciones por 30 días para mejorar el rendimiento

### Campos que se traducen automáticamente

**Proyecto:**
- `titulo`
- `resumen`
- `objetivo_general`
- `hipotesis`
- `estado_arte_breve`
- `linea`

**Miembros del Proyecto:**
- `bio`
- `especialidad`
- `institucion`

**Objetivos Específicos:**
- `objetivo`

**Resultados Esperados:**
- `resultado`

**Hitos:**
- `hito`

**Aspectos del Estado del Arte:**
- `aspecto`

## Uso en el Código

### Obtener traducción de un proyecto

```php
$proyecto = Proyecto::find(1);

// Obtener traducción en inglés
$translation = $proyecto->translation('en');

// Obtener título traducido
$tituloEn = $translation ? $translation->titulo : $proyecto->titulo;
```

### Obtener atributo traducido con fallback

```php
// El método getTranslatedAttribute busca la traducción o retorna el original
$titulo = $proyecto->getTranslatedAttribute('titulo', 'en');
```

## Costos

**¡100% GRATUITO!** 

- **LibreTranslate**: Completamente gratuito, sin límites para proyectos pequeños
- **MyMemory**: Respaldo gratuito con 10,000 palabras/día
- **Sin API Keys**: No necesitas registrarte ni pagar nada
- **Open Source**: LibreTranslate es código abierto

## Deshabilitar Traducción

Si deseas deshabilitar la traducción automática temporalmente:

```env
TRANSLATION_ENABLED=false
```

Cuando está deshabilitada, el sistema no realizará traducciones automáticas pero seguirá funcionando normalmente.

## Edición Manual de Traducciones

Las traducciones automáticas pueden ser editadas manualmente después de crearse. Esto permite:
- Corregir errores de traducción
- Ajustar el tono o estilo
- Agregar contexto específico

## Notas Importantes

1. **100% Gratuito**: No hay costos ocultos, todo es completamente gratuito
2. **Sin API Keys**: No necesitas registrarte ni obtener credenciales
3. **Cache**: Las traducciones se cachean por 30 días para mejorar el rendimiento
4. **Respaldo automático**: Si LibreTranslate falla, se intenta con MyMemory automáticamente
5. **Fallback**: Si ambas APIs fallan, se usa el texto original en español
6. **Actualización**: Al actualizar un campo en español, la traducción se actualiza automáticamente
7. **Nombres propios**: Los nombres de usuarios NO se traducen (son nombres propios)
8. **Conexión a internet**: Necesitas conexión a internet para usar las APIs de traducción

