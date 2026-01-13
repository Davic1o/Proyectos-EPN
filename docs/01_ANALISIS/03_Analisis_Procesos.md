# Documento de Análisis de Procesos

## 1. Flujo de Creación y Administración de Proyectos

### 1.1. Proceso de Creación de Proyecto

**Actores involucrados**: Administrador, Investigador, Usuario Autenticado

**Descripción del proceso**:

1. **Inicio del proceso**:
   - Usuario autenticado accede a la opción "Crear Proyecto"
   - Sistema verifica permisos del usuario

2. **Completar información básica**:
   - Usuario ingresa:
     - Título del proyecto
     - Slug (generado automáticamente si no se proporciona)
     - Período de ejecución
     - Estado (Propuesta, En ejecución, Finalizado)
     - Línea de investigación
     - Resumen
     - Objetivo general
     - Hipótesis
     - Estado del arte (breve)

3. **Configuración de contenido hero**:
   - Carga de imagen hero (opcional)
   - Carga de video hero (opcional)
   - Carga de poster para video (opcional)
   - Ingreso de ID de YouTube (opcional)

4. **Gestión de enlaces**:
   - Enlace a sitio web del proyecto (opcional)
   - Carga de PDF resumen (opcional)
   - Carga de PDF poster (opcional)
   - Enlace a repositorio (opcional)

5. **Definición de objetivos y resultados**:
   - Agregar objetivos específicos (múltiples)
   - Agregar resultados esperados (múltiples)
   - Agregar aspectos clave del estado del arte (múltiples)

6. **Asignación de miembros del equipo**:
   - Seleccionar usuarios del sistema
   - Asignar rol a cada miembro:
     - Director
     - Co-Director
     - Colaborador Interno
     - Colaborador Externo
   - Completar información del miembro:
     - Institución
     - Especialidad
     - Biografía
   - Definir orden de visualización

7. **Asociación con ODS**:
   - Seleccionar uno o más Objetivos de Desarrollo Sostenible relacionados

8. **Carga de contenido multimedia**:
   - Subir imágenes a la galería (múltiples)
   - Subir videos del proyecto (múltiples)

9. **Validación y guardado**:
   - Sistema valida todos los campos requeridos
   - Sistema genera slug único si no se proporcionó
   - Sistema almacena archivos en el sistema de archivos
   - Sistema crea registros en base de datos
   - Sistema crea relaciones entre entidades

10. **Confirmación**:
    - Sistema muestra mensaje de éxito
    - Usuario es redirigido al listado de proyectos o al detalle del proyecto creado

**Diagrama de flujo**:

```
[Inicio] → [Verificar Autenticación] → [Formulario de Creación]
    ↓
[Completar Información Básica]
    ↓
[Configurar Hero Section]
    ↓
[Agregar Enlaces]
    ↓
[Definir Objetivos y Resultados]
    ↓
[Asignar Miembros]
    ↓
[Asociar ODS]
    ↓
[Cargar Multimedia]
    ↓
[Validar Datos] → [¿Válido?] → No → [Mostrar Errores] → [Corregir]
    ↓ Sí
[Guardar en BD]
    ↓
[Almacenar Archivos]
    ↓
[Crear Relaciones]
    ↓
[Mostrar Confirmación]
    ↓
[Fin]
```

### 1.2. Proceso de Edición de Proyecto

**Actores involucrados**: Administrador, Investigador (si es miembro)

**Descripción del proceso**:

1. **Acceso al proyecto**:
   - Usuario navega al listado de proyectos
   - Selecciona el proyecto a editar
   - Sistema verifica permisos:
     - Administrador: puede editar cualquier proyecto
     - Investigador: solo puede editar proyectos en los que participa

2. **Carga de datos existentes**:
   - Sistema carga toda la información del proyecto
   - Sistema carga relaciones (miembros, ODS, objetivos, etc.)
   - Sistema prepara formulario con datos actuales

3. **Modificación de información**:
   - Usuario modifica campos necesarios
   - Usuario puede agregar o eliminar:
     - Objetivos específicos
     - Resultados esperados
     - Aspectos del estado del arte
     - Miembros del equipo
     - Imágenes de galería
     - Videos

