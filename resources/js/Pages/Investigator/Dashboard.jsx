import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    FiFolder,
    FiUsers,
    FiCheckCircle,
    FiClock,
    FiFileText,
    FiEdit,
    FiEye,
    FiTrendingUp,
} from 'react-icons/fi';

export default function InvestigatorDashboard({ auth, proyectos, stats }) {
    const getEstadoColor = (estado) => {
        const colors = {
            'En ejecución': 'bg-primary-100 text-primary-800 border-primary-300',
            'Propuesta': 'bg-secondary-100 text-secondary-800 border-secondary-300',
            'Finalizado': 'bg-neutral-100 text-neutral-800 border-neutral-300',
        };
        return colors[estado] || 'bg-neutral-100 text-neutral-800 border-neutral-300';
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-neutral-800 leading-tight">
                    Panel del Investigador
                </h2>
            }
        >
            <Head title="Panel del Investigador" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Estadísticas */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white overflow-hidden shadow-sm rounded-lg border border-neutral-200 p-6"
                        >
                            <div className="flex items-center">
                                <div className="flex-shrink-0 bg-primary-500 rounded-md p-3">
                                    <FiFolder className="h-6 w-6 text-white" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-neutral-500">Total Proyectos</p>
                                    <p className="text-2xl font-semibold text-neutral-900">{stats.total_proyectos}</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white overflow-hidden shadow-sm rounded-lg border border-neutral-200 p-6"
                        >
                            <div className="flex items-center">
                                <div className="flex-shrink-0 bg-primary-500 rounded-md p-3">
                                    <FiTrendingUp className="h-6 w-6 text-white" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-neutral-500">En Ejecución</p>
                                    <p className="text-2xl font-semibold text-neutral-900">{stats.proyectos_en_ejecucion}</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white overflow-hidden shadow-sm rounded-lg border border-neutral-200 p-6"
                        >
                            <div className="flex items-center">
                                <div className="flex-shrink-0 bg-secondary-500 rounded-md p-3">
                                    <FiClock className="h-6 w-6 text-white" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-neutral-500">Propuestas</p>
                                    <p className="text-2xl font-semibold text-neutral-900">{stats.proyectos_propuesta}</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white overflow-hidden shadow-sm rounded-lg border border-neutral-200 p-6"
                        >
                            <div className="flex items-center">
                                <div className="flex-shrink-0 bg-neutral-500 rounded-md p-3">
                                    <FiCheckCircle className="h-6 w-6 text-white" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-neutral-500">Finalizados</p>
                                    <p className="text-2xl font-semibold text-neutral-900">{stats.proyectos_finalizados}</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Acciones Rápidas */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white shadow-sm rounded-lg border border-neutral-200 p-6 mb-8"
                    >
                        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Acciones Rápidas</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Link
                                href={route('investigator.proyectos.index')}
                                className="p-4 border-2 border-neutral-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary-100 rounded-lg group-hover:bg-primary-200 transition-colors">
                                        <FiFolder className="w-5 h-5 text-primary-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-neutral-900">Mis Proyectos</p>
                                        <p className="text-xs text-neutral-500">Ver y gestionar proyectos</p>
                                    </div>
                                </div>
                            </Link>
                            <Link
                                href={route('investigator.profile.edit')}
                                className="p-4 border-2 border-neutral-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary-100 rounded-lg group-hover:bg-primary-200 transition-colors">
                                        <FiUsers className="w-5 h-5 text-primary-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-neutral-900">Mi Perfil</p>
                                        <p className="text-xs text-neutral-500">Editar información personal</p>
                                    </div>
                                </div>
                            </Link>
                            <Link
                                href={route('proyectos.index')}
                                target="_blank"
                                className="p-4 border-2 border-neutral-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary-100 rounded-lg group-hover:bg-primary-200 transition-colors">
                                        <FiEye className="w-5 h-5 text-primary-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-neutral-900">Ver Público</p>
                                        <p className="text-xs text-neutral-500">Ver proyectos públicos</p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Proyectos Recientes */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-white shadow-sm rounded-lg border border-neutral-200 overflow-hidden"
                    >
                        <div className="px-6 py-4 border-b border-neutral-200">
                            <h3 className="text-lg font-semibold text-neutral-900">Mis Proyectos Recientes</h3>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {proyectos && proyectos.length > 0 ? (
                                proyectos.slice(0, 5).map((proyecto) => (
                                    <div key={proyecto.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h4 className="text-sm font-semibold text-neutral-900">{proyecto.titulo}</h4>
                                                    <span
                                                        className={`text-xs px-2 py-1 rounded-full border ${getEstadoColor(
                                                            proyecto.estado
                                                        )}`}
                                                    >
                                                        {proyecto.estado}
                                                    </span>
                                                </div>
                                                {proyecto.resumen && (
                                                    <p className="text-sm text-neutral-600 line-clamp-2">{proyecto.resumen}</p>
                                                )}
                                                <div className="flex items-center gap-4 mt-2 text-xs text-neutral-500">
                                                    {proyecto.periodo && (
                                                        <span className="flex items-center gap-1">
                                                            <FiClock className="w-3 h-3" />
                                                            {proyecto.periodo}
                                                        </span>
                                                    )}
                                                    {proyecto.miembros && proyecto.miembros.length > 0 && (
                                                        <span className="flex items-center gap-1">
                                                            <FiUsers className="w-3 h-3" />
                                                            {proyecto.miembros.length} miembro{proyecto.miembros.length !== 1 ? 's' : ''}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 ml-4">
                                                <Link
                                                    href={route('investigator.proyectos.miembro.edit', proyecto.id)}
                                                    className="p-2 text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                                                    title="Editar mi información"
                                                >
                                                    <FiEdit className="w-5 h-5" />
                                                </Link>
                                                <Link
                                                    href={route('proyectos.show', proyecto.slug)}
                                                    target="_blank"
                                                    className="p-2 text-neutral-600 hover:bg-gray-50 rounded-md transition-colors"
                                                    title="Ver proyecto"
                                                >
                                                    <FiEye className="w-5 h-5" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="px-6 py-12 text-center">
                                    <FiFolder className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                    <p className="text-neutral-500">No tienes proyectos asignados</p>
                                </div>
                            )}
                        </div>
                        {proyectos && proyectos.length > 5 && (
                            <div className="px-6 py-4 border-t border-neutral-200 text-center">
                                <Link
                                    href={route('investigator.proyectos.index')}
                                    className="text-primary-600 hover:text-blue-800 font-medium"
                                >
                                    Ver todos los proyectos ({proyectos.length})
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

