# Informe sobre Manejo de Archivos

## 1. Introducción

Este documento describe el sistema de manejo de archivos implementado en el sistema de gestión de proyectos de investigación. Incluye la carga, almacenamiento, organización y descarga de documentos, imágenes y videos asociados a los proyectos.

## 2. Tipos de Archivos Soportados

### 2.1. Imágenes

**Formatos Permitidos**:
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)

**Usos en el Sistema**:
- Imagen hero del proyecto
- Poster para video hero
- Galería de imágenes del proyecto
- Avatares de usuarios

**Límites**:
- Tamaño máximo: 5MB por imagen
- Validación de tipo MIME
- Validación de contenido real

### 2.2. Videos

**Formatos Permitidos**:
- MP4 (.mp4)
- WebM (.webm)
- OGG (.ogg)
- MOV (.mov)
- AVI (.avi)

**Usos en el Sistema**:
- Video hero del proyecto
- Videos adicionales del proyecto (mediante URLs)
- Integración con YouTube (ID de video)

**Límites**:
- Tamaño máximo: 100MB para videos hero
- Videos adicionales se almacenan como URLs (no archivos)

### 2.3. Documentos PDF

**Formato**:
- PDF (.pdf)

**Usos en el Sistema**:
- PDF resumen del proyecto
- PDF poster del proyecto

**Límites**:
- Tamaño máximo: 10MB por PDF
- Validación de tipo MIME

## 3. Carga de Archivos

### 3.1. Proceso de Carga

**Flujo Completo**:

```
1. Usuario selecciona archivo
   ↓
2. Validación en frontend (opcional, UX)
   ↓
3. Envío a servidor (multipart/form-data)
   ↓
4. Validación en backend (FormRequest)
   ↓
5. Generación de nombre único
   ↓
6. Almacenamiento en filesystem
   ↓
7. Guardado de ruta en base de datos
   ↓
8. Generación de URL pública
   ↓
9. Confirmación al usuario
```

### 3.2. Validación de Archivos

**En FormRequest**:

```php
// app/Http/Requests/Admin/StoreProyectoRequest.php
public function rules(): array
{
    return [
        'hero_image' => [
            'nullable',
            'image',
            'mimes:jpeg,png,jpg,gif',
            'max:5120', // 5MB en KB
        ],
        'hero_video' => [
            'nullable',
            'mimes:mp4,webm,ogg,mov,avi',
            'max:102400', // 100MB en KB
        ],
        'enlace_pdf_resumen' => [
            'nullable',
            'mimes:pdf',
            'max:10240', // 10MB en KB
        ],
        'galeria' => [
            'nullable',
            'array',
        ],
        'galeria.*' => [
            'image',
            'mimes:jpeg,png,jpg,gif',
            'max:5120',
        ],
    ];
}
```

**Validaciones Aplicadas**:
- Tipo de archivo (MIME)
- Extensión permitida
- Tamaño máximo
- Contenido real del archivo (no solo extensión)

### 3.3. Carga desde Frontend

**React + Inertia**:

```jsx
import { useForm } from '@inertiajs/react';

function CrearProyecto() {
    const { data, setData, post, progress } = useForm({
        titulo: '',
        hero_image: null,
    });

    const handleFileChange = (e) => {
        setData('hero_image', e.target.files[0]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/proyectos');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
            />
            {progress && (
                <div>Progreso: {progress.percentage}%</div>
            )}
            <button type="submit">Guardar</button>
        </form>
    );
}
```

### 3.4. Procesamiento en Backend

**En el Controlador**:

```php
// app/Http/Controllers/Admin/ProyectoController.php
public function store(StoreProyectoRequest $request)
{
    $heroImage = null;
    
    if ($request->hasFile('hero_image')) {
        $heroImage = $request->file('hero_image')
            ->store('proyectos/hero', 'public');
    }
    
    $proyecto = Proyecto::create([
        'titulo' => $request->titulo,
        'hero_image' => $heroImage,
        // ... más campos
    ]);
}
```

## 4. Almacenamiento

### 4.1. Sistema de Archivos

**Configuración**: `config/filesystems.php`

```php
'disks' => [
    'public' => [
        'driver' => 'local',
        'root' => storage_path('app/public'),
        'url' => env('APP_URL').'/storage',
        'visibility' => 'public',
    ],
],
```

**Ubicación Física**:
- `storage/app/public/` - Archivos públicos
- Enlace simbólico: `public/storage` → `storage/app/public`

### 4.2. Estructura de Carpetas

```
storage/app/public/
├── proyectos/
│   ├── hero/              # Imágenes y videos hero
│   │   ├── imagen1.jpg
│   │   └── video1.mp4
│   ├── pdfs/              # Documentos PDF
│   │   ├── resumen1.pdf
│   │   └── poster1.pdf
│   └── galeria/           # Imágenes de galería
│       ├── img1.jpg
│       └── img2.jpg
└── avatares/              # Avatares de usuarios
    └── avatar1.jpg
```

