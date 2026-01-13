# Documento de Control de Accesos

## 1. Introducción

Este documento describe el sistema de control de accesos implementado en el sistema de gestión de proyectos de investigación. El control de accesos garantiza que solo usuarios autorizados puedan realizar acciones específicas según su rol y permisos.

## 2. Roles del Sistema

### 2.1. Administrador

**Rol en BD**: `Administrador`

**Descripción**: Usuario con acceso completo al sistema, responsable de la gestión global de la plataforma.

**Permisos**:
- ✅ Gestión completa de usuarios (crear, editar, eliminar, restaurar)
- ✅ Gestión completa de proyectos (crear, editar, eliminar cualquier proyecto)
- ✅ Asignar miembros a proyectos
- ✅ Gestionar contenido multimedia de cualquier proyecto
- ✅ Acceso al panel de administración
- ✅ Visualización de estadísticas y reportes
- ✅ Eliminar y restaurar usuarios (soft delete)
- ✅ Eliminar permanentemente usuarios (force delete)
- ✅ Modificar cualquier proyecto, independientemente de su autoría

**Restricciones**:
- Ninguna (acceso completo)

### 2.2. Investigador

**Rol en BD**: `Investigador`

**Descripción**: Usuario que participa activamente en proyectos de investigación, puede crear proyectos y gestionar su información personal.

**Permisos**:
- ✅ Crear nuevos proyectos de investigación
- ✅ Editar proyectos en los que participa como miembro
- ✅ Ver proyectos en los que es miembro
- ✅ Editar su información personal en proyectos (rol, institución, especialidad, bio)
- ✅ Actualizar su perfil personal
- ✅ Consultar todos los proyectos públicos
- ✅ Agregar contenido multimedia a proyectos propios
- ✅ Gestionar objetivos específicos, resultados esperados e hitos en proyectos propios
- ✅ Asociar proyectos propios con ODS

**Restricciones**:
- ❌ No puede eliminar proyectos (solo soft delete por administrador)
- ❌ No puede gestionar usuarios
- ❌ No puede modificar proyectos en los que no participa
- ❌ No puede acceder al panel de administración
- ❌ No puede ver panel de investigador de otros usuarios

### 2.3. Usuario Autenticado

**Rol en BD**: `Usuario` (por defecto)

**Descripción**: Usuario registrado en el sistema con acceso básico para consultar proyectos y crear nuevos proyectos.

**Permisos**:
- ✅ Crear proyectos
- ✅ Consultar todos los proyectos
- ✅ Ver detalles completos de proyectos
- ✅ Descargar documentos asociados
- ✅ Actualizar su perfil personal
- ✅ Acceder al dashboard personalizado

**Restricciones**:
- ❌ No puede editar proyectos existentes (solo crear)
- ❌ No puede gestionar usuarios
- ❌ No puede acceder al panel de administración
- ❌ No puede acceder al panel de investigador
- ❌ No puede eliminar proyectos

### 2.4. Usuario Público (No Autenticado)

**Rol en BD**: Sin rol (visitante)

**Descripción**: Usuario no registrado que accede a la información pública del sistema.

**Permisos**:
- ✅ Ver página de inicio con estadísticas generales
- ✅ Ver información pública del sistema
- ✅ Acceder al formulario de registro
- ✅ Acceder al formulario de login

**Restricciones**:
- ❌ No puede ver listado de proyectos (requiere autenticación)
- ❌ No puede ver detalles de proyectos
- ❌ No puede crear proyectos
- ❌ No puede acceder a ninguna funcionalidad de gestión
- ❌ No puede descargar documentos

## 3. Permisos

### 3.1. Matriz de Permisos

| Funcionalidad | Administrador | Investigador | Usuario | Público |
|--------------|---------------|--------------|---------|---------|
| Ver landing | ✅ | ✅ | ✅ | ✅ |
| Ver proyectos | ✅ | ✅ | ✅ | ❌ |
| Crear proyecto | ✅ | ✅ | ✅ | ❌ |
| Editar proyecto propio | ✅ | ✅ | ❌ | ❌ |
| Editar cualquier proyecto | ✅ | ❌ | ❌ | ❌ |
| Eliminar proyecto | ✅ | ❌ | ❌ | ❌ |
| Gestionar usuarios | ✅ | ❌ | ❌ | ❌ |
| Ver panel admin | ✅ | ❌ | ❌ | ❌ |
| Ver panel investigador | ❌ | ✅ | ❌ | ❌ |
| Editar perfil | ✅ | ✅ | ✅ | ❌ |
| Cargar archivos | ✅ | ✅ | ✅ | ❌ |
| Ver estadísticas | ✅ | ✅ | ✅ | ✅ (limitado) |
| Asignar miembros | ✅ | ✅ (solo a proyectos propios) | ❌ | ❌ |
| Gestionar ODS | ✅ | ✅ (solo a proyectos propios) | ❌ | ❌ |

