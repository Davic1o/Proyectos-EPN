# Documento de Flujo de Comunicación Frontend-Backend

## 1. Funcionamiento de Inertia.js

### 1.1. ¿Qué es Inertia.js?

Inertia.js es un framework que permite construir aplicaciones de una sola página (SPA) modernas sin la complejidad de construir una API REST separada. Actúa como un "glue" entre el backend de Laravel y el frontend de React.

### 1.2. Principios de Inertia.js

1. **No es una API**: Inertia no expone una API REST. En su lugar, los controladores de Laravel retornan páginas completas con datos.

2. **Comparte autenticación**: Usa las sesiones de Laravel directamente, no requiere tokens JWT ni OAuth.

3. **Sin recarga de página**: Aunque técnicamente no es un SPA puro, proporciona una experiencia similar sin recargar la página completa.

4. **Props como datos**: Los datos se pasan como "props" a los componentes React, similar a cómo funcionan las props normales.

### 1.3. Arquitectura de Inertia.js

```
┌─────────────────────────────────────────────────┐
│           React Component (Frontend)            │
│  - Recibe props del servidor                    │
│  - Renderiza UI                                 │
│  - Maneja interacciones del usuario             │
└─────────────────────────────────────────────────┘
                    ↕
            Inertia.js Bridge
                    ↕
┌─────────────────────────────────────────────────┐
│         Laravel Controller (Backend)             │
│  - Procesa lógica de negocio                   │
│  - Consulta base de datos                      │
│  - Retorna Inertia::render() con datos         │
└─────────────────────────────────────────────────┘
```

## 2. Flujo de Datos y Vistas

### 2.1. Flujo Básico de una Request

#### Paso 1: Interacción del Usuario

El usuario interactúa con un componente React:

```jsx
// En un componente React
import { router } from '@inertiajs/react';

function CrearProyecto() {
    const handleSubmit = (data) => {
        router.post('/proyectos', data);
    };
    
    return (
        <form onSubmit={handleSubmit}>
            {/* Formulario */}
        </form>
    );
}
```

#### Paso 2: Request HTTP

Inertia.js intercepta la request y la envía como una request HTTP normal, pero con headers especiales:

```
POST /proyectos HTTP/1.1
X-Inertia: true
X-Inertia-Version: [hash]
Content-Type: application/json
```

#### Paso 3: Procesamiento en Laravel

El request llega a la ruta y se procesa en el controlador:

```php
// routes/web.php
Route::post('/proyectos', [ProyectoController::class, 'store']);

// app/Http/Controllers/ProyectoController.php
public function store(StoreProyectoRequest $request)
{
    // Validar datos
    // Procesar lógica de negocio
    // Guardar en base de datos
    
    return Inertia::render('Proyectos/Index', [
        'proyectos' => Proyecto::all(),
        'message' => 'Proyecto creado exitosamente'
    ]);
}
```

#### Paso 4: Respuesta de Inertia

Inertia.js detecta que es una request de Inertia y retorna JSON en lugar de HTML:

```json
{
    "component": "Proyectos/Index",
    "props": {
        "proyectos": [...],
        "message": "Proyecto creado exitosamente"
    },
    "url": "/proyectos",
    "version": "[hash]"
}
```

#### Paso 5: Actualización del Frontend

Inertia.js recibe la respuesta y actualiza el componente React correspondiente:

```jsx
// Inertia automáticamente:
// 1. Busca el componente 'Proyectos/Index'
// 2. Pasa las props recibidas
// 3. Actualiza la URL en el navegador
// 4. NO recarga la página completa
```

### 2.2. Flujo de Navegación

#### Navegación con Links

```jsx
import { Link } from '@inertiajs/react';

<Link href="/proyectos/1">
    Ver Proyecto
</Link>
```

**Flujo**:
1. Usuario hace click en el link
2. Inertia intercepta el click
3. Envía request GET a `/proyectos/1`
4. Backend retorna datos
5. Frontend actualiza sin recargar

#### Navegación Programática

```jsx
import { router } from '@inertiajs/react';

router.visit('/proyectos');
router.get('/proyectos');
router.post('/proyectos', data);
router.put('/proyectos/1', data);
router.delete('/proyectos/1');
```

### 2.3. Flujo de Formularios

#### Envío de Formulario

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

**Flujo**:
1. Usuario completa formulario
2. `post()` envía datos a `/proyectos`
3. Backend valida y procesa
4. Si hay errores, retorna con `errors` en props
5. Si es exitoso, redirige a otra página

### 2.4. Flujo de Datos en Listados

#### Carga Inicial

