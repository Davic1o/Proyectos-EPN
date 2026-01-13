# Documento de Actores y Usuarios del Sistema

## 1. Identificación de Actores

### Actores Principales

El sistema identifica los siguientes actores principales:

1. **Administrador del Sistema**
2. **Investigador**
3. **Usuario Autenticado**
4. **Usuario Público (No Autenticado)**
5. **Sistema de Traducción Automática**

## 2. Tipos de Usuarios

### 2.1. Administrador

**Rol en el sistema**: `Administrador`

**Descripción**: Usuario con acceso completo al sistema, responsable de la gestión global de la plataforma.

**Características**:
- Acceso total a todas las funcionalidades del sistema
- Gestión de usuarios (crear, editar, eliminar, restaurar)
- Gestión completa de proyectos (crear, editar, eliminar, aprobar)
- Acceso al panel de administración
- Visualización de estadísticas y reportes

**Permisos específicos**:
- Crear, editar y eliminar proyectos
- Asignar miembros a proyectos
- Gestionar usuarios del sistema
- Eliminar y restaurar usuarios (soft delete)
- Acceder a todas las áreas del sistema
- Modificar cualquier proyecto, independientemente de su autoría

### 2.2. Investigador

**Rol en el sistema**: `Investigador`

**Descripción**: Usuario que participa activamente en proyectos de investigación, puede crear proyectos y gestionar su información personal.

**Características**:
- Puede crear nuevos proyectos
- Puede editar proyectos en los que participa como miembro
- Gestión de su perfil personal
- Visualización de proyectos en los que participa
- Edición de su información como miembro de proyecto

**Permisos específicos**:
- Crear proyectos
- Editar proyectos propios o en los que participa
- Ver proyectos en los que es miembro
- Editar su información personal en proyectos (rol, institución, especialidad, bio)
- Actualizar su perfil personal
- Consultar todos los proyectos públicos

**Restricciones**:
- No puede eliminar proyectos (solo soft delete por administrador)
- No puede gestionar usuarios
- No puede modificar proyectos en los que no participa

### 2.3. Usuario Autenticado

**Rol en el sistema**: `Usuario` (por defecto)

**Descripción**: Usuario registrado en el sistema con acceso básico para consultar proyectos y crear nuevos proyectos.

**Características**:
- Acceso autenticado al sistema
- Consulta de proyectos
- Creación de proyectos
- Gestión de perfil personal

**Permisos específicos**:
- Crear proyectos
- Consultar todos los proyectos
- Ver detalles completos de proyectos
- Actualizar su perfil personal
- Acceder al dashboard personalizado

**Restricciones**:
- No puede editar proyectos existentes (solo crear)
- No puede gestionar usuarios
- No puede acceder al panel de administración

### 2.4. Usuario Público (No Autenticado)

**Rol en el sistema**: Sin rol (visitante)

**Descripción**: Usuario no registrado que accede a la información pública del sistema.

**Características**:
- Acceso sin autenticación
- Consulta limitada de información
- Visualización de página de inicio (landing)

**Permisos específicos**:
- Ver página de inicio con estadísticas generales
- Ver información pública del sistema
- Acceder al formulario de registro
- Acceder al formulario de login

**Restricciones**:
- No puede ver listado de proyectos (requiere autenticación)
- No puede ver detalles de proyectos
- No puede crear proyectos
- No puede acceder a ninguna funcionalidad de gestión

## 3. Responsabilidades Principales

### 3.1. Responsabilidades del Administrador

1. **Gestión de Usuarios**:
   - Crear nuevos usuarios
   - Editar información de usuarios
   - Asignar roles a usuarios
   - Eliminar usuarios (soft delete)
   - Restaurar usuarios eliminados
   - Eliminar permanentemente usuarios (force delete)

2. **Gestión de Proyectos**:
   - Crear proyectos
   - Editar cualquier proyecto
   - Eliminar proyectos (soft delete)
   - Asignar miembros a proyectos
   - Gestionar contenido multimedia de proyectos
   - Aprobar o rechazar proyectos

3. **Supervisión del Sistema**:
   - Monitorear el uso del sistema
   - Revisar estadísticas generales
   - Gestionar configuración del sistema
   - Resolver problemas de acceso

### 3.2. Responsabilidades del Investigador

1. **Gestión de Proyectos Propios**:
   - Crear nuevos proyectos de investigación
   - Editar proyectos en los que participa
   - Agregar contenido multimedia (documentos, videos, imágenes)
   - Gestionar objetivos específicos, resultados esperados e hitos
   - Asociar proyectos con ODS

2. **Gestión de Información Personal**:
   - Actualizar perfil personal
   - Editar información como miembro de proyecto (institución, especialidad, bio)
   - Gestionar avatar personal

3. **Colaboración**:
   - Participar en proyectos como miembro del equipo
   - Consultar proyectos de otros investigadores

### 3.3. Responsabilidades del Usuario Autenticado

1. **Creación de Proyectos**:
   - Crear nuevos proyectos de investigación
   - Completar información básica del proyecto

2. **Consulta**:
   - Buscar y filtrar proyectos
   - Ver detalles completos de proyectos
   - Descargar documentos asociados

3. **Perfil Personal**:
   - Actualizar información personal
   - Gestionar preferencias de cuenta

### 3.4. Responsabilidades del Usuario Público

1. **Consulta de Información General**:
   - Ver estadísticas generales del sistema
   - Conocer información sobre la plataforma
   - Acceder a opciones de registro y login

## 4. Flujos de Interacción por Rol

### Flujo Administrador

```
Login → Dashboard Admin → 
  ├─ Gestión de Usuarios
  ├─ Gestión de Proyectos
  └─ Estadísticas
```

### Flujo Investigador

```
Login → Dashboard Investigador →
  ├─ Mis Proyectos
  ├─ Crear Proyecto
  ├─ Editar Proyecto (si es miembro)
  └─ Perfil Personal
```

### Flujo Usuario Autenticado

```
Login → Dashboard →
  ├─ Ver Proyectos
  ├─ Crear Proyecto
  └─ Perfil
```

### Flujo Usuario Público

```
Landing Page →
  ├─ Ver Estadísticas
  ├─ Registrarse
  └─ Iniciar Sesión
```

## 5. Matriz de Permisos

| Funcionalidad | Administrador | Investigador | Usuario | Público |
|--------------|---------------|--------------|---------|--------|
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
