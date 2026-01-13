# Documento de Alcance del Sistema

## 1. Funcionalidades a Implementar

### 1.1. Gestión de Autenticación y Autorización

- ✅ Sistema de registro de usuarios
- ✅ Sistema de login/logout
- ✅ Recuperación de contraseña
- ✅ Verificación de email
- ✅ Sistema de roles (Administrador, Investigador, Usuario)
- ✅ Middleware de autenticación
- ✅ Middleware de verificación de roles
- ✅ Gestión de sesiones

### 1.2. Gestión de Usuarios

- ✅ CRUD completo de usuarios (solo Administrador)
- ✅ Asignación de roles
- ✅ Gestión de perfiles de usuario
- ✅ Carga de avatar
- ✅ Soft delete de usuarios
- ✅ Restauración de usuarios eliminados
- ✅ Eliminación permanente de usuarios
- ✅ Campos adicionales: institución, especialidad, biografía

### 1.3. Gestión de Proyectos

- ✅ Creación de proyectos
- ✅ Edición de proyectos
- ✅ Eliminación lógica de proyectos (soft delete)
- ✅ Visualización de proyectos
- ✅ Búsqueda de proyectos
- ✅ Filtrado por estado
- ✅ Filtrado por línea de investigación
- ✅ Paginación de resultados
- ✅ Campos del proyecto:
  - Información básica (título, slug, período, estado, línea)
  - Contenido (resumen, objetivo general, hipótesis, estado del arte)
  - Hero section (imagen, video, poster, YouTube ID)
  - Enlaces (web, PDFs, repositorio)

### 1.4. Gestión de Equipo de Proyecto

- ✅ Asignación de miembros a proyectos
- ✅ Roles de miembros (Director, Co-Director, Colaborador Interno, Colaborador Externo)
- ✅ Información de miembros (institución, especialidad, biografía)
- ✅ Orden de visualización de miembros
- ✅ Edición de información de miembros
- ✅ Eliminación de miembros del proyecto
- ✅ Visualización de equipo en detalle de proyecto

### 1.5. Gestión de Objetivos y Resultados

- ✅ Objetivos específicos del proyecto (múltiples)
- ✅ Resultados esperados (múltiples)
- ✅ Orden de visualización
- ✅ Traducción de objetivos y resultados

### 1.6. Gestión de Hitos

- ✅ Creación de hitos del proyecto
- ✅ Edición de hitos
- ✅ Eliminación de hitos
- ✅ Traducción de hitos

### 1.7. Gestión de Estado del Arte

- ✅ Aspectos clave del estado del arte (múltiples)
- ✅ Traducción de aspectos

### 1.8. Gestión de ODS (Objetivos de Desarrollo Sostenible)

- ✅ Asociación de proyectos con ODS
- ✅ Relación muchos a muchos
- ✅ Visualización de ODS en proyectos

### 1.9. Gestión de Contenido Multimedia

- ✅ Carga de imagen hero
- ✅ Carga de video hero
- ✅ Carga de poster para video
- ✅ Carga de PDF resumen
- ✅ Carga de PDF poster
- ✅ Galería de imágenes (múltiples)
- ✅ Videos del proyecto (múltiples)
- ✅ Eliminación de archivos
- ✅ Visualización de archivos
- ✅ Descarga de documentos PDF

### 1.10. Sistema de Traducción

- ✅ Traducción automática a inglés
- ✅ Almacenamiento de traducciones
- ✅ Fallback a español si no hay traducción
- ✅ Traducción de:
  - Proyectos
  - Miembros
  - Objetivos específicos
  - Resultados esperados
  - Hitos
  - Aspectos del estado del arte

### 1.11. Interfaz de Usuario

- ✅ Landing page pública
- ✅ Dashboard personalizado por rol
- ✅ Panel de administración
- ✅ Panel de investigador
- ✅ Formularios de creación/edición
- ✅ Listados con búsqueda y filtros
- ✅ Visualización de detalles de proyecto
- ✅ Diseño responsive
- ✅ Interfaz moderna con Tailwind CSS
- ✅ Componentes React reutilizables

### 1.12. Seguridad

- ✅ Validación de formularios
- ✅ Sanitización de datos
- ✅ Protección CSRF
- ✅ Autenticación segura
- ✅ Hash de contraseñas
- ✅ Middleware de seguridad
- ✅ Control de acceso basado en roles

## 2. Funcionalidades Excluidas

### 2.1. Funcionalidades No Incluidas en la Versión Actual

