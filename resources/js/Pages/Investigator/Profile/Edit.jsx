import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiUpload, FiX, FiEye, FiEyeOff, FiBriefcase, FiBook, FiFileText } from 'react-icons/fi';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function EditInvestigatorProfile({ auth, user }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PATCH',
        name: user.name || '',
        email: user.email || '',
        password: '',
        password_confirmation: '',
        avatar: null,
        remove_avatar: false,
        institucion: user.institucion || '',
        especialidad: user.especialidad || '',
        bio: user.bio || '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);
    console.log(user.avatar_url)
    const [avatarPreview, setAvatarPreview] = useState(user.avatar_url || null);

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('avatar', file);
            setData('remove_avatar', false);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeAvatar = () => {
        setData('avatar', null);
        setData('remove_avatar', true);
        setAvatarPreview(null);
        const fileInput = document.getElementById('avatar');
        if (fileInput) {
            fileInput.value = '';
        }
    };

    const submit = (e) => {
        e.preventDefault();

        // Siempre usar FormData para asegurar que todos los campos se envíen correctamente
        post(route('investigator.profile.update'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Mi Perfil
                </h2>
            }
        >
            <Head title="Mi Perfil" />

            <div className="py-8">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white shadow-sm rounded-lg border border-gray-200 p-6"
                    >
                        <form onSubmit={submit} className="space-y-6">
                            {/* Avatar */}
                            <div>
                                <InputLabel htmlFor="avatar" value="Foto de Perfil" />
                                <div className="mt-1 flex items-center space-x-4">
                                    {avatarPreview ? (
                                        <div className="relative">
                                            <img
                                                src={avatarPreview}
                                                alt="Avatar Preview"
                                                className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"
                                            />
                                            <button
                                                type="button"
                                                onClick={removeAvatar}
                                                className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                                            >
                                                <FiX className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                                            <FiUser className="w-12 h-12" />
                                        </div>
                                    )}
                                    <label
                                        htmlFor="avatar"
                                        className="cursor-pointer inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md font-semibold text-xs text-gray-700 uppercase tracking-widest shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-25 transition ease-in-out duration-150"
                                    >
                                        <FiUpload className="w-4 h-4 mr-2" />
                                        Seleccionar Archivo
                                        <input
                                            id="avatar"
                                            type="file"
                                            name="avatar"
                                            className="hidden"
                                            accept="image/*"
                                            onChange={handleAvatarChange}
                                        />
                                    </label>
                                </div>
                                <InputError message={errors.avatar} className="mt-2" />
                            </div>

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

                            {/* Password */}
                            <div>
                                <InputLabel htmlFor="password" value="Nueva Contraseña (dejar en blanco para no cambiar)" />
                                <div className="relative mt-1">
                                    <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <TextInput
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="pl-10 pr-10 w-full"
                                        autoComplete="new-password"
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

                            {/* Confirm Password */}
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
                                            autoComplete="new-password"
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

                            {/* Información Profesional */}
                            <div className="pt-6 border-t border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Información Profesional</h3>

                                {/* Institución */}
                                <div className="mb-4">
                                    <InputLabel htmlFor="institucion" value="Institución" />
                                    <div className="relative mt-1">
                                        <FiBriefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <TextInput
                                            id="institucion"
                                            type="text"
                                            value={data.institucion}
                                            onChange={(e) => setData('institucion', e.target.value)}
                                            className="pl-10 w-full"
                                            placeholder="Ej: Escuela Politécnica Nacional"
                                        />
                                    </div>
                                    <InputError message={errors.institucion} className="mt-2" />
                                </div>

                                {/* Especialidad */}
                                <div className="mb-4">
                                    <InputLabel htmlFor="especialidad" value="Especialidad" />
                                    <div className="relative mt-1">
                                        <FiBook className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <TextInput
                                            id="especialidad"
                                            type="text"
                                            value={data.especialidad}
                                            onChange={(e) => setData('especialidad', e.target.value)}
                                            className="pl-10 w-full"
                                            placeholder="Ej: Ingeniería de Software"
                                        />
                                    </div>
                                    <InputError message={errors.especialidad} className="mt-2" />
                                </div>

                                {/* Biografía */}
                                <div>
                                    <InputLabel htmlFor="bio" value="Biografía" />
                                    <div className="relative mt-1">
                                        <FiFileText className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                        <textarea
                                            id="bio"
                                            value={data.bio}
                                            onChange={(e) => setData('bio', e.target.value)}
                                            rows={4}
                                            className="pl-10 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
                                            placeholder="Escribe una breve biografía sobre ti..."
                                        />
                                    </div>
                                    <InputError message={errors.bio} className="mt-2" />
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-200">
                                <PrimaryButton disabled={processing}>
                                    {processing ? 'Guardando...' : 'Guardar Cambios'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

