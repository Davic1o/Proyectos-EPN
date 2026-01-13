# Diagrama Entidad-Relación (DER)

## 1. Diagrama Textual

```
┌─────────────────────────────────────────────────────────────────┐
│                         USERS                                   │
├─────────────────────────────────────────────────────────────────┤
│ PK  id                    BIGINT                                │
│     name                  VARCHAR(255)                           │
│     email                 VARCHAR(255) UNIQUE                    │
│     password              VARCHAR(255)                           │
│     role                  ENUM                                   │
│     avatar                VARCHAR(255) NULLABLE                  │
│     institucion           VARCHAR(255) NULLABLE                  │
│     especialidad          VARCHAR(255) NULLABLE                  │
│     bio                   TEXT NULLABLE                         │
│     email_verified_at     TIMESTAMP NULLABLE                    │
│     remember_token        VARCHAR(100) NULLABLE                 │
│     created_at            TIMESTAMP                              │
│     updated_at            TIMESTAMP                              │
│     deleted_at            TIMESTAMP NULLABLE                    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 1
                              │
                              │ *
                    ┌─────────▼──────────┐
                    │ PROYECTO_MIEMBROS  │
                    ├────────────────────┤
                    │ PK  id             │
                    │ FK  proyecto_id    │──────┐
                    │ FK  user_id        │      │
                    │     rol            │      │
                    │     institucion    │      │
                    │     especialidad   │      │
                    │     bio            │      │
                    │     orden          │      │
                    │     created_at     │      │
                    │     updated_at     │      │
                    │     deleted_at     │      │
                    └────────────────────┘      │
                                                 │
                                                 │ *
                    ┌───────────────────────────▼────────────┐
                    │            PROYECTOS                    │
                    ├────────────────────────────────────────┤
                    │ PK  id                                 │
                    │     slug                UNIQUE         │
                    │     titulo                            │
                    │     periodo            NULLABLE        │
                    │     estado             ENUM            │
                    │     linea              NULLABLE        │
                    │     resumen            NULLABLE        │
                    │     objetivo_general    NULLABLE        │
                    │     hipotesis          NULLABLE        │
                    │     estado_arte_breve  NULLABLE        │
                    │     hero_image         NULLABLE        │
                    │     hero_video         NULLABLE        │
                    │     hero_poster        NULLABLE        │
                    │     hero_youtube_id    NULLABLE        │
                    │     enlace_web         NULLABLE        │
                    │     enlace_pdf_resumen NULLABLE        │
                    │     enlace_pdf_poster  NULLABLE        │
                    │     enlace_repo        NULLABLE        │
                    │     created_at                         │
                    │     updated_at                         │
                    │     deleted_at         NULLABLE        │
                    └────────────────────────────────────────┘
                              │
                    ┌──────────┼──────────┬──────────┬──────────┬──────────┬──────────┬──────────┐
                    │          │          │          │          │          │          │          │
                    │ *        │ *        │ *        │ *        │ *        │ *        │ *        │
        ┌───────────▼─┐  ┌─────▼─────┐  ┌──────────▼──────────┐  ┌───────▼───────┐  ┌─────────▼──────────┐
        │ PROYECTO    │  │ PROYECTO  │  │ PROYECTO_OBJETIVOS  │  │ PROYECTO_     │  │ PROYECTO_ESTADO_   │
        │ TRANSLATIONS│  │ HITOS     │  │ ESPECIFICOS         │  │ RESULTADOS_    │  │ ARTE_ASPECTOS      │
        ├─────────────┤  ├───────────┤  ├─────────────────────┤  │ ESPERADOS     │  ├────────────────────┤
        │ PK  id      │  │ PK  id    │  │ PK  id              │  ├───────────────┤  │ PK  id              │
        │ FK proyecto_│  │ FK proyecto│ │ FK proyecto_id      │  │ PK  id        │  │ FK proyecto_id      │
        │    _id      │  │    _id     │ │     objetivo        │  │ FK proyecto_id│  │     aspecto        │
        │     locale  │  │     fecha  │ │     orden           │  │     resultado │  │     orden          │
        │     titulo  │  │     hito  │ │     created_at      │  │     orden     │  │     created_at     │
        │     resumen │  │ completado│ │     updated_at      │  │     created_at│  │     updated_at     │
        │     ...     │  │     orden │ │                     │  │     updated_at│  │                    │
        │     ...     │  │     ...   │ │                     │  │               │  │                    │
        └─────────────┘  └───────────┘ └─────────────────────┘  └───────────────┘  └────────────────────┘
                              │
                              │ *
                    ┌─────────▼──────────┐
                    │ PROYECTO_VIDEOS    │
                    ├────────────────────┤
                    │ PK  id             │
                    │ FK  proyecto_id    │
                    │     url            │
                    │     titulo         │
                    │     orden          │
                    │     ...            │
                    └────────────────────┘
                              │
                              │ *
                    ┌─────────▼──────────┐
                    │ PROYECTO_GALERIA   │
                    ├────────────────────┤
                    │ PK  id             │
                    │ FK  proyecto_id    │
                    │     imagen_url     │
                    │     titulo         │
                    │     descripcion    │
                    │     orden          │
                    │     ...            │
                    └────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                         ODS                                     │
├─────────────────────────────────────────────────────────────────┤
│ PK  id                    BIGINT                                │
│     nombre                VARCHAR(255) UNIQUE                    │
│     codigo                VARCHAR(255) NULLABLE                  │
│     descripcion           TEXT NULLABLE                         │
│     icono                 VARCHAR(255) NULLABLE                 │
│     created_at            TIMESTAMP                              │
│     updated_at            TIMESTAMP                              │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ *
                    ┌─────────▼──────────┐
                    │ PROYECTO_ODS       │
                    │ (Tabla Pivot)      │
                    ├────────────────────┤
                    │ PK  id             │
                    │ FK  proyecto_id    │──────┐
                    │ FK  ods_id         │      │
                    │ UNIQUE(proyecto_id,│      │
                    │        ods_id)     │      │
                    │     created_at     │      │
                    │     updated_at     │      │
                    └────────────────────┘      │
                                                 │
                                                 │ *
                    ┌───────────────────────────▼────────────┐
                    │            PROYECTOS                    │
                    │     (Relación Muchos a Muchos)          │
                    └─────────────────────────────────────────┘
```

