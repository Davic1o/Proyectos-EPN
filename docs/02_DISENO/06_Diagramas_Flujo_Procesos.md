# Diagramas de Flujo de Procesos Principales

## 1. Flujo de Creación de Proyecto

```
                    [INICIO]
                       │
                       ▼
            ┌──────────────────────┐
            │ ¿Usuario Autenticado? │
            └──────────────────────┘
                       │
            ┌──────────┴──────────┐
            │ NO                  │ SÍ
            ▼                     ▼
    [Redirigir a Login]   [Mostrar Formulario]
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ Completar Información   │
                    │ Básica                  │
                    └─────────────────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ ¿Datos Válidos?         │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    ▼                         ▼
            [Mostrar Errores]        [Continuar]
                    │                         │
                    └─────────────┬───────────┘
                                  ▼
                    ┌─────────────────────────┐
                    │ Configurar Hero Section │
                    │ (Opcional)              │
                    └─────────────────────────┘
                                  ▼
                    ┌─────────────────────────┐
                    │ Agregar Enlaces         │
                    │ (Opcional)              │
                    └─────────────────────────┘
                                  ▼
                    ┌─────────────────────────┐
                    │ Definir Objetivos y      │
                    │ Resultados              │
                    └─────────────────────────┘
                                  ▼
                    ┌─────────────────────────┐
                    │ Asignar Miembros        │
                    │ (Opcional)              │
                    └─────────────────────────┘
                                  ▼
                    ┌─────────────────────────┐
                    │ Asociar ODS             │
                    │ (Opcional)              │
                    └─────────────────────────┘
                                  ▼
                    ┌─────────────────────────┐
                    │ Cargar Archivos         │
                    │ (Opcional)              │
                    └─────────────────────────┘
                                  ▼
                    ┌─────────────────────────┐
                    │ ¿Enviar Formulario?     │
                    └─────────────────────────┘
                                  │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Validar Todos los │
                    │              │ Datos            │
                    │              └──────────────────┘
                    │                         │
                    │              ┌──────────┴──────────┐
                    │              │ ¿Válido?            │
                    │              └──────────┴──────────┘
                    │                         │
                    │              ┌──────────┴──────────┐
                    │              │ NO                  │ SÍ
                    │              ▼                     ▼
                    │      [Mostrar Errores]    [Generar Slug]
                    │                                    │
                    │                                    ▼
                    │                          ┌──────────────────┐
                    │                          │ Guardar en BD   │
                    │                          └──────────────────┘
                    │                                    │
                    │                                    ▼
                    │                          ┌──────────────────┐
                    │                          │ Almacenar        │
                    │                          │ Archivos         │
                    │                          └──────────────────┘
                    │                                    │
                    │                                    ▼
                    │                          ┌──────────────────┐
                    │                          │ Crear Relaciones │
                    │                          └──────────────────┘
                    │                                    │
                    │                                    ▼
                    │                          ┌──────────────────┐
                    │                          │ Generar           │
                    │                          │ Traducciones     │
                    │                          │ (Automático)     │
                    │                          └──────────────────┘
                    │                                    │
                    │                                    ▼
                    │                          ┌──────────────────┐
                    │                          │ Mostrar          │
                    │                          │ Confirmación     │
                    │                          └──────────────────┘
                    │                                    │
                    └────────────────────────────────────┘
                                    │
                                    ▼
                              [FIN]
```

## 2. Flujo de Edición de Proyecto