### 3.2. Permisos Granulares

**Gestión de Proyectos**:
- **Crear**: Administrador, Investigador, Usuario
- **Editar propio**: Administrador, Investigador
- **Editar cualquier**: Solo Administrador
- **Eliminar**: Solo Administrador

**Gestión de Usuarios**:
- **Ver listado**: Solo Administrador
- **Crear**: Solo Administrador
- **Editar**: Solo Administrador
- **Eliminar**: Solo Administrador
- **Restaurar**: Solo Administrador

**Gestión de Contenido**:
- **Cargar archivos**: Usuarios autenticados
- **Eliminar archivos**: Administrador, Investigador (solo propios)
- **Ver archivos**: Usuarios autenticados

## 4. Políticas de Seguridad

### 4.1. Autenticación

**Requisitos**:
- Usuario debe estar autenticado para acceder a áreas privadas
- Verificación de email (opcional pero recomendado)
- Sesiones con tiempo de expiración

**Implementación**:

```php
Route::middleware('auth')->group(function () {
    // Rutas protegidas
});
```

### 4.2. Autorización por Roles

**Middleware de Roles**:

```php
// app/Http/Middleware/RoleMiddleware.php
class RoleMiddleware
{
    public function handle($request, Closure $next, ...$roles)
    {
        if (!Auth::check() || !in_array(Auth::user()->role, $roles)) {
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

### 4.3. Autorización en Controladores

**Verificación Manual**:

```php
public function destroy($id)
{
    // Solo administrador puede eliminar
    if (auth()->user()->role !== 'Administrador') {
        abort(403, 'No autorizado');
    }
    
    $proyecto = Proyecto::findOrFail($id);
    $proyecto->delete();
}
```

**Verificación de Propiedad**:

```php
public function edit($id)
{
    $proyecto = Proyecto::findOrFail($id);
    $user = auth()->user();
    
    // Administrador puede editar cualquier proyecto
    // Investigador solo puede editar proyectos donde es miembro
    if ($user->role !== 'Administrador') {
        $esMiembro = $proyecto->miembros()
            ->where('user_id', $user->id)
            ->exists();
        
        if (!$esMiembro) {
            abort(403, 'No tienes permiso para editar este proyecto');
        }
    }
    
    return Inertia::render('Proyectos/Edit', ['proyecto' => $proyecto]);
}
```

### 4.4. Políticas de Laravel (Futuro)

**Recomendación**: Implementar Laravel Policies para autorización más granular:

```php
// app/Policies/ProyectoPolicy.php
class ProyectoPolicy
{
    public function update(User $user, Proyecto $proyecto)
    {
        if ($user->role === 'Administrador') {
            return true;
        }
        
        return $proyecto->miembros()
            ->where('user_id', $user->id)
            ->exists();
    }
}
```

## 5. Middleware de Seguridad

### 5.1. Middleware de Autenticación

**Ubicación**: `app/Http/Middleware/Authenticate.php`

**Funcionalidad**:
- Verifica que el usuario esté autenticado
- Redirige a login si no está autenticado

**Registro**: `app/Http/Kernel.php`

```php
'auth' => \App\Http\Middleware\Authenticate::class,
```

### 5.2. Middleware de Roles

**Ubicación**: `app/Http/Middleware/RoleMiddleware.php`

**Funcionalidad**:
- Verifica que el usuario tenga el rol requerido
- Permite múltiples roles

**Registro**: `app/Http/Kernel.php`

```php
'role' => \App\Http\Middleware\RoleMiddleware::class,
```

### 5.3. Middleware CSRF

**Ubicación**: `app/Http/Middleware/VerifyCsrfToken.php`

**Funcionalidad**:
- Protege contra ataques CSRF
- Valida tokens en formularios

### 5.4. Middleware de Verificación de Email

**Funcionalidad**:
- Requiere verificación de email
- Protege rutas sensibles

**Uso**:

```php
Route::middleware(['auth', 'verified'])->group(function () {
    // Rutas que requieren email verificado
});
```

## 6. Control de Acceso por Funcionalidad

### 6.1. Gestión de Proyectos

**Crear Proyecto**:
- **Permitido**: Administrador, Investigador, Usuario autenticado
- **Middleware**: `auth`

**Editar Proyecto**:
- **Permitido**: 
  - Administrador (cualquier proyecto)
  - Investigador (solo proyectos donde es miembro)
- **Middleware**: `auth`, verificación manual de propiedad

**Eliminar Proyecto**:
- **Permitido**: Solo Administrador
- **Middleware**: `auth`, `role:Administrador`

### 6.2. Gestión de Usuarios

**Todas las operaciones**:
- **Permitido**: Solo Administrador
- **Middleware**: `auth`, `role:Administrador`

**Operaciones**:
- Ver listado
- Crear usuario
- Editar usuario
- Eliminar usuario (soft delete)
- Restaurar usuario
- Eliminar permanentemente (force delete)

### 6.3. Gestión de Miembros de Proyecto

**Asignar Miembros**:
- **Permitido**: 
  - Administrador (cualquier proyecto)
  - Investigador (solo proyectos propios)
- **Validación**: Solo usuarios con rol Administrador o Investigador pueden ser miembros

**Editar Información de Miembro**:
- **Permitido**:
  - Administrador (cualquier miembro)
  - Investigador (solo su propia información en proyectos donde participa)

### 6.4. Gestión de Archivos

**Cargar Archivos**:
- **Permitido**: Usuarios autenticados
- **Middleware**: `auth`

**Eliminar Archivos**:
- **Permitido**:
  - Administrador (cualquier archivo)
  - Investigador (solo archivos de proyectos propios)

**Ver/Descargar Archivos**:
- **Permitido**: Usuarios autenticados
- **Middleware**: `auth`

## 7. Flujos de Autorización

### 7.1. Flujo de Creación de Proyecto

```
Usuario autenticado
    ↓
