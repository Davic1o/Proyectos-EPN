# Diagrama de Casos de Uso

## 1. Diagrama General de Casos de Uso

```
                    ┌─────────────────────────────────────┐
                    │      SISTEMA DE GESTIÓN DE          │
                    │      PROYECTOS DE INVESTIGACIÓN     │
                    └─────────────────────────────────────┘
                                    │
        ┌───────────────────────────┼───────────────────────────┐
        │                           │                           │
        │                           │                           │
┌───────▼────────┐        ┌─────────▼────────┐        ┌─────────▼────────┐
│ Administrador  │        │  Investigador    │        │     Usuario      │
└───────┬────────┘        └─────────┬────────┘        └─────────┬────────┘
        │                           │                           │
        │                           │                           │
        │    ┌──────────────────────┴──────────────────────┐  │
        │    │                                                │  │
        │    │  ┌──────────────────────────────────────┐    │  │
        │    │  │  Autenticarse                        │    │  │
        │    │  └──────────────────────────────────────┘    │  │
        │    │                                                │  │
        │    │  ┌──────────────────────────────────────┐    │  │
        │    │  │  Consultar Proyectos                 │    │  │
        │    │  └──────────────────────────────────────┘    │  │
        │    │                                                │  │
        │    │  ┌──────────────────────────────────────┐    │  │
        │    │  │  Crear Proyecto                      │    │  │
        │    │  └──────────────────────────────────────┘    │  │
        │    │                                                │  │
        │    │  ┌──────────────────────────────────────┐    │  │
        │    │  │  Ver Detalle de Proyecto             │    │  │
        │    │  └──────────────────────────────────────┘    │  │
        │    │                                                │  │
        │    │  ┌──────────────────────────────────────┐    │  │
        │    │  │  Buscar Proyectos                    │    │  │
        │    │  └──────────────────────────────────────┘    │  │
        │    │                                                │  │
        │    │  ┌──────────────────────────────────────┐    │  │
        │    │  │  Filtrar Proyectos                   │    │  │
        │    │  └──────────────────────────────────────┘    │  │
        │    │                                                │  │
        │    │  ┌──────────────────────────────────────┐    │  │
        │    │  │  Gestionar Perfil Personal           │    │  │
        │    │  └──────────────────────────────────────┘    │  │
        │    └────────────────────────────────────────────────┘  │
        │                                                         │
        │  ┌──────────────────────────────────────────────┐      │
        │  │  Editar Proyecto                            │      │
        │  └──────────────────────────────────────────────┘      │
        │                                                         │
        │  ┌──────────────────────────────────────────────┐      │
        │  │  Eliminar Proyecto                          │      │
        │  └──────────────────────────────────────────────┘      │
        │                                                         │
        │  ┌──────────────────────────────────────────────┐      │
        │  │  Gestionar Usuarios                         │      │
        │  └──────────────────────────────────────────────┘      │
        │                                                         │
        │  ┌──────────────────────────────────────────────┐      │
        │  │  Asignar Miembros a Proyecto                │      │
        │  └──────────────────────────────────────────────┘      │
        │                                                         │
        │  ┌──────────────────────────────────────────────┐      │
        │  │  Cargar Archivos Multimedia                 │      │
        │  └──────────────────────────────────────────────┘      │
        │                                                         │
        │  ┌──────────────────────────────────────────────┐      │
        │  │  Eliminar Archivos                          │      │
        │  └──────────────────────────────────────────────┘      │
        │                                                         │
        │  ┌──────────────────────────────────────────────┐      │
        │  │  Ver Panel de Administración               │      │
        │  └──────────────────────────────────────────────┘      │
        │                                                         │
        │  ┌──────────────────────────────────────────────┐      │
        │  │  Ver Estadísticas                            │      │
        │  └──────────────────────────────────────────────┘      │
        │                                                         │
        │  ┌──────────────────────────────────────────────┐      │
        │  │  Editar Información como Miembro            │      │
        │  └──────────────────────────────────────────────┘      │
        │                                                         │
        │  ┌──────────────────────────────────────────────┐      │
        │  │  Ver Panel de Investigador                  │      │
        │  └──────────────────────────────────────────────┘      │
```

## 2. Casos de Uso por Actor

### 2.1. Casos de Uso del Administrador