```
                    [INICIO]
                       │
                       ▼
            ┌──────────────────────┐
            │ ¿Usuario Autenticado? │
            └──────────────────────┘
                       │
            ┌──────────┴──────────┐
            │ NO                  │ SÍ
            ▼                     ▼
    [Redirigir a Login]   [Cargar Proyecto]
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ ¿Tiene Permisos?        │
                    │ (Admin o Miembro)       │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    ▼                         ▼
            [Error: Sin Permisos]    [Cargar Datos]
                                            │
                                            ▼
                    ┌─────────────────────────┐
                    │ Mostrar Formulario con  │
                    │ Datos Actuales         │
                    └─────────────────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ Usuario Modifica Datos  │
                    └─────────────────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ ¿Guardar Cambios?       │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Validar Datos    │
                    │              └──────────────────┘
                    │                         │
                    │              ┌──────────┴──────────┐
                    │              │ ¿Válido?            │
                    │              └──────────┴──────────┘
                    │                         │
                    │              ┌──────────┴──────────┐
                    │              │ NO                  │ SÍ
                    │              ▼                     ▼
                    │      [Mostrar Errores]    [Actualizar BD]
                    │                                    │
                    │                                    ▼
                    │                          ┌──────────────────┐
                    │                          │ Actualizar       │
                    │                          │ Archivos (si     │
                    │                          │ hay cambios)     │
                    │                          └──────────────────┘
                    │                                    │
                    │                                    ▼
                    │                          ┌──────────────────┐
                    │                          │ Actualizar        │
                    │                          │ Relaciones        │
                    │                          └──────────────────┘
                    │                                    │
                    │                                    ▼
                    │                          ┌──────────────────┐
                    │                          │ Actualizar        │
                    │                          │ Traducciones      │
                    │                          │ (si hay cambios)   │
                    │                          └──────────────────┘
                    │                                    │
                    │                                    ▼
                    │                          ┌──────────────────┐
                    │                          │ Mostrar           │
                    │                          │ Confirmación      │
                    │                          └──────────────────┘
                    │                                    │
                    └────────────────────────────────────┘
                                    │
                                    ▼
                              [FIN]
```

## 3. Flujo de Carga de Archivos

```
                    [INICIO]
                       │
                       ▼
            ┌──────────────────────┐
            │ Usuario Selecciona   │
            │ Archivo              │
            └──────────────────────┘
                       │
                       ▼
            ┌──────────────────────┐
            │ ¿Tipo de Archivo     │
            │ Válido?              │
            └──────────────────────┘
                       │
            ┌──────────┴──────────┐
            │ NO                  │ SÍ
            ▼                     ▼
    [Error: Tipo Inválido]  [Validar Tamaño]
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ ¿Tamaño Válido?         │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    ▼                         ▼
            [Error: Tamaño      [Generar Nombre
             Excede Límite]      Único]
                                            │
                                            ▼
                    ┌─────────────────────────┐
                    │ Determinar Ruta de      │
                    │ Almacenamiento          │
                    │ según Tipo              │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
                    ▼                         ▼
        ┌──────────────────┐    ┌──────────────────┐
        │ proyectos/hero/  │    │ proyectos/pdfs/ │
        │ proyectos/galeria/│    │ proyectos/videos/│
        └──────────────────┘    └──────────────────┘
                    │                         │
                    └────────────┬────────────┘
                                 ▼
                    ┌─────────────────────────┐
                    │ Guardar Archivo en      │
                    │ Storage                 │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ ¿Guardado Exitoso?     │
                    └────────────┴────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    ▼                         ▼
            [Error: No se pudo    [Crear Registro
             guardar]              en BD]
                                            │
                                            ▼
                    ┌─────────────────────────┐
                    │ Generar URL Pública     │
                    └─────────────────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ Mostrar Preview         │
                    │ (si es imagen)         │
                    └─────────────────────────┘
                                 │
                                 ▼
                              [FIN]
```

## 4. Flujo de Búsqueda y Filtrado de Proyectos

```
                    [INICIO]
                       │
                       ▼
            ┌──────────────────────┐
            │ ¿Usuario Autenticado?│
            └──────────────────────┘
                       │
            ┌──────────┴──────────┐
            │ NO                  │ SÍ
            ▼                     ▼
    [Redirigir a Login]   [Mostrar Listado]
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ ¿Usuario Ingresa        │
                    │ Búsqueda o Filtro?     │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Aplicar Búsqueda │
                    │              │ o Filtro         │
                    │              └──────────────────┘
                    │                         │
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Ejecutar Query   │
                    │              │ en BD            │
                    │              └──────────────────┘
                    │                         │
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Cargar           │
                    │              │ Relaciones       │
                    │              │ (miembros, ODS)  │
                    │              └──────────────────┘
                    │                         │
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Aplicar          │
                    │              │ Paginación       │
                    │              └──────────────────┘
                    │                         │
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Retornar         │
                    │              │ Resultados       │
                    │              └──────────────────┘
                    │                         │
                    └─────────────────────────┘
                                    │
                                    ▼
                    ┌─────────────────────────┐
                    │ Mostrar Resultados      │
                    │ en Frontend             │
                    └─────────────────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ ¿Usuario Selecciona     │
                    │ Proyecto?               │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Cargar Detalle   │
                    │              │ de Proyecto       │
                    │              └──────────────────┘
                    │                         │
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Mostrar Página   │
                    │              │ de Detalle        │
                    │              └──────────────────┘
                    │                         │
                    └─────────────────────────┘
                                    │
                                    ▼
                              [FIN]
```

