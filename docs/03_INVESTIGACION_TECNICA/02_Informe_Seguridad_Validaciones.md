# Informe de Seguridad y Validaciones

## 1. Introducción

Este documento describe las medidas de seguridad y sistemas de validación implementados en el sistema de gestión de proyectos de investigación. La seguridad es fundamental para proteger los datos, prevenir accesos no autorizados y garantizar la integridad de la información.

## 2. Middleware de Seguridad

### 2.1. Middleware de Autenticación

**Ubicación**: `app/Http/Middleware/Authenticate.php`

**Funcionalidad**:
- Verifica que el usuario esté autenticado
- Redirige a login si no está autenticado
- Protege rutas que requieren autenticación

**Implementación**:

```php
class Authenticate extends Middleware
{
    protected function redirectTo(Request $request): ?string
    {
        return $request->expectsJson() 
            ? null 
            : route('login');
    }
}
```

**Uso en Rutas**:

```php
Route::middleware('auth')->group(function () {
    // Rutas protegidas
});
```

### 2.2. Middleware de Roles

**Ubicación**: `app/Http/Middleware/RoleMiddleware.php`

**Funcionalidad**:
- Verifica que el usuario tenga el rol requerido
- Permite múltiples roles en una sola ruta
- Redirige si no tiene permisos

**Implementación**:

```php
class RoleMiddleware
{
    public function handle($request, Closure $next, ...$roles)
    {
        if (!Auth::guard('web')->check() || 
            !in_array(Auth::guard('web')->user()->role, $roles)) {
            return redirect('/')->with('error', 'No tienes acceso.');
        }
        return $next($request);
    }
}
```

**Uso en Rutas**:

```php
Route::middleware(['auth', 'role:Administrador'])->group(function () {
    // Solo administradores
});

Route::middleware(['auth', 'role:Administrador,Investigador'])->group(function () {
    // Administradores o Investigadores
});
```

### 2.3. Middleware CSRF

**Ubicación**: `app/Http/Middleware/VerifyCsrfToken.php`

**Funcionalidad**:
- Protege contra ataques Cross-Site Request Forgery (CSRF)
- Valida tokens CSRF en formularios
- Excepciones para rutas específicas si es necesario

**Implementación**:

```php
class VerifyCsrfToken extends Middleware
{
    protected $except = [
        // Rutas excluidas (si aplica)
    ];
}
```

**Funcionamiento**:
- Laravel genera token CSRF automáticamente
- Token se incluye en formularios
- Se valida en cada POST/PUT/DELETE
- Previene requests falsificados

### 2.4. Middleware de Sesión

**Funcionalidad**:
- Gestiona sesiones de usuario
- Encripta cookies de sesión
- Protege contra session hijacking

**Configuración**: En `config/session.php`

### 2.5. Middleware de Inertia

**Ubicación**: `app/Http/Middleware/HandleInertiaRequests.php`

**Funcionalidad**:
- Comparte datos globales con frontend
- Incluye información de autenticación
- Prepara props compartidas

**Implementación**:

```php
public function share(Request $request): array
{
    return [
        'auth' => [
            'user' => $request->user(),
        ],
    ];
}
```

## 3. Validaciones

### 3.1. Form Requests

**Ubicación**: `app/Http/Requests/`

**Ventajas**:
- Separación de lógica de validación
- Reutilización de reglas
- Mensajes personalizados
- Autorización integrada

**Ejemplo**: `StoreProyectoRequest`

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
            'titulo' => ['required', 'string', 'max:255'],
            'estado' => ['required', Rule::in(['En ejecución', 'Propuesta', 'Finalizado'])],
            'hero_image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif', 'max:5120'],
            'enlace_web' => ['nullable', 'url', 'max:255'],
        ];
    }

    public function messages(): array
    {
        return [
            'titulo.required' => 'El título es obligatorio.',
            'hero_image.max' => 'La imagen no puede ser mayor a 5MB.',
        ];
    }
}
```

### 3.2. Reglas de Validación Comunes

**Validación de Texto**:
- `required`: Campo obligatorio
- `string`: Debe ser texto
- `max:255`: Máximo de caracteres
- `min:3`: Mínimo de caracteres

**Validación de Archivos**:
- `image`: Debe ser imagen
- `mimes:jpeg,png,jpg`: Tipos MIME permitidos
- `max:5120`: Tamaño máximo en KB
- `file`: Debe ser archivo

**Validación de URLs**:
- `url`: Formato de URL válido
- `active_url`: URL debe estar activa

**Validación de Arrays**:
- `array`: Debe ser array
- `array.*`: Validación para cada elemento

**Validación de Existencias**:
- `exists:table,column`: Debe existir en BD
- `unique:table,column`: Debe ser único

**Validación Personalizada**:

```php
'miembros.*.user_id' => [
    'required',
    'exists:users,id',
    function ($attribute, $value, $fail) {
        $user = User::find($value);
        if ($user && !in_array($user->role, ['Administrador', 'Investigador'])) {
            $fail('Solo se pueden asignar usuarios con rol Administrador o Investigador.');
        }
    },
],
```

### 3.3. Validación en el Frontend

**React + Inertia**:

```jsx
import { useForm } from '@inertiajs/react';

