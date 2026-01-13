import React, { useState, useEffect } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Menu, 
    X, 
    ChevronDown, 
    User, 
    LogOut, 
    Settings,
    LayoutDashboard,
    Folder,
    Users,
    FileText,
    Home
} from 'lucide-react';
import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';

export default function Authenticated({ user, header, children }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { url } = usePage();

    // Efecto de sombra al hacer scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Función para verificar si una ruta está activa
    const isActive = (routeName) => {
        if (typeof route === 'function') {
            return route().current(routeName);
        }
        // Fallback: verificar por URL
        const routeMap = {
            'admin.index': '/admin',
            'admin.proyectos.*': '/admin/proyectos',
            'admin.users.*': '/admin/users',
            'investigator.index': '/investigator',
            'investigator.proyectos.*': '/investigator/proyectos',
            'investigator.profile.*': '/investigator/profile',
        };
        const targetUrl = routeMap[routeName] || '';
        return url.startsWith(targetUrl);
    };

    // Navegación según rol
    const getNavItems = () => {
        if (user.role === 'Administrador') {
            return [
                { 
                    href: route('admin.index'), 
                    label: 'Administración', 
                    icon: LayoutDashboard,
                    active: isActive('admin.index')
                },
                { 
                    href: route('admin.proyectos.index'), 
                    label: 'Proyectos', 
                    icon: Folder,
                    active: isActive('admin.proyectos.*')
                },
                { 
                    href: route('admin.users.index'), 
                    label: 'Usuarios', 
                    icon: Users,
                    active: isActive('admin.users.*')
                },
            ];
        } else if (user.role === 'Investigador') {
            return [
                { 
                    href: route('investigator.index'), 
                    label: 'Panel', 
                    icon: LayoutDashboard,
                    active: isActive('investigator.index')
                },
                { 
                    href: route('investigator.proyectos.index'), 
                    label: 'Mis Proyectos', 
                    icon: Folder,
                    active: isActive('investigator.proyectos.*')
                },
                { 
                    href: route('investigator.profile.edit'), 
                    label: 'Mi Perfil', 
                    icon: User,
                    active: isActive('investigator.profile.*')
                },
            ];
        }
        return [];
    };

    const navItems = getNavItems();

    return (
        <div className="min-h-screen bg-neutral-50">
            <Head title={header || 'Panel'} />

            {/* HEADER */}
            <header
                className={[
                    'fixed top-0 inset-x-0 z-40 transition-all',
                    'bg-white border-b border-neutral-200',
                    scrolled ? 'shadow-md' : 'shadow-sm',
                ].join(' ')}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        {/* Logo y navegación */}
                        <div className="flex items-center gap-8">
                            <Link href="/" className="flex items-center gap-3 group">
                                <div className="h-9 w-9 rounded-lg bg-primary-700 shadow-sm group-hover:scale-105 transition-transform flex items-center justify-center">
                                    <Home className="w-5 h-5 text-white" />
                                </div>
                                <div className="leading-tight">
                                    <p className="text-base font-bold text-primary-700">
                                        Panel de Control
                                    </p>
                                    <p className="text-[11px] text-neutral-600">
                                        {user.role}
                                    </p>
                                </div>
                            </Link>

                            {/* Navegación escritorio */}
                            <nav className="hidden md:flex items-center gap-1">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={[
                                                'relative inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition',
                                                'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/60',
                                                item.active
                                                    ? 'bg-primary-700 text-white shadow-sm'
                                                    : 'text-neutral-700 hover:text-primary-700 hover:bg-primary-50',
                                            ].join(' ')}
                                        >
                                            <Icon className="w-4 h-4" />
                                            {item.label}
                                            {item.active && (
                                                <motion.span
                                                    layoutId="nav-underline"
                                                    className="absolute left-4 right-4 -bottom-0.5 h-[2px] rounded bg-white/80"
                                                />
                                            )}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>

                        {/* Menú de usuario */}
                        <div className="flex items-center gap-4">
                            <div className="hidden sm:block">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <button
                                            type="button"
                                            className="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 transition"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                                                <User className="w-4 h-4 text-primary-700" />
                                            </div>
                                            <span className="hidden lg:inline font-semibold">{user.name}</span>
                                            <ChevronDown className="w-4 h-4 text-neutral-500" />
                                        </button>
                                    </Dropdown.Trigger>
                                    <Dropdown.Content align="right" width="48">
                                        {user.role === 'Investigador' ? (
                                            <Dropdown.Link 
                                                href={route('investigator.profile.edit')} 
                                                className="flex items-center gap-2"
                                            >
                                                <User className="w-4 h-4" />
                                                Mi Perfil
                                            </Dropdown.Link>
                                        ) : (
                                            <Dropdown.Link 
                                                href={route('profile.edit')} 
                                                className="flex items-center gap-2"
                                            >
                                                <User className="w-4 h-4" />
                                                Perfil
                                            </Dropdown.Link>
                                        )}
                                        <Dropdown.Link 
                                            href={route('logout')} 
                                            method="post" 
                                            as="button"
                                            className="flex items-center gap-2 text-secondary-600 hover:text-secondary-700 hover:bg-secondary-50"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Cerrar Sesión
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>

                            {/* Botón menú móvil */}
                            <button
                                type="button"
                                onClick={() => setShowingNavigationDropdown((prev) => !prev)}
                                className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                                aria-label="Toggle navigation menu"
                            >
                                {showingNavigationDropdown ? (
                                    <X className="w-6 h-6" />
                                ) : (
                                    <Menu className="w-6 h-6" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Menú móvil */}
                <AnimatePresence>
                    {showingNavigationDropdown && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="md:hidden border-t border-neutral-200 bg-white"
                        >
                            <div className="px-4 py-2 space-y-1">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setShowingNavigationDropdown(false)}
                                            className={[
                                                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition',
                                                item.active
                                                    ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-700'
                                                    : 'text-neutral-700 hover:bg-neutral-50 hover:text-primary-700',
                                            ].join(' ')}
                                        >
                                            <Icon className="w-5 h-5" />
                                            {item.label}
                                        </Link>
                                    );
                                })}

                                {/* Información del usuario en móvil */}
                                <div className="pt-4 mt-4 border-t border-neutral-200">
                                    <div className="px-3 py-2">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                                                <User className="w-5 h-5 text-primary-700" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-sm text-neutral-900">{user.name}</div>
                                                <div className="text-xs text-neutral-500">{user.email}</div>
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            {user.role === 'Investigador' ? (
                                                <Link
                                                    href={route('investigator.profile.edit')}
                                                    onClick={() => setShowingNavigationDropdown(false)}
                                                    className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-neutral-700 hover:bg-neutral-50"
                                                >
                                                    <User className="w-4 h-4" />
                                                    Mi Perfil
                                                </Link>
                                            ) : (
                                                <Link
                                                    href={route('profile.edit')}
                                                    onClick={() => setShowingNavigationDropdown(false)}
                                                    className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-neutral-700 hover:bg-neutral-50"
                                                >
                                                    <User className="w-4 h-4" />
                                                    Perfil
                                                </Link>
                                            )}
                                            <Link
                                                href={route('logout')}
                                                method="post"
                                                as="button"
                                                onClick={() => setShowingNavigationDropdown(false)}
                                                className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-md text-sm text-secondary-600 hover:bg-secondary-50"
                                            >
                                                <LogOut className="w-4 h-4" />
                                                Cerrar Sesión
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* HEADER DE PÁGINA (si existe) */}
            {header && (
                <div className="bg-white border-b border-neutral-200 shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {typeof header === 'string' ? (
                                <h1 className="text-2xl font-bold text-neutral-900">{header}</h1>
                            ) : (
                                header
                            )}
                        </motion.div>
                    </div>
                </div>
            )}

            {/* CONTENIDO PRINCIPAL */}
            <main className={header ? 'pt-16' : 'pt-20'}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                    >
                        {children}
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
