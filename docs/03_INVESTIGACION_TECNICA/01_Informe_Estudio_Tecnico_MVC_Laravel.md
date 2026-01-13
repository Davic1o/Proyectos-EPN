# Informe de Estudio Técnico - Estructura MVC de Laravel

## 1. Introducción

Este documento describe la estructura MVC (Modelo-Vista-Controlador) implementada en Laravel para el sistema de gestión de proyectos de investigación. Laravel sigue el patrón MVC de manera adaptada, especialmente con el uso de Inertia.js para la capa de vista.

## 2. Estructura MVC en Laravel

### 2.1. Modelo (Models)

**Ubicación**: `app/Models/`

**Responsabilidades**:
- Representar entidades de la base de datos
- Definir relaciones entre entidades
- Lógica de acceso a datos
- Validaciones a nivel de modelo
- Eventos y observadores

**Ejemplo de Modelo**:

```php
// app/Models/Proyecto.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Proyecto extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'titulo',
        'slug',
        'periodo',
        'estado',
        // ... más campos
    ];

    // Relaciones
    public function miembros()
    {
        return $this->hasMany(ProyectoMiembro::class);
    }

    public function ods()
    {
        return $this->belongsToMany(Ods::class);
    }
}
```

**Características de los Modelos en este Proyecto**:

1. **Soft Deletes**: Implementado en modelos principales (`Proyecto`, `User`)
   - Permite eliminación lógica sin perder datos
   - Campo `deleted_at` en base de datos

2. **Relaciones Eloquent**:
   - `hasMany`: Un proyecto tiene muchos miembros
   - `belongsToMany`: Relación muchos a muchos (proyectos ↔ ODS)
   - `hasOne`: Relaciones uno a uno

3. **Fillable/Guarded**: Control de asignación masiva
   - `$fillable`: Campos que pueden ser asignados masivamente
   - `$guarded`: Campos protegidos

4. **Accessors y Mutators**: Transformación de datos
   - Permiten modificar datos al leer/escribir

### 2.2. Vista (Views)

**Ubicación**: `resources/js/Pages/` (React Components)

**Características Especiales**:
- En lugar de vistas Blade tradicionales, se usan componentes React
- Inertia.js actúa como puente entre Laravel y React
- Las "vistas" son componentes React que reciben props del backend

**Estructura de Vistas (React)**:

```
resources/js/Pages/
├── Admin/
│   ├── Dashboard.jsx
│   ├── Proyectos/
│   │   ├── Index.jsx
│   │   ├── Create.jsx
│   │   └── Edit.jsx
│   └── Users/
├── Auth/
│   ├── Login.jsx
│   └── Register.jsx
├── Landing/
│   └── Proyectos/
└── Investigator/
```

**Ejemplo de Vista (React)**:

```jsx
// resources/js/Pages/Admin/Proyectos/Index.jsx
import { Head, Link } from '@inertiajs/react';

export default function Index({ proyectos }) {
    return (
        <div>
            <Head title="Proyectos" />
            <h1>Listado de Proyectos</h1>
            {proyectos.data.map(proyecto => (
                <div key={proyecto.id}>
                    {proyecto.titulo}
                </div>
            ))}
        </div>
    );
}
```

**Layouts**:
- `resources/js/Layouts/AuthenticatedLayout.jsx`: Layout para usuarios autenticados
- `resources/js/Layouts/GuestLayout.jsx`: Layout para invitados
- `resources/js/Layouts/PublicLayout.jsx`: Layout público

### 2.3. Controlador (Controllers)

**Ubicación**: `app/Http/Controllers/`

**Responsabilidades**:
- Procesar requests HTTP
- Validar datos (usando Form Requests)
- Coordinar entre modelos y vistas
- Retornar respuestas (Inertia::render() o redirects)
- Lógica de negocio

**Estructura de Controladores**:

```
app/Http/Controllers/
├── Admin/
│   ├── AdminController.php
│   ├── ProyectoController.php
│   └── UserController.php
├── Auth/
│   ├── AuthenticatedSessionController.php
│   └── RegisteredUserController.php
├── Investigator/
│   └── InvestigatorController.php
└── Landing/
    └── LandingController.php
```

**Ejemplo de Controlador**:

```php
// app/Http/Controllers/Admin/ProyectoController.php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Proyecto;
use Inertia\Inertia;

class ProyectoController extends Controller
{
    public function index(Request $request)
    {
        $proyectos = Proyecto::with('miembros', 'ods')
            ->paginate(15);
        
        return Inertia::render('Admin/Proyectos/Index', [
            'proyectos' => $proyectos
        ]);
    }

    public function store(StoreProyectoRequest $request)
    {
        $proyecto = Proyecto::create($request->validated());
        
        return redirect()->route('admin.proyectos.index')
            ->with('success', 'Proyecto creado exitosamente');
    }
}
```

## 3. Rutas (Routes)

**Ubicación**: `routes/web.php`

**Responsabilidades**:
- Definir endpoints de la aplicación
- Asociar URLs con controladores
- Aplicar middleware (auth, roles, etc.)

**Ejemplo de Rutas**:

```php
// routes/web.php

// Ruta pública
Route::get('/', [LandingController::class, 'index'])->name('home');

// Rutas autenticadas
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit']);
});

// Rutas de administrador
Route::middleware(['auth', 'role:Administrador'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::resource('proyectos', ProyectoController::class);
    });
```

**Tipos de Rutas**:
- **Rutas simples**: `Route::get('/ruta', [Controller::class, 'method'])`
- **Resource routes**: `Route::resource('proyectos', Controller::class)`
- **Rutas agrupadas**: Con middleware, prefijos y nombres

## 4. Flujo de una Request en Laravel MVC

### 4.1. Flujo Completo