Verificar autenticación (middleware auth)
    ↓
Acceso permitido
    ↓
Crear proyecto
    ↓
Usuario se convierte en miembro automáticamente (opcional)
```

### 7.2. Flujo de Edición de Proyecto

```
Usuario intenta editar
    ↓
Verificar autenticación (middleware auth)
    ↓
¿Es Administrador?
    ├─ Sí → Permitir edición
    └─ No → ¿Es miembro del proyecto?
        ├─ Sí → Permitir edición
        └─ No → Denegar (403)
```

### 7.3. Flujo de Eliminación de Proyecto

```
Usuario intenta eliminar
    ↓
Verificar autenticación (middleware auth)
    ↓
Verificar rol (middleware role:Administrador)
    ↓
¿Es Administrador?
    ├─ Sí → Permitir eliminación (soft delete)
    └─ No → Denegar (403)
```

## 8. Seguridad Adicional

### 8.1. Protección de Rutas

**Rutas Públicas**:
```php
Route::get('/', [LandingController::class, 'index']);
Route::get('/login', [AuthenticatedSessionController::class, 'create']);
```

**Rutas Autenticadas**:
```php
Route::middleware('auth')->group(function () {
    Route::get('/dashboard', ...);
});
```

**Rutas por Rol**:
```php
Route::middleware(['auth', 'role:Administrador'])->group(function () {
    Route::resource('users', UserController::class);
});
```

### 8.2. Validación de Propiedad

**En FormRequests**:

```php
public function authorize(): bool
{
    $proyecto = Proyecto::find($this->route('id'));
    
    if (auth()->user()->role === 'Administrador') {
        return true;
    }
    
    return $proyecto->miembros()
        ->where('user_id', auth()->id())
        ->exists();
}
```

### 8.3. Protección de Datos Sensibles

**En Controladores**:
- No exponer datos sensibles
- Filtrar información según rol
- Validar acceso antes de retornar datos

## 9. Mejores Prácticas Implementadas

1. **Principio de Menor Privilegio**:
   - Usuarios solo tienen permisos necesarios
   - Roles específicos por funcionalidad

2. **Validación en Múltiples Capas**:
   - Middleware
   - Controladores
   - FormRequests

3. **Verificación de Propiedad**:
   - Investigadores solo pueden editar proyectos propios
   - Verificación explícita en controladores

4. **Mensajes de Error Claros**:
   - Errores 403 con mensajes descriptivos
   - Feedback al usuario sobre restricciones

5. **Auditoría**:
   - Soft deletes para mantener historial
   - Posibilidad de restaurar datos

## 10. Recomendaciones Futuras

1. **Laravel Policies**:
   - Implementar políticas para autorización más granular
   - Código más limpio y mantenible

2. **Permisos Granulares**:
   - Sistema de permisos más detallado
   - Permisos por acción específica

3. **Auditoría Completa**:
   - Registrar todas las acciones
   - Trazabilidad completa

4. **2FA (Two-Factor Authentication)**:
   - Autenticación de dos factores
   - Mayor seguridad para roles sensibles

5. **Rate Limiting**:
   - Limitar acciones por usuario
   - Prevenir abuso

## 11. Conclusión

El sistema de control de accesos implementado proporciona una base sólida para garantizar que solo usuarios autorizados puedan realizar acciones específicas según su rol. La combinación de middleware, verificación en controladores y validaciones en múltiples capas asegura la seguridad y la integridad del sistema de gestión de proyectos de investigación.