```php
// Controller
public function index(Request $request)
{
    $proyectos = Proyecto::with('miembros', 'ods')
        ->paginate(15);
    
    return Inertia::render('Proyectos/Index', [
        'proyectos' => $proyectos
    ]);
}
```

```jsx
// Componente React
export default function Index({ proyectos }) {
    return (
        <div>
            {proyectos.data.map(proyecto => (
                <div key={proyecto.id}>
                    {proyecto.titulo}
                </div>
            ))}
        </div>
    );
}
```

#### Búsqueda y Filtrado

```jsx
import { router } from '@inertiajs/react';

function handleSearch(searchTerm) {
    router.get('/proyectos', { search: searchTerm }, {
        preserveState: true,
        preserveScroll: true,
    });
}
```

**Flujo**:
1. Usuario ingresa término de búsqueda
2. `router.get()` envía request con parámetros
3. Backend filtra resultados
4. Frontend actualiza lista sin recargar

## 3. Manejo de Estados

### 3.1. Estados de Carga

Inertia proporciona estados de carga automáticos:

```jsx
import { router } from '@inertiajs/react';

router.post('/proyectos', data, {
    onStart: () => console.log('Iniciando...'),
    onProgress: () => console.log('En progreso...'),
    onFinish: () => console.log('Terminado'),
    onSuccess: () => console.log('Éxito'),
    onError: () => console.log('Error'),
});
```

### 3.2. Estados en Formularios

```jsx
const { processing, errors } = useForm({...});

// processing: true mientras se envía
// errors: objeto con errores de validación
```

## 4. Comunicación con Archivos

### 4.1. Carga de Archivos

```jsx
const { data, setData, post } = useForm({
    titulo: '',
    hero_image: null,
});

const handleFileChange = (e) => {
    setData('hero_image', e.target.files[0]);
};

// Al enviar, Inertia automáticamente envía como multipart/form-data
post('/proyectos');
```

**Backend**:
```php
public function store(Request $request)
{
    if ($request->hasFile('hero_image')) {
        $path = $request->file('hero_image')
            ->store('proyectos/hero', 'public');
        // Guardar $path en BD
    }
}
```

### 4.2. Progreso de Carga

```jsx
const { progress } = useForm({...});

{progress && (
    <div>Progreso: {progress.percentage}%</div>
)}
```

## 5. Redirecciones

### 5.1. Redirección después de Crear

```php
public function store(StoreProyectoRequest $request)
{
    $proyecto = Proyecto::create($request->validated());
    
    return redirect()->route('proyectos.show', $proyecto)
        ->with('success', 'Proyecto creado exitosamente');
}
```

Inertia maneja la redirección automáticamente y actualiza el frontend.

### 5.2. Redirección con Datos

```php
return redirect()->back()->with('message', 'Guardado');
```

Los datos están disponibles en props del componente.

## 6. Manejo de Errores

### 6.1. Errores de Validación

```php
// En FormRequest
public function rules()
{
    return [
        'titulo' => 'required|string|max:255',
    ];
}
```

```jsx
// En componente
{errors.titulo && (
    <div className="error">{errors.titulo}</div>
)}
```

### 6.2. Errores del Servidor

```jsx
import { router } from '@inertiajs/react';

router.post('/proyectos', data, {
    onError: (errors) => {
        console.log('Errores:', errors);
    }
});
```

## 7. Compartir Datos Globales

### 7.1. Middleware de Inertia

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

Estos datos están disponibles en todos los componentes React como props.

## 8. Optimizaciones

### 8.1. Preservar Estado

```jsx
router.get('/proyectos', { search: term }, {
    preserveState: true,  // No resetea el estado del componente
    preserveScroll: true,  // Mantiene posición de scroll
});
```

### 8.2. Lazy Loading de Componentes

```jsx
// Cargar componente solo cuando sea necesario
const LazyComponent = lazy(() => import('./LazyComponent'));
```

## 9. Diferencias con API REST Tradicional

| Aspecto | API REST | Inertia.js |
|---------|----------|------------|
| Autenticación | Tokens (JWT) | Sesiones |
| Respuesta | JSON puro | JSON con componente |
| Navegación | Manual | Automática |
| Estado | Cliente | Compartido |
| Complejidad | Alta | Media |
| Desarrollo | Más lento | Más rápido |

## 10. Ventajas de este Enfoque

1. **Menos código**: No necesitas construir API REST
2. **Más seguro**: Autenticación basada en sesiones
3. **Más rápido**: Desarrollo más rápido
4. **Mejor SEO**: Mejor que SPA puro
5. **Simplicidad**: Menos complejidad que SPA tradicional