4. **Actualización de archivos**:
   - Usuario puede reemplazar archivos existentes
   - Usuario puede agregar nuevos archivos
   - Sistema mantiene archivos no modificados

5. **Validación y actualización**:
   - Sistema valida cambios
   - Sistema actualiza registros en base de datos
   - Sistema gestiona archivos nuevos/eliminados
   - Sistema actualiza traducciones si aplica

6. **Confirmación**:
   - Sistema muestra mensaje de éxito
   - Usuario es redirigido al detalle del proyecto

### 1.3. Proceso de Eliminación de Proyecto

**Actores involucrados**: Solo Administrador

**Descripción del proceso**:

1. **Solicitud de eliminación**:
   - Administrador accede al proyecto
   - Selecciona opción "Eliminar"
   - Sistema solicita confirmación

2. **Eliminación lógica (Soft Delete)**:
   - Sistema marca el proyecto como eliminado
   - Proyecto ya no aparece en listados públicos
   - Datos se mantienen en base de datos
   - Archivos se mantienen en almacenamiento

3. **Confirmación**:
   - Sistema muestra mensaje de confirmación
   - Administrador es redirigido al listado de proyectos

## 2. Proceso de Carga, Organización y Consulta de Documentos y Videos

### 2.1. Proceso de Carga de Documentos

**Tipos de documentos soportados**:
- PDFs (resumen, poster)
- Imágenes (hero, galería)
- Videos (hero, videos del proyecto)

**Descripción del proceso**:

1. **Selección de archivo**:
   - Usuario selecciona archivo desde su dispositivo
   - Sistema valida tipo de archivo
   - Sistema valida tamaño de archivo

2. **Validación**:
   - Tipo de archivo permitido
   - Tamaño dentro de límites
   - Si es imagen: validar dimensiones (opcional)

3. **Procesamiento**:
   - Sistema genera nombre único para el archivo
   - Sistema determina ruta de almacenamiento según tipo:
     - `proyectos/hero/` para imágenes y videos hero
     - `proyectos/pdfs/` para documentos PDF
     - `proyectos/galeria/` para imágenes de galería
     - `proyectos/videos/` para videos del proyecto

4. **Almacenamiento**:
   - Archivo se guarda en sistema de archivos (storage/app/public)
   - Ruta relativa se guarda en base de datos
   - Sistema genera URL pública para acceso

5. **Asociación con proyecto**:
   - Sistema crea registro en tabla correspondiente:
     - `proyectos` (para hero_image, hero_video, hero_poster, enlace_pdf_*)
     - `proyecto_galeria` (para imágenes de galería)
     - `proyecto_videos` (para videos del proyecto)

6. **Confirmación**:
   - Sistema muestra preview del archivo (si aplica)
   - Archivo queda disponible para visualización/descarga

**Diagrama de flujo**:

```
[Seleccionar Archivo] → [Validar Tipo] → ¿Válido? → No → [Error]
    ↓ Sí
[Validar Tamaño] → ¿Válido? → No → [Error]
    ↓ Sí
[Generar Nombre Único]
    ↓
[Determinar Ruta]
    ↓
[Guardar en Storage]
    ↓
[Crear Registro en BD]
    ↓
[Generar URL Pública]
    ↓
[Mostrar Preview]
    ↓
[Fin]
```

### 2.2. Proceso de Organización de Documentos

**Estructura de organización**:

1. **Por tipo de contenido**:
   - Hero section: imagen, video, poster
   - Documentos: PDF resumen, PDF poster
   - Galería: múltiples imágenes
   - Videos: múltiples videos del proyecto

2. **Por proyecto**:
   - Cada proyecto tiene su propia estructura de archivos
   - Archivos organizados en carpetas por tipo

3. **Metadatos**:
   - Cada archivo tiene asociado:
     - Nombre original
     - Ruta de almacenamiento
     - Tipo MIME
     - Tamaño
     - Fecha de carga
     - Relación con proyecto

### 2.3. Proceso de Consulta de Documentos y Videos

**Para usuarios autenticados**:

1. **Acceso al proyecto**:
   - Usuario navega al detalle del proyecto
   - Sistema carga toda la información del proyecto