## 2. Descripción de Relaciones

### 2.1. Relación Users ↔ Proyecto_Miembros ↔ Proyectos

**Tipo**: Muchos a Muchos a través de tabla intermedia

**Cardinalidad**:
- Un Usuario puede ser miembro de muchos Proyectos (1:N)
- Un Proyecto puede tener muchos Usuarios como miembros (1:N)
- Relación implementada a través de `proyecto_miembros`

**Atributos de la relación**:
- `rol`: Rol del usuario en el proyecto
- `institucion`: Institución específica para este proyecto
- `especialidad`: Especialidad en este proyecto
- `bio`: Biografía en este proyecto
- `orden`: Orden de visualización

### 2.2. Relación Proyectos → Proyecto_Objetivos_Especificos

**Tipo**: Uno a Muchos

**Cardinalidad**:
- Un Proyecto tiene muchos Objetivos Específicos (1:N)
- Un Objetivo Específico pertenece a un solo Proyecto (N:1)

### 2.3. Relación Proyectos → Proyecto_Resultados_Esperados

**Tipo**: Uno a Muchos

**Cardinalidad**:
- Un Proyecto tiene muchos Resultados Esperados (1:N)
- Un Resultado Esperado pertenece a un solo Proyecto (N:1)

### 2.4. Relación Proyectos → Proyecto_Hitos

**Tipo**: Uno a Muchos

**Cardinalidad**:
- Un Proyecto tiene muchos Hitos (1:N)
- Un Hito pertenece a un solo Proyecto (N:1)

