# Modelo de Datos

## 1. Diseño Inicial de Base de Datos

### 1.1. Visión General

La base de datos está diseñada para soportar un sistema de gestión de proyectos de investigación con las siguientes características:

- **Gestión de usuarios** con diferentes roles
- **Gestión de proyectos** con información completa
- **Relaciones muchos a muchos** entre proyectos y ODS
- **Relaciones uno a muchos** para contenido relacionado
- **Sistema de traducciones** para soporte multiidioma
- **Soft deletes** para mantener integridad referencial

### 1.2. Tipo de Base de Datos

- **SGBD**: MySQL o PostgreSQL
- **Motor**: InnoDB (MySQL) o equivalente
- **Charset**: utf8mb4 para soporte completo de caracteres Unicode
- **Collation**: utf8mb4_unicode_ci

## 2. Entidades y Atributos

### 2.1. Entidad: users

**Descripción**: Almacena información de usuarios del sistema.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `name` (VARCHAR(255)): Nombre completo del usuario
- `email` (VARCHAR(255), UNIQUE): Correo electrónico (único)
- `password` (VARCHAR(255)): Contraseña hasheada
- `role` (ENUM): Rol del usuario ('Administrador', 'Investigador', 'Usuario')
- `avatar` (VARCHAR(255), NULLABLE): Ruta del avatar
- `institucion` (VARCHAR(255), NULLABLE): Institución del usuario
- `especialidad` (VARCHAR(255), NULLABLE): Especialidad del usuario
- `bio` (TEXT, NULLABLE): Biografía del usuario
- `email_verified_at` (TIMESTAMP, NULLABLE): Fecha de verificación de email
- `remember_token` (VARCHAR(100), NULLABLE): Token para "recordar sesión"
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización
- `deleted_at` (TIMESTAMP, NULLABLE): Soft delete

**Índices**:
- PRIMARY KEY (`id`)
- UNIQUE (`email`)
- INDEX (`role`)
- INDEX (`deleted_at`)

### 2.2. Entidad: proyectos

**Descripción**: Almacena información principal de proyectos de investigación.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `slug` (VARCHAR(255), UNIQUE): URL amigable única
- `titulo` (VARCHAR(255)): Título del proyecto
- `periodo` (VARCHAR(255), NULLABLE): Período de ejecución (ej: "2025-2027")
- `estado` (ENUM): Estado del proyecto ('En ejecución', 'Propuesta', 'Finalizado')
- `linea` (VARCHAR(255), NULLABLE): Línea de investigación
- `resumen` (TEXT, NULLABLE): Resumen del proyecto
- `objetivo_general` (TEXT, NULLABLE): Objetivo general
- `hipotesis` (TEXT, NULLABLE): Hipótesis del proyecto
- `estado_arte_breve` (TEXT, NULLABLE): Estado del arte breve
- `hero_image` (VARCHAR(255), NULLABLE): Ruta de imagen hero
- `hero_video` (VARCHAR(255), NULLABLE): Ruta de video hero
- `hero_poster` (VARCHAR(255), NULLABLE): Ruta de poster para video
- `hero_youtube_id` (VARCHAR(255), NULLABLE): ID de video de YouTube
- `enlace_web` (VARCHAR(255), NULLABLE): Enlace a sitio web
- `enlace_pdf_resumen` (VARCHAR(255), NULLABLE): Ruta de PDF resumen
- `enlace_pdf_poster` (VARCHAR(255), NULLABLE): Ruta de PDF poster
- `enlace_repo` (VARCHAR(255), NULLABLE): Enlace a repositorio
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización
- `deleted_at` (TIMESTAMP, NULLABLE): Soft delete

**Índices**:
- PRIMARY KEY (`id`)
- UNIQUE (`slug`)
- INDEX (`estado`)
- INDEX (`linea`)
- INDEX (`deleted_at`)

### 2.3. Entidad: proyecto_miembros

