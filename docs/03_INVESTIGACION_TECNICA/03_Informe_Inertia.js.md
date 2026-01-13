# Informe sobre Inertia.js

## 1. Introducción

Inertia.js es un framework que permite construir aplicaciones de una sola página (SPA) modernas sin la complejidad de construir una API REST separada. Este documento describe cómo funciona Inertia.js en el contexto de este proyecto y su integración con Laravel y React.

## 2. ¿Qué es Inertia.js?

### 2.1. Concepto

Inertia.js es un "glue" o puente entre el backend de Laravel y el frontend de React. Permite construir aplicaciones que se sienten como SPAs pero sin necesidad de construir una API REST completa.

### 2.2. Principios Fundamentales

1. **No es una API**: Inertia no expone endpoints REST. Los controladores retornan páginas completas con datos.

2. **Comparte autenticación**: Usa las sesiones de Laravel directamente, no requiere tokens JWT ni OAuth.

3. **Sin recarga de página**: Proporciona experiencia SPA sin recargar la página completa.

4. **Props como datos**: Los datos se pasan como "props" a los componentes React.

## 3. Funcionamiento SPA (Single Page Application)

### 3.1. Experiencia de Usuario

**Características SPA**:
- Navegación sin recarga completa de página
- Transiciones suaves entre páginas
- Estado mantenido durante navegación
- URLs actualizadas en el navegador

**Diferencia con SPA Tradicional**:
- No requiere API REST separada
- Autenticación basada en sesiones
- Menos complejidad en el frontend
- Mejor SEO que SPA puro

### 3.2. Flujo de Navegación

```
Usuario hace click en link
    ↓
Inertia intercepta el click
    ↓
Envía request HTTP a Laravel
    ↓
Laravel procesa y retorna Inertia::render()
    ↓
Inertia convierte a JSON
    ↓
React actualiza componentes
    ↓
URL se actualiza sin recargar
```

### 3.3. Headers Especiales

Inertia.js agrega headers especiales a las requests:

```
X-Inertia: true
X-Inertia-Version: [hash]
X-Requested-With: XMLHttpRequest
```

Estos headers permiten a Laravel detectar que es una request de Inertia y responder apropiadamente.

## 4. Flujo de Vistas

### 4.1. Renderizado de Componentes

**En el Backend (Laravel)**:

```php
use Inertia\Inertia;

public function index()
{
    $proyectos = Proyecto::with('miembros')->get();
    
    return Inertia::render('Proyectos/Index', [
        'proyectos' => $proyectos,
    ]);
}
```

**En el Frontend (React)**:

```jsx
// resources/js/Pages/Proyectos/Index.jsx
export default function Index({ proyectos }) {
    return (
        <div>
            {proyectos.map(proyecto => (
                <div key={proyecto.id}>
                    {proyecto.titulo}
                </div>
            ))}
        </div>
    );
}
```

### 4.2. Estructura de Respuesta

Inertia retorna JSON con esta estructura:

```json
{
    "component": "Proyectos/Index",
    "props": {
        "proyectos": [...],
        "auth": {
            "user": {...}
        }
    },
    "url": "/proyectos",
    "version": "abc123"
}
```

### 4.3. Actualización de Componentes

1. Inertia recibe la respuesta JSON
2. Busca el componente React correspondiente
3. Pasa las props al componente
4. React actualiza el DOM
5. URL se actualiza en el navegador
6. **No hay recarga completa de página**

## 5. Navegación

### 5.1. Navegación con Links

**Componente Link de Inertia**:

```jsx
import { Link } from '@inertiajs/react';

<Link href="/proyectos/1">
    Ver Proyecto
</Link>
```

**Características**:
- Intercepta clicks automáticamente
- Previene recarga de página
- Muestra indicador de carga
- Actualiza URL

### 5.2. Navegación Programática

**Router de Inertia**:

```jsx
import { router } from '@inertiajs/react';

// Visitar URL
router.visit('/proyectos');

// GET request
router.get('/proyectos', { search: 'term' });

// POST request
router.post('/proyectos', data);

// PUT request
router.put('/proyectos/1', data);

// DELETE request
router.delete('/proyectos/1');
```

### 5.3. Opciones de Navegación

```jsx
router.get('/proyectos', { search: 'term' }, {
    preserveState: true,    // No resetea estado
    preserveScroll: true,    // Mantiene scroll
    only: ['proyectos'],     // Solo actualiza props específicas
    replace: true,           // Reemplaza en historial
});
```

## 6. Formularios

### 6.1. Hook useForm

**Uso Básico**:

```jsx
import { useForm } from '@inertiajs/react';

function CrearProyecto() {
    const { data, setData, post, processing, errors } = useForm({
        titulo: '',
        resumen: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/proyectos');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={data.titulo}
                onChange={e => setData('titulo', e.target.value)}
            />
            {errors.titulo && <div>{errors.titulo}</div>}
            <button disabled={processing}>Guardar</button>
        </form>
    );
}
```

### 6.2. Estados del Formulario

**Propiedades Disponibles**:
- `data`: Objeto con datos del formulario
- `setData`: Función para actualizar datos
- `processing`: Boolean, true mientras se envía
- `errors`: Objeto con errores de validación
- `progress`: Progreso de carga de archivos
- `reset()`: Resetea formulario
- `clearErrors()`: Limpia errores

### 6.3. Métodos HTTP

```jsx
const { post, put, patch, delete: destroy } = useForm({...});

// POST
post('/proyectos');

// PUT
put('/proyectos/1', data);

// PATCH
patch('/proyectos/1', data);

// DELETE
destroy('/proyectos/1');
```

### 6.4. Carga de Archivos