### 4.3. Generación de Nombres Únicos

**Laravel Storage**:

```php
$path = $request->file('hero_image')
    ->store('proyectos/hero', 'public');
// Resultado: proyectos/hero/abc123def456.jpg
```

**Características**:
- Nombres únicos generados automáticamente
- Previene conflictos de nombres
- Hash único para cada archivo
- Mantiene extensión original

### 4.4. Almacenamiento en Base de Datos

**Tabla `proyectos`**:

```php
// Campos relacionados con archivos
'hero_image' => 'proyectos/hero/abc123.jpg',
'hero_video' => 'proyectos/hero/def456.mp4',
'hero_poster' => 'proyectos/hero/ghi789.jpg',
'enlace_pdf_resumen' => 'proyectos/pdfs/resumen123.pdf',
'enlace_pdf_poster' => 'proyectos/pdfs/poster456.pdf',
```

**Tabla `proyecto_galeria`**:

```php
[
    'proyecto_id' => 1,
    'imagen_url' => 'proyectos/galeria/img1.jpg',
    'orden' => 0,
]
```

## 5. Organización de Archivos

### 5.1. Por Tipo de Contenido

**Hero Section**:
- `proyectos/hero/` - Imágenes, videos y posters hero

**Documentos**:
- `proyectos/pdfs/` - PDFs de resumen y poster

**Galería**:
- `proyectos/galeria/` - Múltiples imágenes del proyecto

**Avatares**:
- `avatares/` - Imágenes de perfil de usuarios

### 5.2. Por Proyecto

Aunque los archivos no están organizados por ID de proyecto en carpetas separadas, la relación se mantiene en la base de datos a través de:
- Campos directos en `proyectos` (hero_image, etc.)
- Tabla `proyecto_galeria` con `proyecto_id`

### 5.3. Metadatos

**Información Almacenada**:
- Ruta relativa en base de datos
- Tipo MIME (validado)
- Tamaño (validado)
- Fecha de carga (`created_at`)
- Relación con proyecto

## 6. Consulta y Visualización

### 6.1. Generación de URLs

**Método Storage::url()**:

```php
// En el Modelo o Controller
$proyecto->hero_image_url = Storage::url($proyecto->hero_image);
// Resultado: /storage/proyectos/hero/abc123.jpg
```

**En el Frontend**:

```jsx
// Props desde backend ya incluyen URLs
export default function Show({ proyecto }) {
    return (
        <div>
            {proyecto.hero_image_url && (
                <img src={proyecto.hero_image_url} alt={proyecto.titulo} />
            )}
        </div>
    );
}
```

### 6.2. Visualización de Imágenes

**Imagen Hero**:

```jsx
{proyecto.hero_image_url && (
    <img 
        src={proyecto.hero_image_url} 
        alt={proyecto.titulo}
        className="w-full h-64 object-cover"
    />
)}
```

**Galería**:

```jsx
{proyecto.galeria && proyecto.galeria.map((imagen, index) => (
    <img 
        key={imagen.id}
        src={imagen.url}
        alt={`Imagen ${index + 1}`}
    />
))}
```

### 6.3. Visualización de Videos

**Video Hero**:

```jsx
{proyecto.hero_video_url && (
    <video 
        src={proyecto.hero_video_url}
        controls
        poster={proyecto.hero_poster_url}
    />
)}

{proyecto.hero_youtube_id && (
    <iframe 
        src={`https://www.youtube.com/embed/${proyecto.hero_youtube_id}`}
        allowFullScreen
    />
)}
```

**Videos Adicionales**:

```jsx
{proyecto.videos && proyecto.videos.map(video => (
    <div key={video.id}>
        <a href={video.url} target="_blank">
            {video.titulo || 'Ver video'}
        </a>
    </div>
))}
```

### 6.4. Descarga de Documentos PDF

**Enlaces de Descarga**:

```jsx
{proyecto.enlace_pdf_resumen_url && (
    <a 
        href={proyecto.enlace_pdf_resumen_url}
        download
        className="btn-download"
    >
        Descargar PDF Resumen
    </a>
)}
```

**Visualización en Navegador**:

```jsx
<a 
    href={proyecto.enlace_pdf_resumen_url}
    target="_blank"
>
    Ver PDF Resumen