**Descripción**: Relación entre proyectos y usuarios (miembros del equipo).

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `proyecto_id` (BIGINT, FK): Referencia a proyectos.id
- `user_id` (BIGINT, FK): Referencia a users.id
- `rol` (ENUM): Rol en el proyecto ('Director', 'Co-Director', 'Colaborador Interno', 'Colaborador Externo')
- `institucion` (VARCHAR(255), NULLABLE): Institución del miembro en este proyecto
- `especialidad` (VARCHAR(255), NULLABLE): Especialidad del miembro
- `bio` (TEXT, NULLABLE): Biografía del miembro
- `orden` (INTEGER, DEFAULT 0): Orden de visualización
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización
- `deleted_at` (TIMESTAMP, NULLABLE): Soft delete

**Índices**:
- PRIMARY KEY (`id`)
- FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE CASCADE
- FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
- INDEX (`proyecto_id`)
- INDEX (`user_id`)
- INDEX (`rol`)

### 2.4. Entidad: ods

**Descripción**: Objetivos de Desarrollo Sostenible.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `nombre` (VARCHAR(255), UNIQUE): Nombre del ODS
- `codigo` (VARCHAR(255), NULLABLE): Código del ODS (ej: "ODS 3")
- `descripcion` (TEXT, NULLABLE): Descripción del ODS
- `icono` (VARCHAR(255), NULLABLE): Ruta del icono
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización

**Índices**:
- PRIMARY KEY (`id`)
- UNIQUE (`nombre`)

### 2.5. Entidad: proyecto_ods

**Descripción**: Tabla pivot para relación muchos a muchos entre proyectos y ODS.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `proyecto_id` (BIGINT, FK): Referencia a proyectos.id
- `ods_id` (BIGINT, FK): Referencia a ods.id
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización

**Índices**:
- PRIMARY KEY (`id`)
- FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE CASCADE
- FOREIGN KEY (`ods_id`) REFERENCES `ods`(`id`) ON DELETE CASCADE
- UNIQUE (`proyecto_id`, `ods_id`): Evita duplicados

### 2.6. Entidad: proyecto_objetivos_especificos

**Descripción**: Objetivos específicos de un proyecto.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `proyecto_id` (BIGINT, FK): Referencia a proyectos.id
- `objetivo` (TEXT): Texto del objetivo específico
- `orden` (INTEGER, DEFAULT 0): Orden de visualización
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización

**Índices**:
- PRIMARY KEY (`id`)
- FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE CASCADE
- INDEX (`proyecto_id`)

### 2.7. Entidad: proyecto_resultados_esperados

**Descripción**: Resultados esperados de un proyecto.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `proyecto_id` (BIGINT, FK): Referencia a proyectos.id
- `resultado` (TEXT): Texto del resultado esperado
- `orden` (INTEGER, DEFAULT 0): Orden de visualización
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización

**Índices**:
- PRIMARY KEY (`id`)
- FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE CASCADE
- INDEX (`proyecto_id`)

### 2.8. Entidad: proyecto_hitos

**Descripción**: Hitos o milestones de un proyecto.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `proyecto_id` (BIGINT, FK): Referencia a proyectos.id
- `fecha` (VARCHAR(255)): Fecha del hito (ej: "2025-Q1")
- `hito` (TEXT): Descripción del hito
- `completado` (BOOLEAN, DEFAULT false): Estado de completitud
- `orden` (INTEGER, DEFAULT 0): Orden de visualización
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización

**Índices**:
- PRIMARY KEY (`id`)
- FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE CASCADE
- INDEX (`proyecto_id`)

### 2.9. Entidad: proyecto_estado_arte_aspectos

**Descripción**: Aspectos clave del estado del arte de un proyecto.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `proyecto_id` (BIGINT, FK): Referencia a proyectos.id
- `aspecto` (TEXT): Texto del aspecto
- `orden` (INTEGER, DEFAULT 0): Orden de visualización
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización

**Índices**:
- PRIMARY KEY (`id`)
- FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE CASCADE
- INDEX (`proyecto_id`)

### 2.10. Entidad: proyecto_videos

**Descripción**: Videos asociados a un proyecto.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `proyecto_id` (BIGINT, FK): Referencia a proyectos.id
- `url` (VARCHAR(255)): URL o ruta del video
- `titulo` (VARCHAR(255), NULLABLE): Título del video
- `orden` (INTEGER, DEFAULT 0): Orden de visualización
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización

**Índices**:
- PRIMARY KEY (`id`)
- FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE CASCADE
- INDEX (`proyecto_id`)