## 5. Flujo de Autenticación

```
                    [INICIO]
                       │
                       ▼
            ┌──────────────────────┐
            │ Usuario Accede a     │
            │ Login                │
            └──────────────────────┘
                       │
                       ▼
            ┌──────────────────────┐
            │ Usuario Ingresa      │
            │ Credenciales         │
            └──────────────────────┘
                       │
                       ▼
            ┌──────────────────────┐
            │ Validar Credenciales │
            └──────────────────────┘
                       │
            ┌──────────┴──────────┐
            │ NO                  │ SÍ
            ▼                     ▼
    [Mostrar Error]      [Verificar Email]
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ ¿Email Verificado?      │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    ▼                         ▼
            [Solicitar Verificación]  [Crear Sesión]
                                            │
                                            ▼
                    ┌─────────────────────────┐
                    │ Determinar Rol         │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
                    ▼                         ▼
        ┌──────────────────┐    ┌──────────────────┐
        │ Administrador    │    │ Investigador/    │
        │                  │    │ Usuario         │
        │ Redirigir a      │    │ Redirigir a     │
        │ Panel Admin      │    │ Dashboard       │
        └──────────────────┘    └──────────────────┘
                    │                         │
                    └────────────┬────────────┘
                                 ▼
                              [FIN]
```

## 6. Flujo de Traducción Automática

```
                    [INICIO]
                       │
                       ▼
            ┌──────────────────────┐
            │ Proyecto Creado o    │
            │ Modificado           │
            └──────────────────────┘
                       │
                       ▼
            ┌──────────────────────┐
            │ Detectar Campos      │
            │ Modificados          │
            └──────────────────────┘
                       │
                       ▼
            ┌──────────────────────┐
            │ ¿Hay Campos para     │
            │ Traducir?            │
            └──────────────────────┘
                       │
            ┌──────────┴──────────┐
            │ NO                  │ SÍ
            ▼                     ▼
        [FIN]            [Preparar Textos]
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ Conectar con Google      │
                    │ Cloud Translate          │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ ¿Conexión Exitosa?      │
                    └────────────┴────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    ▼                         ▼
            [Registrar Error]    [Enviar Textos]
                                            │
                                            ▼
                    ┌─────────────────────────┐
                    │ Recibir Traducciones    │
                    └─────────────────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ Guardar en Tabla        │
                    │ _translations           │
                    └─────────────────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ Asociar con Locale 'en' │
                    └─────────────────────────┘
                                 │
                                 ▼
                              [FIN]
```

## 7. Flujo de Gestión de Miembros

```
                    [INICIO]
                       │
                       ▼
            ┌──────────────────────┐
            │ Usuario Accede a     │
            │ Gestión de Miembros  │
            └──────────────────────┘
                       │
                       ▼
            ┌──────────────────────┐
            │ ¿Tiene Permisos?     │
            │ (Admin o Miembro)    │
            └──────────────────────┘
                       │
            ┌──────────┴──────────┐
            │ NO                  │ SÍ
            ▼                     ▼
    [Error: Sin Permisos]  [Mostrar Miembros]
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ ¿Agregar Miembro?        │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Seleccionar      │
                    │              │ Usuario          │
                    │              └──────────────────┘
                    │                         │
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Asignar Rol      │
                    │              └──────────────────┘
                    │                         │
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Completar Info   │
                    │              │ (institución, etc)│
                    │              └──────────────────┘
                    │                         │
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Guardar en BD    │
                    │              └──────────────────┘
                    │                         │
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Actualizar Vista │
                    │              └──────────────────┘
                    │                         │
                    └─────────────────────────┘
                                    │
                                    ▼
                    ┌─────────────────────────┐
                    │ ¿Editar o Eliminar?      │
                    └─────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │ NO                      │ SÍ
                    │                         ▼
                    │              ┌──────────────────┐
                    │              │ Procesar Acción  │
                    │              └──────────────────┘
                    │                         │
                    └─────────────────────────┘
                                    │
                                    ▼
                              [FIN]
```
