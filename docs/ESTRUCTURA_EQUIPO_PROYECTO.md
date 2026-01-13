# Estructura de Equipo de Proyecto

## Clasificación de Roles

### Directores
Los **Directores** son los miembros que tienen los siguientes roles:
- `Director` - Director principal del proyecto
- `Co-Director` - Co-Director del proyecto

**Lógica en el código:**
```php
->whereIn('rol', ['Director', 'Co-Director'])
```

### Colaboradores
Los **Colaboradores** son los miembros que tienen los siguientes roles:
- `Colaborador Interno` - Colaborador de la misma institución
- `Colaborador Externo` - Colaborador de otra institución

**Lógica en el código:**
```php
->whereIn('rol', ['Colaborador Interno', 'Colaborador Externo'])
```

## Estructura de Datos

### Tabla: `proyecto_miembros`
```sql
- id
- proyecto_id (FK a proyectos)
- user_id (FK a users)
- rol (enum: 'Director', 'Co-Director', 'Colaborador Interno', 'Colaborador Externo')
- institucion (string, nullable)
- especialidad (string, nullable)
- bio (text, nullable)
- orden (integer) - Para ordenar los miembros
- timestamps
- deleted_at (soft delete)
```

### Datos que se envían al Frontend

#### Para Directores y Colaboradores:
```javascript
{
  rol: string,              // 'Director', 'Co-Director', 'Colaborador Interno', 'Colaborador Externo'
  nombre: string,            // Del usuario (users.name)
  avatar: string|null,       // URL completa de la imagen (Storage::url)
  email: string,             // Del usuario (users.email)
  institucion: string|null,  // Del proyecto_miembros
  especialidad: string|null, // Del proyecto_miembros
  bio: string|null          // Del proyecto_miembros
}
```

## Flujo de Datos

1. **Base de Datos:**
   - `proyecto_miembros` contiene la relación entre proyecto y usuario
   - `users` contiene los datos del usuario (name, email, avatar)
   - `proyecto_miembros` contiene datos específicos del rol (institucion, especialidad, bio)

2. **Backend (LandingController):**
   - Filtra miembros por rol usando `whereIn()`
   - Combina datos de `users` y `proyecto_miembros`
   - Genera URL completa del avatar usando `Storage::url()`
   - Filtra miembros con usuarios nulos (soft deleted)

3. **Frontend:**
   - Recibe arrays separados: `equipo.directores` y `equipo.colaboradores`
   - Muestra cada grupo en secciones diferentes
   - Permite hacer click para ver detalles completos en modal

## Ejemplo de Uso

```php
// En el controlador
'directores' => $proyecto->miembros
    ->whereIn('rol', ['Director', 'Co-Director'])
    ->filter(function ($miembro) {
        return $miembro->user !== null;
    })
    ->map(function ($miembro) {
        $user = $miembro->user;
        return [
            'rol' => $miembro->rol,
            'nombre' => $user->name,
            'avatar' => $user->avatar ? Storage::url($user->avatar) : null,
            'email' => $user->email,
            'institucion' => $miembro->institucion,
            'especialidad' => $miembro->especialidad,
            'bio' => $miembro->bio,
        ];
    })
    ->values(),
```

## Visualización en Frontend

- **Directores:** Se muestran en la sección "Dirección del Proyecto"
- **Colaboradores:** Se muestran en la sección "Colaboradores"
- Cada miembro muestra: avatar, nombre, rol, email, institución
- Al hacer click, se abre un modal con información completa: bio, especialidad, email