### 2.11. Entidad: proyecto_galeria

**Descripción**: Imágenes de la galería de un proyecto.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `proyecto_id` (BIGINT, FK): Referencia a proyectos.id
- `imagen_url` (VARCHAR(255)): URL o ruta de la imagen
- `titulo` (VARCHAR(255), NULLABLE): Título de la imagen
- `descripcion` (TEXT, NULLABLE): Descripción de la imagen
- `orden` (INTEGER, DEFAULT 0): Orden de visualización
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización

**Índices**:
- PRIMARY KEY (`id`)
- FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE CASCADE
- INDEX (`proyecto_id`)

### 2.12. Entidad: proyecto_translations

**Descripción**: Traducciones de proyectos a otros idiomas.

**Atributos**:
- `id` (BIGINT, PK, AUTO_INCREMENT): Identificador único
- `proyecto_id` (BIGINT, FK): Referencia a proyectos.id
- `locale` (VARCHAR(2)): Código de idioma ('es', 'en')
- `titulo` (VARCHAR(255)): Título traducido
- `resumen` (TEXT, NULLABLE): Resumen traducido
- `objetivo_general` (TEXT, NULLABLE): Objetivo general traducido
- `hipotesis` (TEXT, NULLABLE): Hipótesis traducida
- `estado_arte_breve` (TEXT, NULLABLE): Estado del arte traducido
- `linea` (VARCHAR(255), NULLABLE): Línea traducida
- `created_at` (TIMESTAMP): Fecha de creación
- `updated_at` (TIMESTAMP): Fecha de última actualización

**Índices**:
- PRIMARY KEY (`id`)
- FOREIGN KEY (`proyecto_id`) REFERENCES `proyectos`(`id`) ON DELETE CASCADE
- UNIQUE (`proyecto_id`, `locale`): Una traducción por idioma por proyecto

### 2.13. Entidades de Traducción Adicionales

Similar a `proyecto_translations`, existen tablas para traducir:
- `proyecto_miembro_translations`: Traducciones de miembros
- `proyecto_objetivo_especifico_translations`: Traducciones de objetivos
- `proyecto_resultado_esperado_translations`: Traducciones de resultados
- `proyecto_hito_translations`: Traducciones de hitos
- `proyecto_estado_arte_aspecto_translations`: Traducciones de aspectos

**Estructura común**:
- `id` (PK)
- `[entidad]_id` (FK)
- `locale` (VARCHAR(2))
- Campos traducibles
- UNIQUE (`[entidad]_id`, `locale`)

## 3. Relaciones y Claves Foráneas

### 3.1. Relaciones Uno a Muchos

**proyectos → proyecto_miembros**
- Un proyecto tiene muchos miembros
- `proyecto_miembros.proyecto_id` → `proyectos.id`
- ON DELETE CASCADE

**proyectos → proyecto_objetivos_especificos**
- Un proyecto tiene muchos objetivos específicos
- `proyecto_objetivos_especificos.proyecto_id` → `proyectos.id`
- ON DELETE CASCADE

**proyectos → proyecto_resultados_esperados**
- Un proyecto tiene muchos resultados esperados
- `proyecto_resultados_esperados.proyecto_id` → `proyectos.id`
- ON DELETE CASCADE

**proyectos → proyecto_hitos**
- Un proyecto tiene muchos hitos
- `proyecto_hitos.proyecto_id` → `proyectos.id`
- ON DELETE CASCADE

**proyectos → proyecto_estado_arte_aspectos**
- Un proyecto tiene muchos aspectos del estado del arte
- `proyecto_estado_arte_aspectos.proyecto_id` → `proyectos.id`
- ON DELETE CASCADE

**proyectos → proyecto_videos**
- Un proyecto tiene muchos videos
- `proyecto_videos.proyecto_id` → `proyectos.id`
- ON DELETE CASCADE

**proyectos → proyecto_galeria**
- Un proyecto tiene muchas imágenes en galería
- `proyecto_galeria.proyecto_id` → `proyectos.id`
- ON DELETE CASCADE

**proyectos → proyecto_translations**
- Un proyecto tiene muchas traducciones (una por idioma)
- `proyecto_translations.proyecto_id` → `proyectos.id`
- ON DELETE CASCADE