2. **Visualización de contenido hero**:
   - Sistema muestra imagen hero o video hero
   - Si hay video de YouTube, se muestra embed
   - Sistema muestra poster si está disponible

3. **Acceso a documentos PDF**:
   - Sistema muestra enlaces a PDFs
   - Usuario puede descargar o visualizar en navegador

4. **Navegación de galería**:
   - Sistema muestra grid de imágenes
   - Usuario puede hacer click para ver en tamaño completo
   - Sistema permite navegación entre imágenes

5. **Reproducción de videos**:
   - Sistema muestra lista de videos del proyecto
   - Usuario puede reproducir videos
   - Sistema muestra información de cada video

**Para usuarios públicos**:
- No tienen acceso a la consulta de proyectos (requiere autenticación)

### 2.4. Proceso de Eliminación de Archivos

1. **Solicitud de eliminación**:
   - Usuario con permisos selecciona archivo a eliminar
   - Sistema solicita confirmación

2. **Eliminación**:
   - Sistema elimina registro de base de datos
   - Sistema elimina archivo físico del storage
   - Sistema actualiza interfaz

3. **Confirmación**:
   - Sistema muestra mensaje de confirmación
   - Archivo ya no está disponible

## 3. Proceso de Gestión de Miembros del Equipo

### 3.1. Agregar Miembro a Proyecto

1. **Selección de usuario**:
   - Sistema muestra lista de usuarios disponibles (Administradores e Investigadores)
   - Usuario selecciona miembro a agregar

2. **Asignación de rol**:
   - Usuario selecciona rol:
     - Director
     - Co-Director
     - Colaborador Interno
     - Colaborador Externo

3. **Información adicional**:
   - Usuario completa (opcional):
     - Institución
     - Especialidad
     - Biografía

4. **Orden de visualización**:
   - Usuario define orden de aparición del miembro

5. **Guardado**:
   - Sistema crea registro en `proyecto_miembros`
   - Miembro queda asociado al proyecto

### 3.2. Editar Información de Miembro

**Para Investigadores**:
- Pueden editar su propia información en proyectos donde participan
- Pueden modificar: institución, especialidad, bio

**Para Administradores**:
- Pueden editar información de cualquier miembro
- Pueden modificar: rol, institución, especialidad, bio, orden

### 3.3. Eliminar Miembro de Proyecto

1. **Solicitud**:
   - Administrador selecciona miembro a eliminar
   - Sistema solicita confirmación

2. **Eliminación**:
   - Sistema realiza soft delete del registro
   - Miembro ya no aparece en el equipo del proyecto

## 4. Proceso de Búsqueda y Filtrado de Proyectos

### 4.1. Búsqueda por Texto

1. **Ingreso de término de búsqueda**:
   - Usuario ingresa texto en campo de búsqueda
   - Sistema busca en:
     - Título
     - Resumen
     - Línea de investigación

2. **Resultados**:
   - Sistema muestra proyectos que coinciden
   - Resultados paginados

### 4.2. Filtrado por Estado

1. **Selección de filtro**:
   - Usuario selecciona estado:
     - En ejecución
     - Propuesta
     - Finalizado

2. **Aplicación de filtro**:
   - Sistema filtra proyectos según estado seleccionado
   - Sistema muestra resultados

### 4.3. Filtrado por Línea de Investigación

1. **Selección de línea**:
   - Usuario selecciona línea de investigación
   - Sistema muestra proyectos de esa línea

## 5. Proceso de Traducción Automática

### 5.1. Generación de Traducciones

1. **Creación/Edición de proyecto**:
   - Usuario crea o edita proyecto en español

2. **Generación automática**:
   - Sistema detecta contenido nuevo o modificado
   - Sistema utiliza servicio de traducción (Google Cloud Translate)
   - Sistema genera traducciones a inglés

3. **Almacenamiento**:
   - Traducciones se guardan en tablas `*_translations`
   - Sistema asocia traducción con locale 'en'

4. **Visualización**:
   - Usuario puede cambiar idioma de visualización
   - Sistema muestra contenido traducido si está disponible
   - Sistema hace fallback a español si no hay traducción
