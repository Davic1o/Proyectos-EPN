import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiUser, FiBriefcase, FiBookOpen, FiFileText } from 'react-icons/fi';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function EditProyectoMiembro({ auth, proyecto, miembro }) {
    const { data, setData, patch, processing, errors } = useForm({
        institucion: miembro.institucion || '',
        especialidad: miembro.especialidad || '',
        bio: miembro.bio || '',
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('investigator.proyectos.miembro.update', proyecto.id), {
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                            Editar Mi Información en el Proyecto
                        </h2>
                        <p className="text-sm text-gray-600 mt-1">{proyecto.titulo}</p>
                    </div>
                    <Link
                        href={route('investigator.proyectos.index')}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title={`Editar Información - ${proyecto.titulo}`} />

            <div className="py-8">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white shadow-sm rounded-lg border border-gray-200 p-6 mb-6"
                    >
                        <div className="mb-6 pb-4 border-b border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Información del Proyecto</h3>
                            <p className="text-sm text-gray-600">{proyecto.titulo}</p>
                            <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md font-medium">
                                    {miembro.rol}
                                </span>
                                {proyecto.periodo && (
                                    <span>{proyecto.periodo}</span>
                                )}
                            </div>
                        </div>

                        <form onSubmit={submit} className="space-y-6">
                            {/* Institución */}
                            <div>
                                <InputLabel htmlFor="institucion" value="Institución" />
                                <div className="relative mt-1">
                                    <FiBriefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <TextInput
                                        id="institucion"
                                        type="text"
                                        value={data.institucion}
                                        onChange={(e) => setData('institucion', e.target.value)}
                                        placeholder="Nombre de la institución"
                                        className="pl-10 w-full"
                                    />
                                </div>
                                <InputError message={errors.institucion} className="mt-2" />
                            </div>

                            {/* Especialidad */}
                            <div>
                                <InputLabel htmlFor="especialidad" value="Especialidad" />
                                <div className="relative mt-1">
                                    <FiBookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <TextInput
                                        id="especialidad"
                                        type="text"
                                        value={data.especialidad}
                                        onChange={(e) => setData('especialidad', e.target.value)}
                                        placeholder="Área de especialidad"
                                        className="pl-10 w-full"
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
                                        rows={6}
                                        placeholder="Describe tu experiencia, formación y contribución al proyecto..."
                                        className="pl-10 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
                                    />
                                </div>
                                <InputError message={errors.bio} className="mt-2" />
                            </div>

                            <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-200">
                                <Link
                                    href={route('investigator.proyectos.index')}
                                    className="px-6 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                                >
                                    Cancelar
                                </Link>
                                <PrimaryButton disabled={processing}>
                                    {processing ? 'Guardando...' : 'Guardar Cambios'}
                                </PrimaryButton>
                            </div>
                        </form>
                    </motion.div>

                    {/* Información adicional */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                    >
                        <p className="text-sm text-blue-800">
                            <strong>Nota:</strong> Solo puedes editar tu información personal como miembro de este proyecto (institución, especialidad y biografía). 
                            El rol y otros datos del proyecto solo pueden ser modificados por un administrador.
                        </p>
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

