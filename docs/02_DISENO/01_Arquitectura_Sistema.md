# Documento de Arquitectura del Sistema

## 1. Arquitectura General

### 1.1. Stack Tecnológico

El sistema está construido utilizando una arquitectura moderna de tres capas:

**Backend**:
- **Laravel 10.x**: Framework PHP para el backend
- **PHP 8.1+**: Lenguaje de programación del servidor
- **MySQL/PostgreSQL**: Sistema de gestión de base de datos

**Frontend**:
- **React 18.x**: Biblioteca JavaScript para la interfaz de usuario
- **Inertia.js**: Bridge entre Laravel y React
- **Tailwind CSS**: Framework de estilos utility-first
- **Vite**: Build tool y bundler

**Servicios Externos**:
- **Google Cloud Translate**: Servicio de traducción automática

### 1.2. Patrón Arquitectónico

El sistema sigue el patrón **MVC (Modelo-Vista-Controlador)** adaptado para trabajar con Inertia.js:

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTE (Navegador)                   │
│  ┌───────────────────────────────────────────────────┐  │
│  │         React Components (Frontend)               │  │
│  │  - Páginas (Pages)                                │  │
│  │  - Componentes reutilizables                     │  │
│  │  - Layouts                                        │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                        ↕ HTTP Requests
                        ↕ Inertia.js
┌─────────────────────────────────────────────────────────┐
│                    SERVIDOR (Laravel)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  Routes      │→ │ Controllers  │→ │   Models     │  │
│  │  (web.php)   │  │              │  │              │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│         │                  │                  │         │
│         └──────────────────┴──────────────────┘         │
│                          │                               │
│                  ┌───────▼────────┐                      │
│                  │  Base de Datos │                      │
│                  │   (MySQL/     │                      │
│                  │  PostgreSQL)   │                      │
│                  └────────────────┘                      │
└─────────────────────────────────────────────────────────┘
```

### 1.3. Flujo de Datos

1. **Request del Cliente**:
   - Usuario interactúa con componente React
   - Inertia.js envía request HTTP a Laravel

2. **Procesamiento en Laravel**:
   - Route recibe request y lo dirige al Controller apropiado
   - Controller procesa lógica de negocio
   - Controller consulta Modelos para acceder a datos
   - Modelos interactúan con Base de Datos

3. **Respuesta**:
   - Controller retorna datos usando `Inertia::render()`
   - Inertia.js envía datos como JSON al frontend
   - React actualiza componentes con nuevos datos
   - No hay recarga completa de página (SPA-like)

## 2. Justificación Tecnológica

### 2.1. Laravel Framework

**Razones de elección**:
- **Madurez y estabilidad**: Framework probado y ampliamente utilizado
- **Ecosistema rico**: Gran cantidad de paquetes y recursos disponibles
- **ORM Eloquent**: Facilita trabajo con base de datos
- **Sistema de autenticación**: Laravel Breeze proporciona autenticación lista para usar
- **Migraciones**: Sistema robusto para gestión de esquema de BD
- **Seguridad**: Protecciones integradas contra vulnerabilidades comunes
- **Comunidad**: Gran comunidad y documentación extensa

**Ventajas**:
- Desarrollo rápido de aplicaciones
- Código limpio y mantenible
- Buenas prácticas integradas
- Sistema de rutas flexible
- Middleware para lógica transversal

### 2.2. Inertia.js

**Razones de elección**:
- **Mejor de ambos mundos**: Combina simplicidad de aplicaciones tradicionales con experiencia de SPA
- **Sin API necesaria**: No requiere construir API REST separada
- **Comparte autenticación**: Usa sesiones de Laravel directamente
- **SEO friendly**: Mejor que SPA puro para SEO
- **Desarrollo más rápido**: Menos código que SPA tradicional

**Ventajas**:
- No necesita construir API REST
- Autenticación basada en sesiones (más seguro)
- Menos complejidad que SPA tradicional
- Mejor rendimiento inicial que SPA puro
- Fácil integración con Laravel

**Desventajas mitigadas**:
- Limitaciones de navegación SPA: Aceptable para este proyecto
- Estado global: No es crítico para esta aplicación

### 2.3. React

**Razones de elección**:
- **Componentes reutilizables**: Facilita desarrollo y mantenimiento
- **Ecosistema rico**: Gran cantidad de librerías disponibles
- **Comunidad grande**: Muchos recursos y soporte
- **Rendimiento**: Virtual DOM para actualizaciones eficientes
- **Flexibilidad**: Permite construir interfaces complejas

**Ventajas**:
- Componentes modulares y reutilizables
- Fácil de mantener y escalar
- Gran ecosistema de librerías
- Buen rendimiento
- Ampliamente utilizado y documentado

### 2.4. Tailwind CSS

**Razones de elección**:
- **Utility-first**: Desarrollo rápido sin escribir CSS personalizado
- **Responsive**: Clases responsive integradas
- **Consistencia**: Diseño consistente sin esfuerzo
- **Tamaño pequeño**: Solo incluye clases usadas en build final
- **Flexibilidad**: Fácil de personalizar

**Ventajas**:
- Desarrollo rápido de interfaces
- Diseño responsive fácil
- Consistencia visual
- Menor tamaño de CSS final
- Fácil de aprender

### 2.5. Vite

**Razones de elección**:
- **Rápido**: Build tool muy rápido
- **HMR (Hot Module Replacement)**: Recarga rápida en desarrollo
- **Integración con Laravel**: Plugin oficial de Laravel
- **Optimización**: Optimizaciones automáticas para producción

**Ventajas**:
- Desarrollo más rápido
- Mejor experiencia de desarrollo
- Builds optimizados
- Fácil configuración

## 3. Estructura de Directorios

### 3.1. Backend (Laravel)

```
app/
├── Console/          # Comandos Artisan
├── Exceptions/       # Manejo de excepciones
├── Http/
│   ├── Controllers/  # Controladores
│   │   ├── Admin/    # Controladores de administración
│   │   ├── Auth/     # Controladores de autenticación
│   │   ├── Investigator/ # Controladores de investigador
│   │   └── Landing/  # Controladores públicos
│   ├── Middleware/   # Middleware personalizado
│   └── Requests/     # Form Requests (validación)
├── Models/           # Modelos Eloquent
├── Observers/        # Observers de modelos
├── Providers/        # Service Providers
└── Services/         # Servicios de negocio

