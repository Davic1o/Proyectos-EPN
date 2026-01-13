import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    FiUsers,
    FiSearch,
    FiPlus,
    FiEdit,
    FiTrash2,
    FiRotateCcw,
    FiX,
    FiFilter,
    FiChevronLeft,
    FiChevronRight,
} from 'react-icons/fi';

export default function UsersIndex({ auth, users, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [roleFilter, setRoleFilter] = useState(filters.role || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || 'active');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('admin.users.index'), {
            search,
            role: roleFilter,
            status: statusFilter,
        }, {
            preserveState: true,
            replace: true,
        });
    };

    const handleDelete = (userId) => {
        if (confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
            router.delete(route('admin.users.destroy', userId), {
                preserveScroll: true,
            });
        }
    };

    const handleRestore = (userId) => {
        if (confirm('¿Estás seguro de que deseas restaurar este usuario?')) {
            router.post(route('admin.users.restore', userId), {}, {
                preserveScroll: true,
            });
        }
    };

    const handleForceDelete = (userId) => {
        if (confirm('¿Estás seguro? Esta acción eliminará permanentemente el usuario y no se puede deshacer.')) {
            router.delete(route('admin.users.force-delete', userId), {
                preserveScroll: true,
            });
        }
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
                <div className="flex items-center justify-between w-full">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Gestión de Usuarios
                    </h2>
                    <Link
                        href={route('admin.users.create')}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors font-medium shadow-sm"
                    >
                        <FiPlus className="w-4 h-4" />
                        Nuevo Usuario
                    </Link>
                </div>
            }
        >
            <Head title="Gestión de Usuarios" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Filtros */}
                    <div className="bg-white shadow-sm rounded-lg border border-gray-200 p-6 mb-6">
                        <form onSubmit={handleSearch} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
                                            placeholder="Buscar por nombre o email..."
                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Rol
                                    </label>
                                    <select
                                        value={roleFilter}
                                        onChange={(e) => setRoleFilter(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Todos los roles</option>
                                        <option value="Administrador">Administrador</option>
                                        <option value="Investigador">Investigador</option>
                                        <option value="Usuario">Usuario</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Estado
                                    </label>
                                    <select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="active">Activos</option>
                                        <option value="deleted">Eliminados</option>
                                        <option value="all">Todos</option>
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
                                {(search || roleFilter || statusFilter !== 'active') && (
                                    <Link
                                        href={route('admin.users.index')}
                                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors inline-flex items-center gap-2"
                                    >
                                        <FiX className="w-4 h-4" />
                                        Limpiar
                                    </Link>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Botón crear usuario - visible antes de la tabla */}
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Lista de Usuarios
                        </h3>
                        <Link
                            href={route('admin.users.create')}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors font-medium shadow-sm"
                        >
                            <FiPlus className="w-4 h-4" />
                            Nuevo Usuario
                        </Link>
                    </div>

                    {/* Tabla de usuarios */}
                    <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Usuario
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Email
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Rol
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Fecha de Registro
                                        </th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {users.data && users.data.length > 0 ? (
                                        users.data.map((user) => (
                                            <motion.tr
                                                key={user.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className={user.deleted_at ? 'bg-red-50' : 'hover:bg-gray-50'}
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        {user.avatar_url ? (
                                                            <img
                                                                src={user.avatar_url}
                                                                alt={user.name}
                                                                className="w-10 h-10 rounded-full object-cover mr-3 border-2 border-gray-200"
                                                            />
                                                        ) : (
                                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold mr-3">
                                                                {user.name.charAt(0).toUpperCase()}
                                                            </div>
                                                        )}
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {user.name}
                                                            </div>
                                                            {user.deleted_at && (
                                                                <div className="text-xs text-red-600">
                                                                    Eliminado
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900">{user.email}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span
                                                        className={`text-xs px-2 py-1 rounded-full border ${getRoleColor(
                                                            user.role
                                                        )}`}
                                                    >
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {new Date(user.created_at).toLocaleDateString('es-ES')}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <div className="flex items-center justify-end gap-2">
                                                        {!user.deleted_at ? (
                                                            <>
                                                                <Link
                                                                    href={route('admin.users.edit', user.id)}
                                                                    className="text-blue-600 hover:text-blue-900 p-2 hover:bg-blue-50 rounded"
                                                                    title="Editar"
                                                                >
                                                                    <FiEdit className="w-4 h-4" />
                                                                </Link>
                                                                <button
                                                                    onClick={() => handleDelete(user.id)}
                                                                    className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded"
                                                                    title="Eliminar"
                                                                >
                                                                    <FiTrash2 className="w-4 h-4" />
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <button
                                                                    onClick={() => handleRestore(user.id)}
                                                                    className="text-green-600 hover:text-green-900 p-2 hover:bg-green-50 rounded"
                                                                    title="Restaurar"
                                                                >
                                                                    <FiRotateCcw className="w-4 h-4" />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleForceDelete(user.id)}
                                                                    className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded"
                                                                    title="Eliminar permanentemente"
                                                                >
                                                                    <FiX className="w-4 h-4" />
                                                                </button>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                                                <FiUsers className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                                <p>No se encontraron usuarios</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Paginación */}
                        {users.links && users.links.length > 3 && (
                            <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex-1 flex justify-between sm:hidden">
                                        {users.links[0].url && (
                                            <Link
                                                href={users.links[0].url}
                                                className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                                            >
                                                Anterior
                                            </Link>
                                        )}
                                        {users.links[users.links.length - 1].url && (
                                            <Link
                                                href={users.links[users.links.length - 1].url}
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
                                                <span className="font-medium">{users.from || 0}</span> a{' '}
                                                <span className="font-medium">{users.to || 0}</span> de{' '}
                                                <span className="font-medium">{users.total || 0}</span> resultados
                                            </p>
                                        </div>
                                        <div>
                                            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                                {users.links.map((link, index) => (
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