**users → proyecto_miembros**
- Un usuario puede ser miembro de muchos proyectos
- `proyecto_miembros.user_id` → `users.id`
- ON DELETE CASCADE

### 3.2. Relaciones Muchos a Muchos

**proyectos ↔ ods**
- Un proyecto puede estar asociado con muchos ODS
- Un ODS puede estar asociado con muchos proyectos
- Tabla pivot: `proyecto_ods`
- `proyecto_ods.proyecto_id` → `proyectos.id`
- `proyecto_ods.ods_id` → `ods.id`
- ON DELETE CASCADE en ambas relaciones
- UNIQUE (`proyecto_id`, `ods_id`) para evitar duplicados

## 4. Normalización

### 4.1. Primera Forma Normal (1NF)

✅ **Cumplida**: Todas las tablas tienen claves primarias y no hay grupos repetitivos.

### 4.2. Segunda Forma Normal (2NF)

✅ **Cumplida**: Todos los atributos no clave dependen completamente de la clave primaria.

**Ejemplo**: En `proyecto_miembros`, todos los atributos (`rol`, `institucion`, etc.) dependen de la clave primaria `id`, no solo de `proyecto_id` o `user_id`.

### 4.3. Tercera Forma Normal (3NF)

✅ **Cumplida**: No hay dependencias transitivas.

**Ejemplo**: Los atributos de `proyecto_miembros` (`institucion`, `especialidad`, `bio`) son específicos de la relación proyecto-usuario, no dependen transitivamente de otros atributos.

### 4.4. Consideraciones de Desnormalización

**Traducciones separadas**: Las traducciones están en tablas separadas para mantener normalización y permitir múltiples idiomas sin duplicar toda la estructura.

**Campos duplicados en proyecto_miembros**: Los campos `institucion`, `especialidad` y `bio` pueden diferir del perfil del usuario (`users`) porque un usuario puede tener diferentes roles/información en diferentes proyectos. Esto es intencional y no viola normalización.

## 5. Integridad Referencial

### 5.1. Claves Foráneas

Todas las relaciones tienen claves foráneas definidas con:
- **ON DELETE CASCADE**: Cuando se elimina un proyecto, se eliminan automáticamente todos sus registros relacionados
- **ON DELETE CASCADE en users**: Cuando se elimina un usuario, se eliminan sus relaciones en proyectos

### 5.2. Soft Deletes

Las tablas principales (`users`, `proyectos`, `proyecto_miembros`) implementan soft deletes:
- `deleted_at` (TIMESTAMP, NULLABLE)
- Los registros no se eliminan físicamente
- Se mantiene la integridad referencial
- Permite restaurar datos

### 5.3. Restricciones de Unicidad

- `users.email`: UNIQUE
- `proyectos.slug`: UNIQUE
- `ods.nombre`: UNIQUE
- `proyecto_ods(proyecto_id, ods_id)`: UNIQUE (evita duplicados)
- `proyecto_translations(proyecto_id, locale)`: UNIQUE (una traducción por idioma)

## 6. Índices para Optimización

### 6.1. Índices de Búsqueda

- `proyectos.estado`: Para filtrar por estado
- `proyectos.linea`: Para filtrar por línea de investigación
- `users.role`: Para filtrar usuarios por rol
- `proyecto_miembros.rol`: Para filtrar miembros por rol

### 6.2. Índices de Relaciones

- Todas las claves foráneas tienen índices para optimizar JOINs
- `proyecto_id` en todas las tablas relacionadas
- `user_id` en `proyecto_miembros`

### 6.3. Índices de Soft Delete

- `deleted_at` en tablas con soft delete para optimizar consultas que excluyen eliminados

## 7. Consideraciones de Rendimiento

### 7.1. Consultas Frecuentes

- Listado de proyectos con relaciones: Usar `with()` para eager loading
- Búsqueda de proyectos: Índices en campos de búsqueda
- Filtrado: Índices en campos de filtro

### 7.2. Optimizaciones Futuras

- Considerar índices compuestos para búsquedas complejas
- Implementar caché para consultas frecuentes
- Considerar particionamiento para tablas muy grandes