```
1. Request HTTP
   ↓
2. Middleware Global
   ↓
3. Route Matching (routes/web.php)
   ↓
4. Middleware de Ruta (auth, role, etc.)
   ↓
5. Controller Method
   ↓
6. Form Request Validation (si aplica)
   ↓
7. Lógica de Negocio
   ↓
8. Modelo (acceso a BD)
   ↓
9. Response (Inertia::render() o redirect)
   ↓
10. Middleware de Response
   ↓
11. Response HTTP
```

### 4.2. Ejemplo Detallado

**Request**: `POST /admin/proyectos`

1. **Request llega al servidor**
   - URL: `/admin/proyectos`
   - Método: POST
   - Datos: FormData con información del proyecto

2. **Middleware Global**
   - `VerifyCsrfToken`: Verifica token CSRF
   - `StartSession`: Inicia sesión
   - `HandleInertiaRequests`: Prepara datos compartidos

3. **Matching de Ruta**
   ```php
   Route::middleware(['auth', 'role:Administrador'])
       ->prefix('admin')
       ->group(function () {
           Route::resource('proyectos', ProyectoController::class);
       });
   ```
   - Coincide con `POST /admin/proyectos`
   - Asocia con `ProyectoController@store`

4. **Middleware de Ruta**
   - `auth`: Verifica que el usuario esté autenticado
   - `role:Administrador`: Verifica que el usuario sea administrador

5. **Controller Method**
   ```php
   public function store(StoreProyectoRequest $request)
   {
       // Validación automática en FormRequest
       // Procesamiento
       // Retorno
   }
   ```

6. **Form Request Validation**
   - `StoreProyectoRequest` valida automáticamente
   - Si falla, retorna errores al frontend
   - Si pasa, continúa

7. **Lógica de Negocio**
   - Crear proyecto
   - Asociar miembros
   - Guardar archivos
   - Generar traducciones

8. **Modelo**
   ```php
   Proyecto::create([...]);
   $proyecto->ods()->sync([...]);
   ```

9. **Response**
   ```php
   return redirect()->route('admin.proyectos.index')
       ->with('success', 'Proyecto creado');
   ```

10. **Inertia.js procesa**
    - Convierte redirect en JSON
    - Envía al frontend
    - Frontend actualiza sin recargar

## 5. Componentes Adicionales del MVC en Laravel

### 5.1. Form Requests

**Ubicación**: `app/Http/Requests/`

**Propósito**: Validación y autorización de requests

**Ejemplo**:

```php
class StoreProyectoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // o lógica de autorización
    }

    public function rules(): array
    {
        return [
            'titulo' => 'required|string|max:255',
            'estado' => 'required|in:En ejecución,Propuesta,Finalizado',
        ];
    }
}
```

### 5.2. Middleware

**Ubicación**: `app/Http/Middleware/`

**Tipos**:
- **Global**: Se ejecuta en todas las requests
- **Grupo**: Se aplica a grupos de rutas
- **Ruta**: Se aplica a rutas específicas

**Ejemplo**:

```php
class RoleMiddleware
{
    public function handle($request, Closure $next, ...$roles)
    {
        if (!in_array($request->user()->role, $roles)) {
            return redirect('/');
        }
        return $next($request);
    }
}
```

### 5.3. Service Providers

**Ubicación**: `app/Providers/`

**Propósito**: Registrar servicios, bindings, etc.

**Ejemplo**: `RouteServiceProvider` registra rutas y modelos

### 5.4. Observers

**Ubicación**: `app/Observers/`

**Propósito**: Escuchar eventos de modelos

**Ejemplo**: Generar traducciones automáticas cuando se crea un proyecto

## 6. Ventajas del MVC en Laravel

1. **Separación de Responsabilidades**:
   - Modelos: Lógica de datos
   - Controladores: Lógica de negocio
   - Vistas: Presentación

2. **Reutilización**:
   - Modelos pueden usarse en múltiples controladores
   - Componentes React reutilizables

3. **Mantenibilidad**:
   - Código organizado y estructurado
   - Fácil de encontrar y modificar

4. **Testabilidad**:
   - Cada capa puede testearse independientemente
   - Facilita testing unitario e integración

5. **Escalabilidad**:
   - Fácil agregar nuevas funcionalidades
   - Estructura clara para crecimiento

## 7. Adaptaciones para Inertia.js

### 7.1. Vistas como Componentes React

- No se usan vistas Blade tradicionales
- Los controladores retornan `Inertia::render()` con nombre de componente
- Los componentes React reciben props del backend

### 7.2. Respuestas JSON en lugar de HTML

- Inertia intercepta las respuestas
- Convierte `Inertia::render()` en JSON
- Frontend actualiza sin recargar página

### 7.3. Navegación SPA-like

- Links y formularios usan Inertia
- No hay recarga completa de página
- Experiencia similar a SPA tradicional

## 8. Mejores Prácticas Implementadas

1. **Controladores Delgados**:
   - Lógica de negocio en servicios cuando es compleja
   - Controladores solo coordinan

2. **Validación en Form Requests**:
   - Separación de validación del controlador
   - Reutilización de reglas

3. **Eager Loading**:
   - Uso de `with()` para evitar N+1 queries
   - Optimización de consultas

4. **Soft Deletes**:
   - No se eliminan datos permanentemente
   - Permite recuperación

5. **Resource Controllers**:
   - Uso de `Route::resource()` para CRUD estándar
   - Convenciones claras

## 9. Conclusión

La estructura MVC en Laravel proporciona una base sólida y organizada para el desarrollo de aplicaciones web. La adaptación con Inertia.js y React permite combinar las ventajas del backend robusto de Laravel con una interfaz moderna y reactiva, manteniendo la separación de responsabilidades y facilitando el mantenimiento y escalabilidad del sistema.