#### UC-ADM-01: Gestionar Usuarios
- **Actor**: Administrador
- **Descripción**: Crear, editar, eliminar y restaurar usuarios del sistema
- **Precondiciones**: Usuario autenticado como Administrador
- **Flujo principal**:
  1. Administrador accede al panel de gestión de usuarios
  2. Sistema muestra listado de usuarios
  3. Administrador puede crear, editar, eliminar o restaurar usuarios
  4. Sistema valida y procesa la acción
  5. Sistema muestra confirmación

#### UC-ADM-02: Gestionar Proyectos
- **Actor**: Administrador
- **Descripción**: Crear, editar y eliminar cualquier proyecto
- **Precondiciones**: Usuario autenticado como Administrador
- **Flujo principal**:
  1. Administrador accede a gestión de proyectos
  2. Administrador puede crear, editar o eliminar proyectos
  3. Sistema procesa la acción
  4. Sistema muestra confirmación

#### UC-ADM-03: Ver Panel de Administración
- **Actor**: Administrador
- **Descripción**: Acceder al dashboard con estadísticas y opciones de administración
- **Precondiciones**: Usuario autenticado como Administrador
- **Flujo principal**:
  1. Administrador inicia sesión
  2. Sistema redirige al panel de administración
  3. Sistema muestra estadísticas y opciones

#### UC-ADM-04: Ver Estadísticas
- **Actor**: Administrador
- **Descripción**: Ver estadísticas generales del sistema
- **Precondiciones**: Usuario autenticado como Administrador
- **Flujo principal**:
  1. Administrador accede a estadísticas
  2. Sistema muestra métricas del sistema

### 2.2. Casos de Uso del Investigador

#### UC-INV-01: Crear Proyecto
- **Actor**: Investigador
- **Descripción**: Crear un nuevo proyecto de investigación
- **Precondiciones**: Usuario autenticado como Investigador
- **Flujo principal**:
  1. Investigador accede a "Crear Proyecto"
  2. Investigador completa formulario
  3. Investigador asigna miembros (opcional)
  4. Investigador asocia ODS (opcional)
  5. Investigador carga archivos (opcional)
  6. Investigador envía formulario
  7. Sistema valida y guarda
  8. Sistema muestra confirmación

#### UC-INV-02: Editar Proyecto
- **Actor**: Investigador
- **Descripción**: Editar proyectos en los que participa
- **Precondiciones**: 
  - Usuario autenticado como Investigador
  - Investigador es miembro del proyecto
- **Flujo principal**:
  1. Investigador accede al proyecto
  2. Investigador selecciona "Editar"
  3. Investigador modifica información
  4. Investigador guarda cambios
  5. Sistema valida y actualiza
  6. Sistema muestra confirmación

#### UC-INV-03: Editar Información como Miembro
- **Actor**: Investigador
- **Descripción**: Editar su propia información en proyectos donde participa
- **Precondiciones**: 
  - Usuario autenticado como Investigador
  - Investigador es miembro del proyecto
- **Flujo principal**:
  1. Investigador accede a proyecto donde es miembro
  2. Investigador selecciona editar su información
  3. Investigador modifica institución, especialidad o bio
  4. Investigador guarda cambios
  5. Sistema actualiza información

#### UC-INV-04: Ver Panel de Investigador
- **Actor**: Investigador
- **Descripción**: Acceder al dashboard del investigador
- **Precondiciones**: Usuario autenticado como Investigador
- **Flujo principal**:
  1. Investigador inicia sesión
  2. Sistema redirige al panel de investigador
  3. Sistema muestra proyectos del investigador

### 2.3. Casos de Uso del Usuario Autenticado

#### UC-USR-01: Crear Proyecto
- **Actor**: Usuario Autenticado
- **Descripción**: Crear un nuevo proyecto
- **Precondiciones**: Usuario autenticado
- **Flujo principal**: Similar a UC-INV-01

#### UC-USR-02: Consultar Proyectos
- **Actor**: Usuario Autenticado
- **Descripción**: Ver listado de proyectos disponibles
- **Precondiciones**: Usuario autenticado
- **Flujo principal**:
  1. Usuario accede a listado de proyectos
  2. Sistema muestra proyectos
  3. Usuario puede buscar y filtrar

#### UC-USR-03: Ver Detalle de Proyecto
- **Actor**: Usuario Autenticado
- **Descripción**: Ver información completa de un proyecto
- **Precondiciones**: Usuario autenticado
- **Flujo principal**:
  1. Usuario selecciona proyecto
  2. Sistema muestra información completa
  3. Usuario puede ver documentos, videos, galería