const { data, setData, post, errors, processing } = useForm({
    titulo: '',
    estado: '',
});

// Errores se muestran automáticamente
{errors.titulo && (
    <div className="error">{errors.titulo}</div>
)}
```

**Validación del Lado del Cliente**:
- Mejora UX (feedback inmediato)
- No reemplaza validación del servidor
- Complementa validación backend

## 4. Seguridad de Autenticación

### 4.1. Hash de Contraseñas

**Implementación**:
- Laravel usa bcrypt por defecto
- Hash automático al guardar
- No se almacenan contraseñas en texto plano

**Configuración**: `config/hashing.php`

```php
'default' => 'bcrypt',
'drivers' => [
    'bcrypt' => [
        'rounds' => 10,
    ],
],
```

### 4.2. Verificación de Email

**Funcionalidad**:
- Requiere verificación de email al registrarse
- Middleware `verified` protege rutas
- Envío de emails de verificación

**Uso**:

```php
Route::middleware(['auth', 'verified'])->group(function () {
    // Rutas que requieren email verificado
});
```

### 4.3. Recuperación de Contraseña

**Funcionalidad**:
- Generación de tokens seguros
- Envío de emails con enlaces
- Expiración de tokens
- Uso único de tokens

**Implementación**: Laravel Breeze incluye esto automáticamente

### 4.4. Protección de Sesiones

**Configuración**: `config/session.php`

- **Driver**: `file` o `database`
- **Lifetime**: 120 minutos
- **Encrypt**: Cookies encriptadas
- **HttpOnly**: Cookies no accesibles desde JavaScript
- **Secure**: Solo HTTPS (en producción)

## 5. Seguridad de Datos

### 5.1. Protección SQL Injection

**Eloquent ORM**:
- Uso de prepared statements automático
- No se concatenan queries directamente
- Parámetros escapados automáticamente

**Ejemplo Seguro**:

```php
// ✅ Seguro
Proyecto::where('titulo', $titulo)->get();

