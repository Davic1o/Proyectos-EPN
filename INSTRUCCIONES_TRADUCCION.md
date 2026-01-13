# 📝 Instrucciones para Configurar Traducciones

## 🆓 Sistema de Traducción Gratuito

Este sistema usa **LibreTranslate**, una API de traducción **completamente gratuita y open source**. No necesitas API keys ni pagar nada.

### Paso 1: Configurar en el archivo .env

Abre el archivo `.env` en la raíz del proyecto y agrega esta línea (opcional, ya está habilitado por defecto):

```env
TRANSLATION_ENABLED=true
```

**¡Eso es todo!** No necesitas API keys ni configuraciones adicionales.

### Paso 2: Limpiar caché de configuración (si cambiaste algo)

Ejecuta este comando para que Laravel cargue las nuevas variables:

```bash
php artisan config:clear
```

### ¿Cómo funciona?

- **LibreTranslate**: API pública gratuita (sin límites de uso para proyectos pequeños)
- **MyMemory**: Se usa como respaldo automático si LibreTranslate no está disponible
- **Cache**: Las traducciones se guardan en caché por 30 días para mejorar el rendimiento

## 🚀 Generar Traducciones para Proyectos Existentes

Una vez configurada la API key, puedes generar traducciones para todos los proyectos existentes:

### Traducir todos los proyectos:

```bash
php artisan proyectos:translate
```

### Traducir un proyecto específico:

```bash
php artisan proyectos:translate --id=1
```

(Reemplaza `1` con el ID del proyecto que quieres traducir)

## ✅ Verificar que Funciona

1. **Verifica la configuración:**
   ```bash
   php artisan proyectos:translate
   ```
   
   Si la API key está correcta, verás: `🚀 Iniciando traducción de proyectos...`
   
   Si no está configurada, verás un mensaje de error con instrucciones.

2. **Revisa las traducciones en la base de datos:**
   - Tabla: `proyecto_translations`
   - Debe tener registros con `locale = 'en'`

3. **Prueba en la vista:**
   - Ve a cualquier proyecto en el frontend
   - Cambia el idioma usando el selector de idioma
   - Deberías ver el contenido traducido

## 📋 Cómo Funciona

### Traducción Automática

- **Al crear un proyecto nuevo**: Se traduce automáticamente al guardar
- **Al actualizar un proyecto**: Se actualizan las traducciones si cambias campos traducibles
- **En la vista**: El frontend muestra la traducción según el idioma seleccionado

### Campos que se Traducen

- **Proyecto**: título, resumen, objetivo general, hipótesis, estado del arte, línea
- **Objetivos específicos**: cada objetivo
- **Resultados esperados**: cada resultado
- **Hitos**: cada hito
- **Aspectos del estado del arte**: cada aspecto

## 💡 Notas Importantes

1. **100% Gratuito**: LibreTranslate es completamente gratuito, no hay costos ocultos
2. **Sin API Keys**: No necesitas registrarte ni obtener credenciales
3. **Cache**: Las traducciones se cachean por 30 días para mejorar el rendimiento
4. **Fallback**: Si no hay traducción, se muestra el texto en español
5. **Respaldo automático**: Si LibreTranslate falla, se intenta con MyMemory automáticamente
6. **Edición manual**: Puedes editar las traducciones directamente en la base de datos si lo necesitas

## 🔧 Solución de Problemas

### Error: "TranslationService: Traducción deshabilitada"

**Solución**: Verifica que en tu `.env` tengas:
```env
TRANSLATION_ENABLED=true
```

Luego ejecuta: `php artisan config:clear`

### No se generan traducciones

1. Verifica que `TRANSLATION_ENABLED=true` en tu `.env`
2. Verifica tu conexión a internet (necesita acceso a la API de LibreTranslate)
3. Revisa los logs en `storage/logs/laravel.log` para ver errores específicos
4. Si LibreTranslate está caído, el sistema intentará automáticamente con MyMemory

### Traducciones lentas

- Las traducciones se cachean automáticamente
- La primera vez puede ser más lenta, pero las siguientes serán instantáneas
- Si es muy lento, verifica tu conexión a internet

### Las traducciones no aparecen en la vista

1. Verifica que existan registros en `proyecto_translations` con `locale = 'en'`
2. Verifica que el selector de idioma esté funcionando (debe cambiar entre 'es' y 'en')
3. Revisa la consola del navegador por errores JavaScript