- ❌ Sistema de comentarios en proyectos
- ❌ Sistema de notificaciones en tiempo real
- ❌ Chat o mensajería entre usuarios
- ❌ Sistema de seguimiento de avances de proyectos
- ❌ Integración con sistemas externos (ORCID, ResearchGate, etc.)
- ❌ Exportación masiva de datos
- ❌ Sistema de reportes avanzados
- ❌ API REST pública
- ❌ Sistema de versionado de proyectos
- ❌ Historial de cambios (auditoría completa)
- ❌ Sistema de aprobación de proyectos por comités
- ❌ Integración con sistemas de gestión académica
- ❌ Sistema de métricas e indicadores
- ❌ Dashboard analítico avanzado
- ❌ Sistema de etiquetas o categorías personalizadas
- ❌ Búsqueda avanzada con múltiples criterios simultáneos
- ❌ Sistema de favoritos o marcadores
- ❌ Compartir proyectos en redes sociales
- ❌ Sistema de notificaciones por email
- ❌ Integración con calendarios
- ❌ Sistema de plantillas de proyectos
- ❌ Editor WYSIWYG avanzado
- ❌ Sistema de colaboración en tiempo real
- ❌ Integración con servicios de almacenamiento en la nube (Dropbox, Google Drive)
- ❌ Sistema de backup automático
- ❌ Multi-tenancy (múltiples instituciones)

### 2.2. Limitaciones de Traducción

- ❌ Traducción manual/editable por usuarios
- ❌ Soporte para más de 2 idiomas (actualmente solo ES/EN)
- ❌ Traducción de archivos PDF
- ❌ Traducción de contenido de videos

### 2.3. Limitaciones de Multimedia

- ❌ Editor de imágenes integrado
- ❌ Conversión automática de formatos de video
- ❌ Compresión automática de imágenes
- ❌ Streaming de videos
- ❌ Reproductor de video avanzado con controles personalizados

## 3. Supuestos del Proyecto

### 3.1. Supuestos Técnicos

1. **Infraestructura**:
   - El servidor tiene PHP 8.1 o superior instalado
   - El servidor tiene Composer instalado
   - El servidor tiene Node.js y npm instalados
   - El servidor tiene acceso a base de datos MySQL/PostgreSQL
   - El servidor tiene suficiente espacio en disco para almacenar archivos
   - El servidor tiene permisos de escritura en directorios de storage

2. **Servicios Externos**:
   - Se asume disponibilidad de servicio de traducción (Google Cloud Translate)
   - Se asume que el servicio de traducción tiene cuota suficiente
   - Se asume conexión estable a internet para servicios externos

3. **Navegadores**:
   - Los usuarios utilizan navegadores modernos (Chrome, Firefox, Safari, Edge)
   - Los navegadores tienen JavaScript habilitado
   - Los navegadores soportan características modernas de HTML5

### 3.2. Supuestos de Negocio

1. **Usuarios**:
   - Los usuarios tienen conocimientos básicos de uso de sistemas web
   - Los usuarios tienen acceso a internet estable
   - Los usuarios pueden proporcionar información válida al registrarse

2. **Contenido**:
   - Los proyectos son creados por usuarios autorizados
   - La información proporcionada es veraz y completa
   - Los archivos subidos son legítimos y no contienen malware

3. **Administración**:
   - Existe al menos un administrador del sistema
   - Los administradores tienen conocimiento del dominio de la aplicación
   - Los administradores gestionan adecuadamente los usuarios y proyectos

### 3.3. Supuestos de Seguridad

1. **Acceso**:
   - Solo usuarios autenticados pueden crear proyectos
   - Solo usuarios con permisos adecuados pueden editar proyectos
   - Los archivos subidos son validados antes de almacenarse

2. **Datos**:
   - La información sensible está protegida
   - Las contraseñas están hasheadas
   - Las sesiones están protegidas contra ataques comunes

### 3.4. Supuestos de Mantenimiento

1. **Actualizaciones**:
   - El sistema será actualizado periódicamente
   - Se realizarán backups regulares de la base de datos
   - Se monitoreará el uso del sistema

2. **Soporte**:
   - Existe personal técnico disponible para resolver problemas
   - Los usuarios reportarán problemas cuando los encuentren

### 3.5. Supuestos de Escalabilidad

1. **Crecimiento**:
   - El sistema puede manejar un número razonable de proyectos simultáneos
   - El almacenamiento puede expandirse según necesidad
   - La base de datos puede manejar el crecimiento de datos

2. **Rendimiento**:
   - El sistema está optimizado para cargas normales de trabajo
   - Para cargas muy altas, se pueden requerir optimizaciones adicionales

## 4. Criterios de Aceptación

### 4.1. Funcionalidad

- ✅ Todos los usuarios pueden registrarse e iniciar sesión
- ✅ Los administradores pueden gestionar usuarios y proyectos
- ✅ Los investigadores pueden crear y editar proyectos
- ✅ Los usuarios pueden consultar proyectos
- ✅ Los archivos se cargan y almacenan correctamente
- ✅ Las traducciones se generan automáticamente

### 4.2. Rendimiento

- ✅ Las páginas cargan en menos de 3 segundos
- ✅ Las búsquedas devuelven resultados en menos de 2 segundos
- ✅ La carga de archivos funciona correctamente

### 4.3. Seguridad

- ✅ Solo usuarios autenticados acceden a áreas restringidas
- ✅ Los roles se respetan correctamente
- ✅ Los archivos se validan antes de almacenarse

### 4.4. Usabilidad

- ✅ La interfaz es intuitiva y fácil de usar
- ✅ Los formularios tienen validación clara
- ✅ Los mensajes de error son comprensibles