```jsx
const { data, setData, post, progress } = useForm({
    titulo: '',
    hero_image: null,
});

const handleFileChange = (e) => {
    setData('hero_image', e.target.files[0]);
};

// Mostrar progreso
{progress && (
    <div>Progreso: {progress.percentage}%</div>
)}
```

## 7. Manejo de Errores

### 7.1. Errores de Validación

**Backend retorna errores**:

```php
// En FormRequest, si falla validación
// Laravel automáticamente retorna errores
```

**Frontend muestra errores**:

```jsx
{errors.titulo && (
    <div className="error">{errors.titulo}</div>
)}
```

### 7.2. Callbacks de Error

```jsx
router.post('/proyectos', data, {
    onError: (errors) => {
        console.log('Errores:', errors);
    },
    onSuccess: () => {
        console.log('Éxito');
    },
});
```

## 8. Datos Compartidos

### 8.1. Middleware HandleInertiaRequests

**Compartir datos globales**:

```php
// app/Http/Middleware/HandleInertiaRequests.php
public function share(Request $request): array
{
    return [
        'auth' => [
            'user' => $request->user(),
        ],
        'flash' => [
            'message' => $request->session()->get('message'),
        ],
    ];
}
```

### 8.2. Uso en Componentes

**Datos disponibles automáticamente**:

```jsx
export default function Layout({ auth, flash }) {
    return (
        <div>
            {auth.user && <div>Hola, {auth.user.name}</div>}
            {flash.message && <div>{flash.message}</div>}
        </div>
    );
}
```

## 9. Redirecciones

### 9.1. Redirección después de Crear

**En el Controlador**:

```php
public function store(StoreProyectoRequest $request)
{
    $proyecto = Proyecto::create($request->validated());
    
    return redirect()->route('proyectos.index')
        ->with('success', 'Proyecto creado exitosamente');
}
```

**Inertia maneja automáticamente**:
- Convierte redirect en request Inertia
- Actualiza frontend sin recargar
- Muestra mensaje flash

### 9.2. Redirección con Datos

```php
return redirect()->back()->with('message', 'Guardado');
```

Los datos están disponibles en props del componente.

## 10. Optimizaciones

### 10.1. Preservar Estado

```jsx
router.get('/proyectos', { search: term }, {
    preserveState: true,  // No resetea estado del componente
    preserveScroll: true, // Mantiene posición de scroll
});
```

### 10.2. Actualización Parcial

```jsx
router.get('/proyectos', {}, {
    only: ['proyectos'], // Solo actualiza esta prop
});
```

### 10.3. Lazy Loading de Componentes

```jsx
// Cargar componente solo cuando sea necesario
const LazyComponent = lazy(() => import('./LazyComponent'));
```

## 11. Diferencias con API REST

| Aspecto | API REST | Inertia.js |
|---------|----------|------------|
| Autenticación | Tokens (JWT) | Sesiones |
| Respuesta | JSON puro | JSON con componente |
| Navegación | Manual | Automática |
| Estado | Cliente | Compartido |
| Complejidad | Alta | Media |
| Desarrollo | Más lento | Más rápido |
| SEO | Limitado | Mejor |

## 12. Ventajas de Inertia.js

1. **Menos Código**:
   - No necesitas construir API REST
   - Menos endpoints que mantener
   - Menos código de comunicación

2. **Más Seguro**:
   - Autenticación basada en sesiones
   - CSRF protection automático
   - No expone API pública

3. **Más Rápido de Desarrollar**:
   - Desarrollo más directo
   - Menos capas de abstracción
   - Menos decisiones de arquitectura

4. **Mejor SEO**:
   - Mejor que SPA puro
   - Contenido inicial renderizado
   - URLs reales

5. **Simplicidad**:
   - Menos complejidad que SPA tradicional
   - Más fácil de entender
   - Menos puntos de falla

## 13. Limitaciones

1. **No es SPA Puro**:
   - Algunas limitaciones de navegación
   - Estado global limitado
   - No funciona completamente offline

2. **Dependencia de Laravel**:
   - Backend debe ser Laravel
   - No funciona con otros frameworks fácilmente

3. **Estado Global**:
   - Manejo de estado global más limitado
   - No hay Redux/Vuex integrado

4. **Navegación**:
   - Algunas limitaciones vs SPA puro
   - No todas las características de SPA

## 14. Configuración en el Proyecto

### 14.1. Instalación

**Backend (Laravel)**:
```bash
composer require inertiajs/inertia-laravel
php artisan inertia:middleware
```

**Frontend (React)**:
```bash
npm install @inertiajs/react
```

### 14.2. Configuración

**app.jsx**:

```jsx
import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

createInertiaApp({
    resolve: name => {
        const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true });
        return pages[`./Pages/${name}.jsx`];
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});
```

## 15. Mejores Prácticas

1. **Usar Form Requests**:
   - Validación en backend
   - Errores automáticos en frontend

2. **Preservar Estado cuando Apropiado**:
   - Mejor UX
   - Menos recargas innecesarias

3. **Manejar Errores**:
   - Mostrar errores claramente
   - Feedback al usuario

4. **Optimizar Props**:
   - Solo enviar datos necesarios
   - Usar `only` para actualizaciones parciales

5. **Usar Layouts**:
   - Reutilizar estructura
   - Consistencia visual

## 16. Conclusión

Inertia.js proporciona una excelente solución para construir aplicaciones modernas que combinan las ventajas de SPAs con la simplicidad de aplicaciones tradicionales. En este proyecto, Inertia.js permite una comunicación fluida entre Laravel y React, facilitando el desarrollo y mantenimiento del sistema de gestión de proyectos de investigación.