### 2.5. Relación Proyectos → Proyecto_Estado_Arte_Aspectos

**Tipo**: Uno a Muchos

**Cardinalidad**:
- Un Proyecto tiene muchos Aspectos del Estado del Arte (1:N)
- Un Aspecto pertenece a un solo Proyecto (N:1)

### 2.6. Relación Proyectos → Proyecto_Videos

**Tipo**: Uno a Muchos

**Cardinalidad**:
- Un Proyecto tiene muchos Videos (1:N)
- Un Video pertenece a un solo Proyecto (N:1)

### 2.7. Relación Proyectos → Proyecto_Galeria

**Tipo**: Uno a Muchos

**Cardinalidad**:
- Un Proyecto tiene muchas Imágenes en Galería (1:N)
- Una Imagen pertenece a un solo Proyecto (N:1)

### 2.8. Relación Proyectos ↔ ODS

**Tipo**: Muchos a Muchos

**Cardinalidad**:
- Un Proyecto puede estar asociado con muchos ODS (1:N)
- Un ODS puede estar asociado con muchos Proyectos (1:N)
- Relación implementada a través de `proyecto_ods` (tabla pivot)

### 2.9. Relación Proyectos → Proyecto_Translations

**Tipo**: Uno a Muchos

**Cardinalidad**:
- Un Proyecto tiene muchas Traducciones (una por idioma) (1:N)
- Una Traducción pertenece a un solo Proyecto (N:1)
- Restricción: UNIQUE(proyecto_id, locale) - una traducción por idioma

## 3. Notación del Diagrama

### 3.1. Símbolos Utilizados

- **PK**: Primary Key (Clave Primaria)
- **FK**: Foreign Key (Clave Foránea)
- **1**: Uno
- ***: Muchos
- **│**: Línea de relación
- **┌─┐**: Entidad/Tabla
- **UNIQUE**: Restricción de unicidad
- **NULLABLE**: Campo opcional

### 3.2. Tipos de Relaciones

- **1:1** (Uno a Uno): No aplica en este modelo
- **1:N** (Uno a Muchos): La mayoría de relaciones
- **N:M** (Muchos a Muchos): Proyectos ↔ ODS, Users ↔ Proyectos (a través de proyecto_miembros)

## 4. Reglas de Negocio Reflejadas en el Modelo

### 4.1. Unicidad

- Un usuario no puede tener el mismo email que otro
- Un proyecto no puede tener el mismo slug que otro
- Un proyecto no puede tener la misma asociación ODS duplicada
- Un proyecto no puede tener múltiples traducciones al mismo idioma

### 4.2. Integridad Referencial

- No se puede eliminar un proyecto si tiene miembros (CASCADE elimina miembros)
- No se puede eliminar un usuario si es miembro de proyectos (CASCADE elimina relaciones)
- No se puede eliminar un ODS si está asociado a proyectos (CASCADE elimina asociaciones)

### 4.3. Soft Deletes

- Los proyectos eliminados se marcan con `deleted_at` pero no se eliminan físicamente
- Los usuarios eliminados se marcan con `deleted_at` pero no se eliminan físicamente
- Permite restaurar datos y mantener integridad referencial

## 5. Consideraciones de Diseño

### 5.1. Separación de Traducciones

Las traducciones están en tablas separadas para:
- Mantener normalización
- Permitir agregar nuevos idiomas sin modificar estructura principal
- Facilitar consultas por idioma

### 5.2. Información Duplicada en Proyecto_Miembros

Los campos `institucion`, `especialidad` y `bio` en `proyecto_miembros` pueden diferir de `users` porque:
- Un usuario puede tener diferentes roles en diferentes proyectos
- La información puede ser específica del contexto del proyecto
- Permite flexibilidad sin violar normalización

### 5.3. Ordenamiento

Muchas entidades tienen campo `orden` para:
- Controlar orden de visualización
- Permitir reorganización sin afectar IDs
- Facilitar presentación consistente
