import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiEye, FiEyeOff, FiUser, FiMail, FiLock, FiShield, FiUpload, FiX } from 'react-icons/fi';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function EditUser({ auth, user }) {
    const { data, setData, post, processing, errors } = useForm({
        name: user.name || '',
        email: user.email || '',
        password: '',
        password_confirmation: '',
        role: user.role || 'Usuario',
        avatar: null,
        _method: 'PUT',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);
    const [avatarPreview, setAvatarPreview] = useState(user.avatar_url || null);

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('avatar', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeAvatar = () => {
        setData('avatar', null);
        setAvatarPreview(user.avatar_url || null);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.users.update', user.id), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Editar Usuario
                    </h2>
                    <Link
                        href={route('admin.users.index')}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Editar Usuario" />

            <div className="py-8">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white shadow-sm rounded-lg border border-gray-200 p-6"
                    >
                        <form onSubmit={submit} className="space-y-6">
                            {/* Nombre */}
                            <div>
                                <InputLabel htmlFor="name" value="Nombre Completo" />
                                <div className="relative mt-1">
                                    <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <TextInput
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="pl-10 w-full"
                                        required
                                        autoFocus
                                    />
                                </div>
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            {/* Email */}
                            <div>
                                <InputLabel htmlFor="email" value="Correo Electrónico" />
                                <div className="relative mt-1">
                                    <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <TextInput
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="pl-10 w-full"
                                        required
                                    />
                                </div>
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            {/* Contraseña (opcional) */}
                            <div>
                                <InputLabel htmlFor="password" value="Nueva Contraseña (dejar vacío para mantener la actual)" />
                                <div className="relative mt-1">
                                    <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <TextInput
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="pl-10 pr-10 w-full"
                                        placeholder="Dejar vacío para no cambiar"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                                    </button>
                                </div>
                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            {/* Confirmar Contraseña (solo si se cambia) */}
                            {data.password && (
                                <div>
                                    <InputLabel htmlFor="password_confirmation" value="Confirmar Nueva Contraseña" />
                                    <div className="relative mt-1">
                                        <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <TextInput
                                            id="password_confirmation"
                                            type={showPasswordConfirmation ? 'text' : 'password'}
                                            value={data.password_confirmation}
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            className="pl-10 pr-10 w-full"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        >
                                            {showPasswordConfirmation ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                    <InputError message={errors.password_confirmation} className="mt-2" />
                                </div>
                            )}

                            {/* Rol */}
                            <div>
                                <InputLabel htmlFor="role" value="Rol" />
                                <div className="relative mt-1">
                                    <FiShield className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <select
                                        id="role"
                                        value={data.role}
                                        onChange={(e) => setData('role', e.target.value)}
                                        className="pl-10 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
                                        required
                                    >
                                        <option value="Usuario">Usuario</option>
                                        <option value="Investigador">Investigador</option>
                                        <option value="Administrador">Administrador</option>
                                    </select>
                                </div>
                                <InputError message={errors.role} className="mt-2" />
                            </div>

                            {/* Avatar (opcional) */}
                            <div>
                                <InputLabel htmlFor="avatar" value="Foto de Perfil (Opcional)" />
                                <div className="mt-1">
                                    {avatarPreview ? (
                                        <div className="relative inline-block">
                                            <img
                                                src={avatarPreview}
                                                alt="Preview"
                                                className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
                                            />
                                            <button
                                                type="button"
                                                onClick={removeAvatar}
                                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                                            >
                                                <FiX className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <label
                                            htmlFor="avatar"
                                            className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                <FiUpload className="w-8 h-8 mb-2 text-gray-400" />
                                                <p className="mb-2 text-sm text-gray-500">
                                                    <span className="font-semibold">Click para subir</span> o arrastra y suelta
                                                </p>
                                                <p className="text-xs text-gray-500">PNG, JPG, GIF hasta 2MB</p>
                                            </div>
                                            <input
                                                id="avatar"
                                                type="file"
                                                className="hidden"
                                                accept="image/*"
                                                onChange={handleAvatarChange}
                                            />
                                        </label>
                                    )}
                                </div>
                                <InputError message={errors.avatar} className="mt-2" />
                            </div>

                            <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-200">
                                <Link
                                    href={route('admin.users.index')}
                                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                                >
                                    Cancelar
                                </Link>
                                <PrimaryButton disabled={processing}>
                                    {processing ? 'Actualizando...' : 'Actualizar Usuario'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