</a>
```

## 7. Eliminación de Archivos

### 7.1. Eliminación al Actualizar

**Reemplazar Archivo Existente**:

```php
public function update(UpdateProyectoRequest $request, $id)
{
    $proyecto = Proyecto::findOrFail($id);
    
    if ($request->hasFile('hero_image')) {
        // Eliminar archivo anterior
        if ($proyecto->hero_image && 
            Storage::disk('public')->exists($proyecto->hero_image)) {
            Storage::disk('public')->delete($proyecto->hero_image);
        }
        
        // Guardar nuevo archivo
        $proyecto->hero_image = $request->file('hero_image')
            ->store('proyectos/hero', 'public');
    }
    
    $proyecto->save();
}
```

### 7.2. Eliminación de Imágenes de Galería

**Eliminar Imagen Específica**:

```php
public function deleteGalleryImage($id, $imageId)
{
    $galeria = ProyectoGaleria::where('proyecto_id', $id)
        ->findOrFail($imageId);
    
    // Eliminar archivo físico
    if ($galeria->imagen_url && 
        Storage::disk('public')->exists($galeria->imagen_url)) {
        Storage::disk('public')->delete($galeria->imagen_url);
    }
    
    // Eliminar registro de BD
    $galeria->delete();
    
    return back()->with('success', 'Imagen eliminada');
}
```

### 7.3. Eliminación al Eliminar Proyecto

**Soft Delete**:
- Con soft delete, los archivos se mantienen
- Permite restaurar proyecto con archivos

**Hard Delete** (si se implementa):
- Eliminar todos los archivos asociados
- Eliminar registros de BD

## 8. Seguridad

### 8.1. Validación de Tipos

**Validación MIME**:
- Verifica tipo real del archivo
- No solo confía en extensión
- Previene uploads maliciosos

**Validación de Contenido**:
- Para imágenes: verifica que sea imagen válida
- Para PDFs: verifica que sea PDF válido

### 8.2. Límites de Tamaño

**Implementados**:
- Imágenes: 5MB máximo
- Videos: 100MB máximo
- PDFs: 10MB máximo

**Configuración PHP**:
- `upload_max_filesize` en php.ini
- `post_max_size` en php.ini
- `max_execution_time` para archivos grandes

### 8.3. Almacenamiento Seguro

**Ubicación**:
- Archivos fuera de `public/` directamente
- Acceso controlado mediante enlace simbólico
- URLs generadas por Laravel

**Permisos**:
- Archivos con permisos apropiados
- Directorios con permisos de escritura

### 8.4. Nombres de Archivo

**Características**:
- Nombres únicos generados
- No se usa nombre original del usuario
- Previene conflictos y problemas de seguridad

## 9. Optimizaciones

### 9.1. Lazy Loading

**Carga Diferida de Imágenes**:

```jsx
<img 
    src={imagen.url}
    loading="lazy"
    alt="Imagen"
/>
```

### 9.2. Compresión (Futuro)

**Recomendaciones**:
- Comprimir imágenes automáticamente
- Generar thumbnails
- Optimizar videos

### 9.3. CDN (Futuro)

**Para Producción**:
- Usar CDN para archivos estáticos
- Mejorar velocidad de carga
- Reducir carga del servidor

## 10. Manejo de Errores

### 10.1. Errores de Carga

**Validación**:

```php
try {
    $path = $request->file('hero_image')
        ->store('proyectos/hero', 'public');
} catch (\Exception $e) {
    return back()->withErrors([
        'hero_image' => 'Error al subir la imagen: ' . $e->getMessage()
    ]);
}
```

### 10.2. Archivos No Encontrados

**Verificación**:

```php
if ($proyecto->hero_image && 
    Storage::disk('public')->exists($proyecto->hero_image)) {
    $url = Storage::url($proyecto->hero_image);
} else {
    $url = null; // o imagen por defecto
}
```

## 11. Mejores Prácticas Implementadas

1. **Validación Múltiple**:
   - Frontend (UX)
   - Backend (Seguridad)

2. **Nombres Únicos**:
   - Generación automática
   - Previene conflictos

3. **Organización Clara**:
   - Carpetas por tipo
   - Estructura lógica

4. **Limpieza de Archivos**:
   - Eliminación al actualizar
   - Prevención de archivos huérfanos

5. **Seguridad**:
   - Validación de tipos
   - Límites de tamaño
   - Almacenamiento seguro

## 12. Recomendaciones Futuras

1. **Compresión Automática**:
   - Reducir tamaño de imágenes
   - Optimizar para web

2. **Thumbnails**:
   - Generar miniaturas automáticamente
   - Mejorar rendimiento

3. **Almacenamiento en la Nube**:
   - S3, Google Cloud Storage
   - Escalabilidad

4. **Progreso de Carga Visible**:
   - Barra de progreso
   - Mejor UX

5. **Validación de Virus**:
   - Escaneo de archivos
   - Mayor seguridad

## 13. Conclusión

El sistema de manejo de archivos implementado proporciona una solución robusta y segura para la carga, almacenamiento y gestión de documentos, imágenes y videos asociados a los proyectos. Las validaciones, organización y medidas de seguridad garantizan la integridad y disponibilidad de los archivos, mientras que la estructura clara facilita el mantenimiento y la escalabilidad del sistema.
