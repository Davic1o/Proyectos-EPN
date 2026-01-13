import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    FiFolder,
    FiSearch,
    FiPlus,
    FiEdit,
    FiTrash2,
    FiEye,
    FiFilter,
    FiX,
    FiClock,
    FiLayers,
} from 'react-icons/fi';

export default function ProyectosIndex({ auth, proyectos, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [estadoFilter, setEstadoFilter] = useState(filters.estado || '');
    const [lineaFilter, setLineaFilter] = useState(filters.linea || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('admin.proyectos.index'), {
            search,
            estado: estadoFilter,
            linea: lineaFilter,
        }, {
            preserveState: true,
            replace: true,
        });
    };

    const handleDelete = (proyectoId) => {
        if (confirm('¿Estás seguro de que deseas eliminar este proyecto?')) {
            router.delete(route('admin.proyectos.destroy', proyectoId), {
                preserveScroll: true,
            });
        }
    };

    const getEstadoColor = (estado) => {
        const colors = {
            'En ejecución': 'bg-primary-100 text-primary-800 border-primary-300',
            'Propuesta': 'bg-secondary-100 text-secondary-800 border-secondary-300',
            'Finalizado': 'bg-neutral-100 text-neutral-800 border-neutral-300',
        };
        return colors[estado] || 'bg-neutral-100 text-neutral-800 border-neutral-300';
    };

    // Extraer líneas únicas para el filtro
    const lineasUnicas = [...new Set(proyectos.data?.map(p => p.linea).filter(Boolean) || [])];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between w-full">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Gestión de Proyectos
                    </h2>
                    <Link
                        href={route('admin.proyectos.create')}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors font-medium shadow-sm"
                    >
                        <FiPlus className="w-4 h-4" />
                        Nuevo Proyecto
                    </Link>
                </div>
            }
        >
            <Head title="Gestión de Proyectos" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Filtros */}
                    <div className="bg-white shadow-sm rounded-lg border border-gray-200 p-6 mb-6">
                        <form onSubmit={handleSearch} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Buscar
                                    </label>
                                    <div className="relative">
                                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input
                                            type="text"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            placeholder="Buscar por título, resumen o línea..."
                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Estado
                                    </label>
                                    <select
                                        value={estadoFilter}
                                        onChange={(e) => setEstadoFilter(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                                    >
                                        <option value="">Todos los estados</option>
                                        <option value="En ejecución">En ejecución</option>
                                        <option value="Propuesta">Propuesta</option>
                                        <option value="Finalizado">Finalizado</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Línea de Investigación
                                    </label>
                                    <select
                                        value={lineaFilter}
                                        onChange={(e) => setLineaFilter(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                                    >
                                        <option value="">Todas las líneas</option>
                                        {lineasUnicas.map((linea) => (
                                            <option key={linea} value={linea}>{linea}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
                                >
                                    <FiFilter className="w-4 h-4 inline mr-2" />
                                    Filtrar
                                </button>
                                {(search || estadoFilter || lineaFilter) && (
                                    <Link
                                        href={route('admin.proyectos.index')}
                                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors inline-flex items-center gap-2"
                                    >
                                        <FiX className="w-4 h-4" />
                                        Limpiar
                                    </Link>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Botón crear proyecto - visible antes de la tabla */}
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Lista de Proyectos
                        </h3>
                        <Link
                            href={route('admin.proyectos.create')}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors font-medium shadow-sm"
                        >
                            <FiPlus className="w-4 h-4" />
                            Nuevo Proyecto
                        </Link>
                    </div>

                    {/* Tabla de proyectos */}
                    <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Proyecto
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Estado
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Período
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Línea
                                        </th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {proyectos.data && proyectos.data.length > 0 ? (
                                        proyectos.data.map((proyecto) => (
                                            <motion.tr
                                                key={proyecto.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="hover:bg-gray-50"
                                            >
                                                <td className="px-6 py-4">
                                                    <div>
                                                        <div className="text-sm font-medium text-gray-900">
                                                            {proyecto.titulo}
                                                        </div>
                                                        {proyecto.resumen && (
                                                            <div className="text-xs text-gray-500 mt-1 line-clamp-2">
                                                                {proyecto.resumen.substring(0, 100)}...
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span
                                                        className={`text-xs px-2 py-1 rounded-full border ${getEstadoColor(
                                                            proyecto.estado
                                                        )}`}
                                                    >
                                                        {proyecto.estado}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {proyecto.periodo || '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {proyecto.linea || '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link
                                                            href={route('proyectos.show', proyecto.slug)}
                                                            target="_blank"
                                                            className="text-blue-600 hover:text-blue-900 p-2 hover:bg-blue-50 rounded"
                                                            title="Ver en público"
                                                        >
                                                            <FiEye className="w-4 h-4" />
                                                        </Link>
                                                        <Link
                                                            href={route('admin.proyectos.edit', proyecto.id)}
                                                            className="text-blue-600 hover:text-blue-900 p-2 hover:bg-blue-50 rounded"
                                                            title="Editar"
                                                        >
                                                            <FiEdit className="w-4 h-4" />
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(proyecto.id)}
                                                            className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded"
                                                            title="Eliminar"
                                                        >
                                                            <FiTrash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                                                <FiFolder className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                                <p>No se encontraron proyectos</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Paginación */}
                        {proyectos.links && proyectos.links.length > 3 && (
                            <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex-1 flex justify-between sm:hidden">
                                        {proyectos.links[0].url && (
                                            <Link
                                                href={proyectos.links[0].url}
                                                className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                                            >
                                                Anterior
                                            </Link>
                                        )}
                                        {proyectos.links[proyectos.links.length - 1].url && (
                                            <Link
                                                href={proyectos.links[proyectos.links.length - 1].url}
                                                className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                                            >
                                                Siguiente
                                            </Link>
                                        )}
                                    </div>
                                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                        <div>
                                            <p className="text-sm text-gray-700">
                                                Mostrando{' '}
                                                <span className="font-medium">{proyectos.from || 0}</span> a{' '}
                                                <span className="font-medium">{proyectos.to || 0}</span> de{' '}
                                                <span className="font-medium">{proyectos.total || 0}</span> resultados
                                            </p>
                                        </div>
                                        <div>
                                            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                                {proyectos.links.map((link, index) => (
                                                    <Link
                                                        key={index}
                                                        href={link.url || '#'}
                                                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                                            link.active
                                                                ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                                                                : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                                                        } ${!link.url ? 'cursor-not-allowed opacity-50' : ''}`}
                                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                                    />
                                                ))}
                                            </nav>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