config/               # Archivos de configuración
database/
├── migrations/       # Migraciones de BD
└── seeders/          # Seeders de BD

routes/
├── web.php           # Rutas web
└── auth.php          # Rutas de autenticación

storage/
└── app/
    └── public/       # Archivos públicos almacenados
```

### 3.2. Frontend (React)

```
resources/
├── js/
│   ├── Components/   # Componentes reutilizables
│   ├── Layouts/      # Layouts de página
│   ├── Pages/        # Páginas (vistas)
│   │   ├── Admin/    # Páginas de administración
│   │   ├── Auth/     # Páginas de autenticación
│   │   ├── Investigator/ # Páginas de investigador
│   │   └── Landing/  # Páginas públicas
│   └── app.jsx       # Punto de entrada
└── css/
    └── app.css       # Estilos globales
```

## 4. Capas de la Aplicación

### 4.1. Capa de Presentación (Frontend)

**Responsabilidades**:
- Renderizar interfaz de usuario
- Capturar interacciones del usuario
- Enviar requests a través de Inertia.js
- Mostrar datos recibidos del backend
- Validación del lado del cliente (UX)

**Tecnologías**:
- React para componentes
- Inertia.js para comunicación
- Tailwind CSS para estilos
- Axios para requests HTTP (si es necesario)

### 4.2. Capa de Lógica de Negocio (Backend)

**Responsabilidades**:
- Procesar lógica de negocio
- Validar datos
- Gestionar autenticación y autorización
- Coordinar entre modelos y vistas
- Integrar con servicios externos

**Componentes**:
- **Controllers**: Lógica de control y coordinación
- **Services**: Lógica de negocio compleja
- **Middleware**: Lógica transversal (auth, roles, etc.)
- **Form Requests**: Validación de datos

### 4.3. Capa de Datos

**Responsabilidades**:
- Acceso a base de datos
- Definición de modelos y relaciones
- Migraciones y seeders
- Almacenamiento de archivos

**Componentes**:
- **Models**: Modelos Eloquent
- **Migrations**: Esquema de base de datos
- **Seeders**: Datos iniciales
- **Storage**: Sistema de archivos

## 5. Comunicación Frontend-Backend

### 5.1. Inertia.js como Bridge

Inertia.js actúa como puente entre Laravel y React:

1. **Request desde Frontend**:
   ```javascript
   router.post('/proyectos', data)
   ```

2. **Procesamiento en Backend**:
   ```php
   return Inertia::render('Proyectos/Index', ['proyectos' => $proyectos]);
   ```

3. **Respuesta al Frontend**:
   - Inertia envía datos como JSON
   - React actualiza componentes
   - No hay recarga de página

### 5.2. Autenticación

- Usa sesiones de Laravel (no tokens)
- Middleware de autenticación en rutas
- Datos de usuario disponibles en props de Inertia

## 6. Almacenamiento

### 6.1. Base de Datos

- **MySQL/PostgreSQL**: Base de datos relacional
- **Eloquent ORM**: Abstracción de acceso a datos
- **Migraciones**: Control de versiones del esquema
- **Soft Deletes**: Eliminación lógica de registros

### 6.2. Sistema de Archivos

- **Storage Local**: Archivos en `storage/app/public`
- **Enlaces Simbólicos**: Acceso público a archivos
- **Organización**: Carpetas por tipo de contenido
- **Nombres Únicos**: Prevención de conflictos

## 7. Seguridad

### 7.1. Autenticación

- Laravel Breeze para autenticación
- Hash de contraseñas (bcrypt)
- Verificación de email
- Recuperación de contraseña

### 7.2. Autorización

- Sistema de roles
- Middleware de verificación de roles
- Políticas de acceso (si se implementan)

### 7.3. Protecciones

- CSRF protection
- Validación de datos
- Sanitización de inputs
- Protección contra SQL injection (Eloquent)

## 8. Escalabilidad

### 8.1. Consideraciones Actuales

- Paginación en listados
- Consultas optimizadas
- Lazy loading de relaciones cuando es posible

### 8.2. Mejoras Futuras

- Sistema de caché (Redis)
- Optimización de consultas
- CDN para archivos estáticos
- Load balancing (si es necesario)

## 9. Despliegue

### 9.1. Requisitos del Servidor

- PHP 8.1 o superior
- Composer
- Node.js y npm
- MySQL/PostgreSQL
- Servidor web (Apache/Nginx)

### 9.2. Proceso de Despliegue

1. Clonar repositorio
2. Instalar dependencias (Composer, npm)
3. Configurar archivo .env
4. Ejecutar migraciones
5. Compilar assets (npm run build)
6. Configurar servidor web
7. Configurar enlace simbólico de storage
