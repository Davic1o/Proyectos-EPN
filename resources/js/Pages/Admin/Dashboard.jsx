import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    FiFolder,
    FiUsers,
    FiTrendingUp,
    FiCheckCircle,
    FiClock,
    FiFileText,
    FiArrowRight,
    FiSettings,
    FiBarChart2,
    FiActivity,
    FiPlus,
} from 'react-icons/fi';

export default function AdminDashboard({ auth, stats, proyectos_recientes, usuarios_recientes }) {
    const statCards = [
        {
            title: 'Total Proyectos',
            value: stats.total_proyectos,
            icon: FiFolder,
            color: 'bg-primary-500',
            link: '#',
        },
        {
            title: 'En Ejecución',
            value: stats.proyectos_en_ejecucion,
            icon: FiActivity,
            color: 'bg-primary-500',
            link: '#',
        },
        {
            title: 'Propuestas',
            value: stats.proyectos_propuesta,
            icon: FiClock,
            color: 'bg-secondary-500',
            link: '#',
        },
        {
            title: 'Finalizados',
            value: stats.proyectos_finalizados,
            icon: FiCheckCircle,
            color: 'bg-neutral-500',
            link: '#',
        },
        {
            title: 'Total Usuarios',
            value: stats.total_usuarios,
            icon: FiUsers,
            color: 'bg-primary-500',
            link: '#',
        },
        {
            title: 'Administradores',
            value: stats.usuarios_administradores,
            icon: FiSettings,
            color: 'bg-secondary-500',
            link: '#',
        },
        {
            title: 'Investigadores',
            value: stats.usuarios_investigadores,
            icon: FiBarChart2,
            color: 'bg-primary-500',
            link: '#',
        },
        {
            title: 'Usuarios',
            value: stats.usuarios_normales,
            icon: FiUsers,
            color: 'bg-neutral-500',
            link: '#',
        },
    ];

    const getEstadoColor = (estado) => {
        const colors = {
            'En ejecución': 'bg-primary-100 text-primary-800 border-primary-300',
            'Propuesta': 'bg-secondary-100 text-secondary-800 border-secondary-300',
            'Finalizado': 'bg-neutral-100 text-neutral-800 border-neutral-300',
        };
        return colors[estado] || 'bg-neutral-100 text-neutral-800 border-neutral-300';
    };

    const getRoleColor = (role) => {
        const colors = {
            'Administrador': 'bg-secondary-100 text-secondary-800 border-secondary-300',
            'Investigador': 'bg-primary-100 text-primary-800 border-primary-300',
            'Usuario': 'bg-neutral-100 text-neutral-800 border-neutral-300',
        };
        return colors[role] || 'bg-neutral-100 text-neutral-800 border-neutral-300';
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-xl text-neutral-800 leading-tight">
                        Panel de Administración
                    </h2>
                    <div className="flex items-center gap-3">
                        <Link
                            href={route('admin.proyectos.create')}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors font-medium"
                        >
                            <FiPlus className="w-4 h-4" />
                            Crear Proyecto
                        </Link>
                        <div className="flex items-center gap-2 text-sm text-neutral-600">
                            <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full font-medium">
                                {auth.user.role}
                            </span>
                        </div>
                    </div>
                </div>
            }
        >
            <Head title="Panel de Administración" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Estadísticas */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {statCards.map((stat, index) => (
                            <motion.div
                                key={stat.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className="bg-white overflow-hidden shadow-sm rounded-lg border border-neutral-200 hover:shadow-md transition-shadow"
                            >
                                <div className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-neutral-600 mb-1">
                                                {stat.title}
                                            </p>
                                            <p className="text-3xl font-bold text-neutral-900">
                                                {stat.value}
                                            </p>
                                        </div>
                                        <div className={`${stat.color} p-3 rounded-lg`}>
                                            <stat.icon className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Contenido principal */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Proyectos Recientes */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white overflow-hidden shadow-sm rounded-lg border border-neutral-200"
                        >
                            <div className="p-6 border-b border-neutral-200">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-neutral-900 flex items-center gap-2">
                                        <FiFolder className="w-5 h-5 text-primary-600" />
                                        Proyectos Recientes
                                    </h3>
                                    <Link
                                        href={route('admin.proyectos.index')}
                                        className="text-sm text-primary-600 hover:text-primary-800 font-medium flex items-center gap-1"
                                    >
                                        Ver todos
                                        <FiArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                            <div className="divide-y divide-gray-200">
                                {proyectos_recientes && proyectos_recientes.length > 0 ? (
                                    proyectos_recientes.map((proyecto, index) => (
                                        <motion.div
                                            key={proyecto.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="p-4 hover:bg-neutral-50 transition-colors"
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <Link
                                                        href={`/proyectos/${proyecto.slug}`}
                                                        className="text-sm font-semibold text-neutral-900 hover:text-primary-600 transition-colors"
                                                    >
                                                        {proyecto.titulo}
                                                    </Link>
                                                    <div className="mt-2 flex items-center gap-3 flex-wrap">
                                                        {proyecto.periodo && (
                                                            <span className="text-xs text-neutral-500 flex items-center gap-1">
                                                                <FiClock className="w-3 h-3" />
                                                                {proyecto.periodo}
                                                            </span>
                                                        )}
                                                        {proyecto.linea && (
                                                            <span className="text-xs text-neutral-500">
                                                                {proyecto.linea}
                                                            </span>
                                                        )}
                                                        <span
                                                            className={`text-xs px-2 py-1 rounded-full border ${getEstadoColor(
                                                                proyecto.estado
                                                            )}`}
                                                        >
                                                            {proyecto.estado}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-neutral-400 mt-1">
                                                        Creado: {proyecto.created_at}
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="p-8 text-center text-neutral-500">
                                        <FiFolder className="w-12 h-12 mx-auto mb-3 text-neutral-300" />
                                        <p>No hay proyectos recientes</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>

                        {/* Usuarios Recientes */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white overflow-hidden shadow-sm rounded-lg border border-neutral-200"
                        >
                            <div className="p-6 border-b border-neutral-200">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-neutral-900 flex items-center gap-2">
                                        <FiUsers className="w-5 h-5 text-purple-600" />
                                        Usuarios Recientes
                                    </h3>
                                    <Link
                                        href={route('admin.users.index')}
                                        className="text-sm text-primary-600 hover:text-primary-800 font-medium flex items-center gap-1"
                                    >
                                        Ver todos
                                        <FiArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                            <div className="divide-y divide-gray-200">
                                {usuarios_recientes && usuarios_recientes.length > 0 ? (
                                    usuarios_recientes.map((usuario, index) => (
                                        <motion.div
                                            key={usuario.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="p-4 hover:bg-neutral-50 transition-colors"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3 flex-1">
                                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold">
                                                        {usuario.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-semibold text-neutral-900 truncate">
                                                            {usuario.name}
                                                        </p>
                                                        <p className="text-xs text-neutral-500 truncate">
                                                            {usuario.email}
                                                        </p>
                                                        <p className="text-xs text-neutral-400 mt-1">
                                                            Registrado: {usuario.created_at}
                                                        </p>
                                                    </div>
                                                </div>
                                                <span
                                                    className={`text-xs px-2 py-1 rounded-full border ${getRoleColor(
                                                        usuario.role
                                                    )}`}
                                                >
                                                    {usuario.role}
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="p-8 text-center text-neutral-500">
                                        <FiUsers className="w-12 h-12 mx-auto mb-3 text-neutral-300" />
                                        <p>No hay usuarios recientes</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>

                    {/* Acciones rápidas */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-8 bg-white overflow-hidden shadow-sm rounded-lg border border-neutral-200"
                    >
                        <div className="p-6">
                            <h3 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                                <FiSettings className="w-5 h-5 text-neutral-600" />
                                Acciones Rápidas
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <Link
                                    href={route('admin.proyectos.create')}
                                    className="p-4 border-2 border-primary-500 bg-primary-50 rounded-lg hover:border-primary-600 hover:bg-primary-100 transition-all group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary-200 rounded-lg group-hover:bg-primary-300 transition-colors">
                                            <FiPlus className="w-5 h-5 text-primary-700" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-neutral-900">Crear Proyecto</p>
                                            <p className="text-xs text-neutral-500">Registrar nuevo proyecto</p>
                                        </div>
                                    </div>
                                </Link>
                                <Link
                                    href={route('admin.proyectos.index')}
                                    className="p-4 border-2 border-neutral-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                                            <FiFolder className="w-5 h-5 text-primary-600" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-neutral-900">Gestionar Proyectos</p>
                                            <p className="text-xs text-neutral-500">Ver y editar proyectos</p>
                                        </div>
                                    </div>
                                </Link>
                                <Link
                                    href={route('admin.users.index')}
                                    className="p-4 border-2 border-neutral-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                                            <FiUsers className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-neutral-900">Gestionar Usuarios</p>
                                            <p className="text-xs text-neutral-500">Administrar usuarios</p>
                                        </div>
                                    </div>
                                </Link>
                                <Link
                                    href="#"
                                    className="p-4 border-2 border-neutral-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                                            <FiBarChart2 className="w-5 h-5 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-neutral-900">Ver Reportes</p>
                                            <p className="text-xs text-neutral-500">Estadísticas y análisis</p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