// ❌ Peligroso (no se usa en el proyecto)
DB::raw("SELECT * FROM proyectos WHERE titulo = '$titulo'");
```

### 5.2. Protección XSS (Cross-Site Scripting)

**En React**:
- React escapa automáticamente contenido
- `dangerouslySetInnerHTML` solo cuando es necesario y seguro

**En Laravel**:
- Blade escapa automáticamente: `{{ $variable }}`
- `{!! $variable !!}` solo para HTML confiable

### 5.3. Sanitización de Inputs

**Laravel**:
- Validación limpia datos
- `trim()` automático en strings
- Conversión de tipos

**Middleware TrimStrings**:

```php
protected $except = [
    'password',
    'password_confirmation',
];
```

### 5.4. Protección de Archivos

**Validación de Tipos**:
- Solo tipos MIME permitidos
- Validación de extensiones
- Verificación de contenido real

**Almacenamiento Seguro**:
- Archivos fuera de `public`
- Acceso controlado
- Nombres únicos generados

**Ejemplo**:

```php
if ($request->hasFile('hero_image')) {
    $path = $request->file('hero_image')
        ->store('proyectos/hero', 'public');
    // $path es seguro y único
}
```

## 6. Control de Acceso

### 6.1. Sistema de Roles

**Roles Implementados**:
- `Administrador`: Acceso completo
- `Investigador`: Gestión de proyectos propios
- `Usuario`: Acceso básico

**Verificación**:

```php
if ($user->role === 'Administrador') {
    // Acceso permitido
}
```

### 6.2. Middleware de Roles

**Uso**:

```php
Route::middleware(['auth', 'role:Administrador'])->group(function () {
    // Solo administradores
});
```

### 6.3. Autorización en Controladores

**Verificación Manual**:

```php
public function destroy($id)
{
    $proyecto = Proyecto::findOrFail($id);
    
    // Solo administrador puede eliminar
    if (auth()->user()->role !== 'Administrador') {
        abort(403);
    }
    
    $proyecto->delete();
}
```

## 7. Seguridad de Archivos

### 7.1. Validación de Archivos

**Tipos Permitidos**:
- Imágenes: `jpeg, png, jpg, gif`
- Videos: `mp4, webm, ogg, mov, avi`
- PDFs: `pdf`

**Límites de Tamaño**:
- Imágenes: 5MB máximo
- Videos: 100MB máximo
- PDFs: 10MB máximo

**Validación**:

```php
'hero_image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif', 'max:5120'],
'hero_video' => ['nullable', 'mimes:mp4,webm,ogg,mov,avi', 'max:102400'],
'enlace_pdf_resumen' => ['nullable', 'mimes:pdf', 'max:10240'],
```

### 7.2. Almacenamiento Seguro

**Estructura**:
```
storage/app/public/
├── proyectos/
│   ├── hero/
│   ├── pdfs/
│   └── galeria/
```

**Acceso**:
- Archivos no accesibles directamente
- Enlace simbólico: `php artisan storage:link`
- URLs generadas por Laravel

### 7.3. Eliminación de Archivos

**Al eliminar proyecto**:
- Archivos asociados se eliminan
- Verificación de existencia antes de eliminar
- Manejo de errores

**Ejemplo**:

```php
if ($proyecto->hero_image && Storage::disk('public')->exists($proyecto->hero_image)) {
    Storage::disk('public')->delete($proyecto->hero_image);
}
```

## 8. Configuración de Seguridad

### 8.1. Variables de Entorno

**Archivo**: `.env`

**Configuraciones Importantes**:
```env
APP_ENV=production
APP_DEBUG=false
APP_KEY=base64:...

DB_CONNECTION=mysql
DB_HOST=127.0.0.1

SESSION_DRIVER=file
SESSION_LIFETIME=120
```

**Nunca commitear**:
- `.env` no debe estar en git
- Usar `.env.example` como plantilla

### 8.2. Headers de Seguridad

**Laravel incluye**:
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection

**Configuración adicional** (si es necesario):
- Content Security Policy (CSP)
- Strict Transport Security (HSTS)

## 9. Mejores Prácticas Implementadas

1. **Validación en Múltiples Capas**:
   - Frontend (UX)
   - Backend (Seguridad)

2. **Principio de Menor Privilegio**:
   - Usuarios solo tienen permisos necesarios
   - Roles específicos por funcionalidad

3. **Protección CSRF**:
   - Tokens en todos los formularios
   - Validación automática

4. **Hash de Contraseñas**:
   - Nunca en texto plano
   - Algoritmo seguro (bcrypt)

5. **Validación de Archivos**:
   - Tipos permitidos
   - Tamaños máximos
   - Almacenamiento seguro

6. **Soft Deletes**:
   - No se pierden datos
   - Permite auditoría

7. **Logging**:
   - Registro de actividades importantes
   - Facilita auditoría

## 10. Recomendaciones Futuras

1. **Rate Limiting**:
   - Limitar requests por IP
   - Prevenir abuso

2. **2FA (Two-Factor Authentication)**:
   - Autenticación de dos factores
   - Mayor seguridad

3. **Auditoría Completa**:
   - Registro de todos los cambios
   - Trazabilidad completa

4. **Políticas de Autorización**:
   - Usar Laravel Policies
   - Autorización más granular

5. **Encriptación de Datos Sensibles**:
   - Encriptar datos críticos
   - Protección adicional

## 11. Conclusión

El sistema implementa múltiples capas de seguridad y validación para proteger los datos y prevenir accesos no autorizados. Las medidas incluyen autenticación robusta, validación exhaustiva, protección CSRF, control de acceso basado en roles, y manejo seguro de archivos. Estas prácticas garantizan la integridad y seguridad del sistema de gestión de proyectos de investigación.