#### UC-USR-04: Buscar Proyectos
- **Actor**: Usuario Autenticado
- **Descripción**: Buscar proyectos por término
- **Precondiciones**: Usuario autenticado
- **Flujo principal**:
  1. Usuario ingresa término de búsqueda
  2. Sistema busca en título, resumen, línea
  3. Sistema muestra resultados

#### UC-USR-05: Filtrar Proyectos
- **Actor**: Usuario Autenticado
- **Descripción**: Filtrar proyectos por estado o línea
- **Precondiciones**: Usuario autenticado
- **Flujo principal**:
  1. Usuario selecciona filtro
  2. Sistema aplica filtro
  3. Sistema muestra resultados filtrados

#### UC-USR-06: Gestionar Perfil Personal
- **Actor**: Usuario Autenticado
- **Descripción**: Actualizar información personal
- **Precondiciones**: Usuario autenticado
- **Flujo principal**:
  1. Usuario accede a perfil
  2. Usuario modifica información
  3. Usuario guarda cambios
  4. Sistema actualiza perfil

### 2.4. Casos de Uso Compartidos

#### UC-COM-01: Autenticarse
- **Actor**: Todos los usuarios
- **Descripción**: Iniciar sesión en el sistema
- **Precondiciones**: Usuario registrado
- **Flujo principal**:
  1. Usuario accede a login
  2. Usuario ingresa credenciales
  3. Sistema valida credenciales
  4. Sistema inicia sesión
  5. Sistema redirige según rol

#### UC-COM-02: Registrarse
- **Actor**: Usuario Público
- **Descripción**: Crear cuenta en el sistema
- **Precondiciones**: No autenticado
- **Flujo principal**:
  1. Usuario accede a registro
  2. Usuario completa formulario
  3. Sistema valida datos
  4. Sistema crea cuenta
  5. Sistema envía email de verificación

#### UC-COM-03: Recuperar Contraseña
- **Actor**: Todos los usuarios
- **Descripción**: Solicitar recuperación de contraseña
- **Precondiciones**: Usuario registrado
- **Flujo principal**:
  1. Usuario accede a recuperación
  2. Usuario ingresa email
  3. Sistema envía link de recuperación
  4. Usuario cambia contraseña

#### UC-COM-04: Cargar Archivos Multimedia
- **Actor**: Administrador, Investigador, Usuario (al crear proyecto)
- **Descripción**: Subir archivos (imágenes, videos, PDFs)
- **Precondiciones**: Usuario autenticado con permisos
- **Flujo principal**:
  1. Usuario selecciona archivo
  2. Sistema valida tipo y tamaño
  3. Sistema guarda archivo
  4. Sistema asocia archivo con proyecto

#### UC-COM-05: Eliminar Archivos
- **Actor**: Administrador, Investigador (en sus proyectos)
- **Descripción**: Eliminar archivos asociados a proyectos
- **Precondiciones**: Usuario con permisos
- **Flujo principal**:
  1. Usuario selecciona archivo a eliminar
  2. Sistema solicita confirmación
  3. Usuario confirma
  4. Sistema elimina archivo

## 3. Relaciones entre Casos de Uso

### 3.1. Inclusión (<<include>>)

- **Autenticarse** es incluido en todos los casos de uso que requieren autenticación
- **Validar Datos** es incluido en casos de uso de creación/edición
- **Verificar Permisos** es incluido en casos de uso que requieren roles específicos

### 3.2. Extensión (<<extend>>)

- **Ver Detalle de Proyecto** puede extenderse con "Descargar Documento"
- **Crear Proyecto** puede extenderse con "Generar Traducción Automática"

### 3.3. Generalización

- **Gestionar Proyectos** es generalización de:
  - Crear Proyecto
  - Editar Proyecto
  - Eliminar Proyecto

## 4. Priorización de Casos de Uso

### Alta Prioridad (Core)
- Autenticarse
- Crear Proyecto
- Consultar Proyectos
- Ver Detalle de Proyecto
- Gestionar Usuarios (Administrador)
- Editar Proyecto (Investigador)

### Media Prioridad
- Buscar Proyectos
- Filtrar Proyectos
- Cargar Archivos
- Gestionar Perfil

### Baja Prioridad
- Ver Estadísticas
- Eliminar Archivos
- Editar Información como Miembro
