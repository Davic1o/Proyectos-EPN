# Informe sobre React

## 1. Introducción

Este documento describe el uso de React en el sistema de gestión de proyectos de investigación. React es una biblioteca JavaScript para construir interfaces de usuario, y en este proyecto se utiliza junto con Inertia.js para crear una experiencia de usuario moderna y reactiva.

## 2. ¿Qué es React?

### 2.1. Concepto

React es una biblioteca JavaScript desarrollada por Facebook (Meta) para construir interfaces de usuario. Permite crear componentes reutilizables que manejan su propio estado y se actualizan automáticamente cuando los datos cambian.

### 2.2. Características Principales

1. **Componentes**: Bloques de construcción reutilizables
2. **Virtual DOM**: Actualizaciones eficientes del DOM
3. **Unidireccional**: Flujo de datos de arriba hacia abajo
4. **Declarativo**: Describe cómo debe verse la UI
5. **JSX**: Sintaxis que combina JavaScript y HTML

## 3. Componentes

### 3.1. Concepto de Componentes

Un componente React es una función o clase que retorna elementos JSX. Los componentes permiten dividir la UI en piezas independientes y reutilizables.

### 3.2. Componente Funcional

**Ejemplo Básico**:

```jsx
function ProyectoCard({ proyecto }) {
    return (
        <div className="card">
            <h3>{proyecto.titulo}</h3>
            <p>{proyecto.resumen}</p>
        </div>
    );
}
```

### 3.3. Componente con Inertia

**Ejemplo con Props de Inertia**:

```jsx
import { Head, Link } from '@inertiajs/react';

export default function ProyectosIndex({ proyectos }) {
    return (
        <div>
            <Head title="Proyectos" />
            <h1>Listado de Proyectos</h1>
            {proyectos.data.map(proyecto => (
                <Link key={proyecto.id} href={`/proyectos/${proyecto.slug}`}>
                    <ProyectoCard proyecto={proyecto} />
                </Link>
            ))}
        </div>
    );
}
```

### 3.4. Componentes Reutilizables

**Ubicación**: `resources/js/Components/`

**Ejemplos en el Proyecto**:
- `PrimaryButton.jsx`: Botón primario reutilizable
- `TextInput.jsx`: Input de texto con estilos
- `Modal.jsx`: Modal reutilizable
- `Dropdown.jsx`: Menú desplegable

**Ejemplo**:

```jsx
// resources/js/Components/PrimaryButton.jsx
export default function PrimaryButton({ className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            className={`btn-primary ${className}`}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
```

## 4. Props

### 4.1. ¿Qué son las Props?

Props (propiedades) son datos que se pasan de un componente padre a un componente hijo. Son de solo lectura y permiten que los componentes sean reutilizables.

### 4.2. Pasar Props

**Componente Padre**:

```jsx
function ProyectosList({ proyectos }) {
    return (
        <div>
            {proyectos.map(proyecto => (
                <ProyectoCard 
                    key={proyecto.id}
                    proyecto={proyecto}
                    showDetails={true}
                />
            ))}
        </div>
    );
}
```

**Componente Hijo**:

```jsx
function ProyectoCard({ proyecto, showDetails }) {
    return (
        <div>
            <h3>{proyecto.titulo}</h3>
            {showDetails && <p>{proyecto.resumen}</p>}
        </div>
    );
}
```

### 4.3. Props con Inertia

**Props desde Backend**:

```php
// En el Controlador
return Inertia::render('Proyectos/Index', [
    'proyectos' => $proyectos,
    'filters' => $request->only(['search', 'estado']),
]);
```

**Uso en Componente**:

```jsx
export default function Index({ proyectos, filters }) {
    return (
        <div>
            {/* Usar proyectos y filters */}
        </div>
    );
}
```

### 4.4. Props por Defecto

```jsx
function Button({ variant = 'primary', size = 'md', children }) {
    return (
        <button className={`btn-${variant} btn-${size}`}>
            {children}
        </button>
    );
}
```

### 4.5. Destructuring de Props

```jsx
// ✅ Recomendado
function ProyectoCard({ proyecto, showDetails }) {
    // ...
}

// ❌ No recomendado
function ProyectoCard(props) {
    // props.proyecto, props.showDetails
}
```

## 5. Estados

### 5.1. ¿Qué es el Estado?

El estado (state) es datos que pueden cambiar durante la vida del componente. Cuando el estado cambia, React re-renderiza el componente automáticamente.

### 5.2. Hook useState

**Uso Básico**:

```jsx
import { useState } from 'react';

function SearchForm() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />
    );
}
```

### 5.3. Estado con Múltiples Valores

```jsx
function ProyectoForm() {
    const [formData, setFormData] = useState({
        titulo: '',
        resumen: '',
        estado: 'Propuesta',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <form>
            <input
                name="titulo"
                value={formData.titulo}
                onChange={handleChange}
            />
        </form>
    );
}
```

### 5.4. Estado con useForm de Inertia

**Mejor para Formularios**:

```jsx
import { useForm } from '@inertiajs/react';

function CrearProyecto() {
    const { data, setData, post, processing, errors } = useForm({
        titulo: '',
        resumen: '',
        estado: 'Propuesta',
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
        </form>
    );
}
```

### 5.5. Estado Local vs Estado Global

**Estado Local** (useState):
- Solo afecta al componente
- Se pierde al desmontar
- Útil para UI temporal

**Estado Global** (Context API o Inertia):
- Compartido entre componentes
- Persiste durante navegación
- Útil para datos de aplicación

## 6. Hooks Adicionales

### 6.1. useEffect

**Ejemplo**:

```jsx
import { useEffect, useState } from 'react';

function ProyectoDetalle({ proyectoId }) {
    const [proyecto, setProyecto] = useState(null);

    useEffect(() => {
        // Cargar datos cuando componente se monta
        fetch(`/api/proyectos/${proyectoId}`)
            .then(res => res.json())
            .then(data => setProyecto(data));
    }, [proyectoId]); // Solo cuando proyectoId cambia

    if (!proyecto) return <div>Cargando...</div>;

    return <div>{proyecto.titulo}</div>;
}
```

### 6.2. useCallback

**Optimización**:

```jsx
import { useCallback } from 'react';

function ProyectosList({ proyectos, onSelect }) {
    const handleSelect = useCallback((id) => {
        onSelect(id);
    }, [onSelect]);

    return (
        <div>
            {proyectos.map(proyecto => (
                <div key={proyecto.id} onClick={() => handleSelect(proyecto.id)}>
                    {proyecto.titulo}
                </div>
            ))}
        </div>
    );
}
```

### 6.3. useMemo

**Memoización**:

```jsx
import { useMemo } from 'react';

function ProyectosList({ proyectos, filter }) {
    const filteredProyectos = useMemo(() => {
        return proyectos.filter(p => p.estado === filter);
    }, [proyectos, filter]);

    return (
        <div>
            {filteredProyectos.map(proyecto => (
                <div key={proyecto.id}>{proyecto.titulo}</div>
            ))}
        </div>
    );
}
```

## 7. Eventos

### 7.1. Manejo de Eventos

```jsx
function Button() {
    const handleClick = (e) => {
        e.preventDefault();
        console.log('Click!');
    };

    return <button onClick={handleClick}>Click me</button>;
}
```

### 7.2. Eventos de Formulario

```jsx
function Form() {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Procesar formulario
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" />
            <button type="submit">Enviar</button>
        </form>
    );
}
```

## 8. Renderizado Condicional

### 8.1. Operador Ternario

```jsx
function ProyectoCard({ proyecto }) {
    return (
        <div>
            <h3>{proyecto.titulo}</h3>
            {proyecto.estado === 'Finalizado' ? (
                <span className="badge-success">Finalizado</span>
            ) : (
                <span className="badge-warning">En progreso</span>
            )}
        </div>
    );
}
```

### 8.2. Operador &&

```jsx
function ProyectoCard({ proyecto, showDetails }) {
    return (
        <div>
            <h3>{proyecto.titulo}</h3>
            {showDetails && <p>{proyecto.resumen}</p>}
            {proyecto.miembros && proyecto.miembros.length > 0 && (
                <div>Miembros: {proyecto.miembros.length}</div>
            )}
        </div>
    );
}
```

## 9. Listas y Keys

### 9.1. Renderizar Listas

```jsx
function ProyectosList({ proyectos }) {
    return (
        <div>
            {proyectos.map(proyecto => (
                <ProyectoCard 
                    key={proyecto.id}
                    proyecto={proyecto}
                />
            ))}
        </div>
    );
}
```

### 9.2. Importancia de Keys

- Keys ayudan a React identificar qué items han cambiado
- Deben ser únicos entre siblings
- No usar índices si el orden puede cambiar

## 10. Estructura del Proyecto

### 10.1. Organización de Componentes

```
resources/js/
├── Components/          # Componentes reutilizables
│   ├── PrimaryButton.jsx
│   ├── TextInput.jsx
│   └── Modal.jsx
├── Pages/              # Páginas (vistas)
│   ├── Admin/
│   ├── Auth/
│   └── Landing/
├── Layouts/            # Layouts de página
│   ├── AuthenticatedLayout.jsx
│   └── GuestLayout.jsx
└── app.jsx             # Punto de entrada
```

### 10.2. Convenciones de Nombres

- **Componentes**: PascalCase (`ProyectoCard.jsx`)
- **Hooks**: camelCase con prefijo `use` (`useProyecto.js`)
- **Utilidades**: camelCase (`formatDate.js`)

## 11. Integración con Inertia.js

### 11.1. Componentes de Página

```jsx
import { Head, Link } from '@inertiajs/react';

export default function Index({ proyectos }) {
    return (
        <div>
            <Head title="Proyectos" />
            {/* Contenido */}
        </div>
    );
}
```

### 11.2. Navegación

```jsx
import { Link, router } from '@inertiajs/react';

// Link
<Link href="/proyectos/1">Ver Proyecto</Link>

// Programática
router.post('/proyectos', data);
```

### 11.3. Formularios

```jsx
import { useForm } from '@inertiajs/react';

const { data, setData, post, errors } = useForm({...});
```

## 12. Estilos con Tailwind CSS

### 12.1. Clases Utility

```jsx
function Button() {
    return (
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Click me
        </button>
    );
}
```

### 12.2. Responsive

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {/* Contenido */}
</div>
```

## 13. Mejores Prácticas

1. **Componentes Pequeños**:
   - Un componente, una responsabilidad
   - Fácil de entender y mantener

2. **Props Inmutables**:
   - No modificar props directamente
   - Usar estado local si necesitas modificar

3. **Keys en Listas**:
   - Siempre usar keys únicas
   - No usar índices si el orden cambia

4. **Hooks al Inicio**:
   - Llamar hooks al inicio del componente
   - No dentro de condicionales

5. **Separar Lógica**:
   - Lógica de negocio en hooks personalizados
   - Componentes solo para presentación

## 14. Rendimiento

### 14.1. React.memo

```jsx
const ProyectoCard = React.memo(function ProyectoCard({ proyecto }) {
    return <div>{proyecto.titulo}</div>;
});
```

### 14.2. useMemo y useCallback

- Usar para cálculos costosos
- Evitar re-renders innecesarios

## 15. Conclusión

React proporciona una base sólida para construir interfaces de usuario modernas y reactivas. En este proyecto, React se integra perfectamente con Inertia.js para crear una experiencia de usuario fluida, manteniendo el código organizado, reutilizable y fácil de mantener. Los componentes, props y estados permiten construir una aplicación escalable y eficiente.
