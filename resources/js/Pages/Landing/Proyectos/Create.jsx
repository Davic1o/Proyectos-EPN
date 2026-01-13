import React, { useState } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    FiArrowLeft,
    FiPlus,
    FiX,
    FiFileText,
    FiVideo,
    FiLink,
    FiImage,
    FiUsers,
    FiTarget,
    FiCheckCircle,
    FiGithub,
    FiFile,
    FiCalendar,
} from 'react-icons/fi';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function CreateProyecto({ auth, ods, users }) {
    const { data, setData, post, processing, errors } = useForm({
        // Información básica
        titulo: '',
        slug: '',
        periodo: '',
        estado: 'Propuesta',
        linea: '',
        resumen: '',
        objetivo_general: '',
        hipotesis: '',
        estado_arte_breve: '',
        
        // Hero section
        hero_image: null,
        hero_video: null,
        hero_poster: null,
        hero_youtube_id: '',
        
        // Enlaces
        enlace_web: '',
        enlace_pdf_resumen: null,
        enlace_pdf_poster: null,
        enlace_repo: '',
        
        // Arrays
        objetivos_especificos: [''],
        resultados_esperados: [''],
        estado_arte_aspectos: [''],
        miembros: [],
        
        // Archivos múltiples
        galeria: [],
        videos: [],
    });

    const [heroImagePreview, setHeroImagePreview] = useState(null);
    const [heroVideoPreview, setHeroVideoPreview] = useState(null);
    const [heroPosterPreview, setHeroPosterPreview] = useState(null);
    const [galeriaPreviews, setGaleriaPreviews] = useState([]);
    const [pdfResumenPreview, setPdfResumenPreview] = useState(null);
    const [pdfPosterPreview, setPdfPosterPreview] = useState(null);
    
    // Estados para el selector de período
    const [anoInicio, setAnoInicio] = useState('');
    const [anoFin, setAnoFin] = useState('');
    
    // Generar lista de años (desde 2020 hasta 2035)
    const anos = Array.from({ length: 16 }, (_, i) => 2020 + i);

    // Generar slug automáticamente desde el título
    const handleTituloChange = (e) => {
        const titulo = e.target.value;
        setData('titulo', titulo);
        if (!data.slug || data.slug === '') {
            setData('slug', titulo.toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, ''));
        }
    };

    // Manejar cambio de año inicio
    const handleAnoInicioChange = (ano) => {
        setAnoInicio(ano);
        if (ano && anoFin && parseInt(ano) <= parseInt(anoFin)) {
            setData('periodo', `${ano}-${anoFin}`);
        } else if (ano && !anoFin) {
            setData('periodo', ano);
        } else {
            setData('periodo', '');
        }
    };

    // Manejar cambio de año fin
    const handleAnoFinChange = (ano) => {
        setAnoFin(ano);
        if (anoInicio && ano && parseInt(anoInicio) <= parseInt(ano)) {
            setData('periodo', `${anoInicio}-${ano}`);
        } else if (ano && !anoInicio) {
            setData('periodo', ano);
        } else {
            setData('periodo', '');
        }
    };

    // Manejo de arrays dinámicos
    const addObjetivoEspecifico = () => {
        setData('objetivos_especificos', [...data.objetivos_especificos, '']);
    };

    const removeObjetivoEspecifico = (index) => {
        const nuevos = data.objetivos_especificos.filter((_, i) => i !== index);
        setData('objetivos_especificos', nuevos.length > 0 ? nuevos : ['']);
    };

    const addResultadoEsperado = () => {
        setData('resultados_esperados', [...data.resultados_esperados, '']);
    };

    const removeResultadoEsperado = (index) => {
        const nuevos = data.resultados_esperados.filter((_, i) => i !== index);
        setData('resultados_esperados', nuevos.length > 0 ? nuevos : ['']);
    };

    const addEstadoArteAspecto = () => {
        setData('estado_arte_aspectos', [...data.estado_arte_aspectos, '']);
    };

    const removeEstadoArteAspecto = (index) => {
        const nuevos = data.estado_arte_aspectos.filter((_, i) => i !== index);
        setData('estado_arte_aspectos', nuevos.length > 0 ? nuevos : ['']);
    };

    const addMiembro = () => {
        setData('miembros', [
            ...data.miembros,
            {
                user_id: '',
                rol: 'Colaborador Interno',
                institucion: '',
                especialidad: '',
                bio: '',
                orden: data.miembros.length,
            },
        ]);
    };

    const removeMiembro = (index) => {
        setData('miembros', data.miembros.filter((_, i) => i !== index));
    };

    const addVideo = () => {
        setData('videos', [
            ...data.videos,
            {
                url: '',
                titulo: '',
                orden: data.videos.length,
            },
        ]);
    };

    const removeVideo = (index) => {
        setData('videos', data.videos.filter((_, i) => i !== index));
    };

    // Manejo de archivos
    const handleHeroImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('hero_image', file);
            setHeroImagePreview(URL.createObjectURL(file));
        }
    };

    const handleHeroVideo = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validar tamaño (100MB = 100 * 1024 * 1024 bytes)
            const maxSize = 100 * 1024 * 1024; // 100MB
            if (file.size > maxSize) {
                alert('El video es demasiado grande. El tamaño máximo permitido es 100MB.');
                e.target.value = ''; // Limpiar el input
                return;
            }
            
            // Validar tipo de archivo
            const allowedTypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'video/x-msvideo'];
            if (!allowedTypes.includes(file.type)) {
                alert('Tipo de archivo no permitido. Solo se permiten: MP4, WebM, OGG, MOV, AVI.');
                e.target.value = ''; // Limpiar el input
                return;
            }
            
            setData('hero_video', file);
            setHeroVideoPreview(URL.createObjectURL(file));
        }
    };

    const handleHeroPoster = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('hero_poster', file);
            setHeroPosterPreview(URL.createObjectURL(file));
        }
    };

    const handleGaleria = (e) => {
        const files = Array.from(e.target.files);
        const newPreviews = files.map(file => URL.createObjectURL(file));
        setData('galeria', [...data.galeria, ...files]);
        setGaleriaPreviews([...galeriaPreviews, ...newPreviews]);
    };

    const removeGaleriaImage = (index) => {
        const nuevas = data.galeria.filter((_, i) => i !== index);
        const nuevasPreviews = galeriaPreviews.filter((_, i) => i !== index);
        setData('galeria', nuevas);
        setGaleriaPreviews(nuevasPreviews);
    };

    const handlePdfResumen = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('enlace_pdf_resumen', file);
            setPdfResumenPreview(file.name);
        }
    };

    const handlePdfPoster = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('enlace_pdf_poster', file);
            setPdfPosterPreview(file.name);
        }
    };


    const submit = (e) => {
        e.preventDefault();
        post(route('proyectos.store'), {
            forceFormData: true,
        });
    };

    return (
        <PublicLayout title="Crear Proyecto" auth={auth}>
            <Head title="Crear Proyecto" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href={route('proyectos.index')}
                        className="inline-flex items-center gap-2 text-primary-700 hover:text-primary-900 mb-4"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        Volver a Proyectos
                    </Link>
                    <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">
                        Crear Nuevo Proyecto
                    </h1>
                    <p className="text-slate-600">
                        Completa el formulario para registrar un nuevo proyecto de investigación
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-8">
                    {/* Información Básica */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white shadow-sm rounded-lg border border-slate-200 p-6"
                    >
                        <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
                            <FiFileText className="w-5 h-5" />
                            Información Básica
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <InputLabel htmlFor="titulo" value="Título del Proyecto *" />
                                <TextInput
                                    id="titulo"
                                    value={data.titulo}
                                    onChange={handleTituloChange}
                                    className="mt-1 w-full"
                                    required
                                />
                                <InputError message={errors.titulo} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="slug" value="Slug (URL amigable)" />
                                <TextInput
                                    id="slug"
                                    value={data.slug}
                                    onChange={(e) => setData('slug', e.target.value)}
                                    className="mt-1 w-full"
                                    placeholder="Se genera automáticamente desde el título"
                                />
                                <InputError message={errors.slug} className="mt-2" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel htmlFor="periodo" value="Período" />
                                    <div className="mt-1 space-y-3">
                                        {/* Selector de años */}
                                        <div className="flex items-center gap-3">
                                            <div className="flex-1">
                                                <label className="block text-xs font-medium text-slate-700 mb-1">
                                                    Año Inicio
                                                </label>
                                                <select
                                                    value={anoInicio}
                                                    onChange={(e) => handleAnoInicioChange(e.target.value)}
                                                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:border-primary-500 focus:ring-primary-500 text-sm"
                                                >
                                                    <option value="">Seleccionar año</option>
                                                    {anos.map((ano) => (
                                                        <option key={ano} value={ano}>
                                                            {ano}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="pt-6">
                                                <span className="text-slate-400 font-bold">–</span>
                                            </div>
                                            <div className="flex-1">
                                                <label className="block text-xs font-medium text-slate-700 mb-1">
                                                    Año Fin
                                                </label>
                                                <select
                                                    value={anoFin}
                                                    onChange={(e) => handleAnoFinChange(e.target.value)}
                                                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:border-primary-500 focus:ring-primary-500 text-sm"
                                                    disabled={!anoInicio}
                                                >
                                                    <option value="">Seleccionar año</option>
                                                    {anos.filter(ano => !anoInicio || parseInt(ano) >= parseInt(anoInicio)).map((ano) => (
                                                        <option key={ano} value={ano}>
                                                            {ano}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                        
                                        {/* Preview del período seleccionado */}
                                        {data.periodo && (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg"
                                            >
                                                <FiCalendar className="w-4 h-4 text-blue-600" />
                                                <span className="text-sm font-semibold text-blue-900">
                                                    {data.periodo}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setAnoInicio('');
                                                        setAnoFin('');
                                                        setData('periodo', '');
                                                    }}
                                                    className="ml-2 text-blue-600 hover:text-blue-800"
                                                >
                                                    <FiX className="w-4 h-4" />
                                                </button>
                                            </motion.div>
                                        )}
                                    </div>
                                    <InputError message={errors.periodo} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="estado" value="Estado *" />
                                    <select
                                        id="estado"
                                        value={data.estado}
                                        onChange={(e) => setData('estado', e.target.value)}
                                        className="mt-1 w-full border-slate-300 focus:border-primary-500 focus:ring-primary-500 rounded-md shadow-sm"
                                        required
                                    >
                                        <option value="Propuesta">Propuesta</option>
                                        <option value="En ejecución">En ejecución</option>
                                        <option value="Finalizado">Finalizado</option>
                                    </select>
                                    <InputError message={errors.estado} className="mt-2" />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="linea" value="Línea de Investigación" />
                                <TextInput
                                    id="linea"
                                    value={data.linea}
                                    onChange={(e) => setData('linea', e.target.value)}
                                    className="mt-1 w-full"
                                />
                                <InputError message={errors.linea} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="resumen" value="Resumen" />
                                <textarea
                                    id="resumen"
                                    value={data.resumen}
                                    onChange={(e) => setData('resumen', e.target.value)}
                                    rows={4}
                                    className="mt-1 w-full border-slate-300 focus:border-primary-500 focus:ring-primary-500 rounded-md shadow-sm"
                                />
                                <InputError message={errors.resumen} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="objetivo_general" value="Objetivo General" />
                                <textarea
                                    id="objetivo_general"
                                    value={data.objetivo_general}
                                    onChange={(e) => setData('objetivo_general', e.target.value)}
                                    rows={4}
                                    className="mt-1 w-full border-slate-300 focus:border-primary-500 focus:ring-primary-500 rounded-md shadow-sm"
                                />
                                <InputError message={errors.objetivo_general} className="mt-2" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Objetivos Específicos */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white shadow-sm rounded-lg border border-slate-200 p-6"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                <FiTarget className="w-5 h-5" />
                                Objetivos Específicos
                            </h3>
                            <button
                                type="button"
                                onClick={addObjetivoEspecifico}
                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-600 text-white text-sm rounded-md hover:bg-primary-700"
                            >
                                <FiPlus className="w-4 h-4" />
                                Agregar
                            </button>
                        </div>

                        <div className="space-y-3">
                            {data.objetivos_especificos.map((objetivo, index) => (
                                <div key={index} className="flex gap-2">
                                    <TextInput
                                        value={objetivo}
                                        onChange={(e) => {
                                            const nuevos = [...data.objetivos_especificos];
                                            nuevos[index] = e.target.value;
                                            setData('objetivos_especificos', nuevos);
                                        }}
                                        placeholder={`Objetivo ${index + 1}`}
                                        className="flex-1"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeObjetivoEspecifico(index)}
                                        className="px-3 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200"
                                    >
                                        <FiX className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Resultados Esperados */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white shadow-sm rounded-lg border border-slate-200 p-6"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                <FiCheckCircle className="w-5 h-5" />
                                Resultados Esperados
                            </h3>
                            <button
                                type="button"
                                onClick={addResultadoEsperado}
                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-600 text-white text-sm rounded-md hover:bg-primary-700"
                            >
                                <FiPlus className="w-4 h-4" />
                                Agregar
                            </button>
                        </div>

                        <div className="space-y-3">
                            {data.resultados_esperados.map((resultado, index) => (
                                <div key={index} className="flex gap-2">
                                    <TextInput
                                        value={resultado}
                                        onChange={(e) => {
                                            const nuevos = [...data.resultados_esperados];
                                            nuevos[index] = e.target.value;
                                            setData('resultados_esperados', nuevos);
                                        }}
                                        placeholder={`Resultado ${index + 1}`}
                                        className="flex-1"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeResultadoEsperado(index)}
                                        className="px-3 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200"
                                    >
                                        <FiX className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Miembros del Equipo */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white shadow-sm rounded-lg border border-slate-200 p-6"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                <FiUsers className="w-5 h-5" />
                                Miembros del Equipo
                            </h3>
                            <button
                                type="button"
                                onClick={addMiembro}
                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-600 text-white text-sm rounded-md hover:bg-primary-700"
                            >
                                <FiPlus className="w-4 h-4" />
                                Agregar Miembro
                            </button>
                        </div>

                        <div className="space-y-4">
                            {data.miembros.map((miembro, index) => (
                                <div key={index} className="p-4 border border-slate-200 rounded-md space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-slate-700">Miembro {index + 1}</span>
                                        <button
                                            type="button"
                                            onClick={() => removeMiembro(index)}
                                            className="text-red-600 hover:text-red-800"
                                        >
                                            <FiX className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <InputLabel value="Usuario *" />
                                            <select
                                                value={miembro.user_id}
                                                onChange={(e) => {
                                                    const nuevos = [...data.miembros];
                                                    nuevos[index].user_id = e.target.value;
                                                    
                                                    // Cargar datos del usuario seleccionado
                                                    if (e.target.value) {
                                                        const usuarioSeleccionado = users.find(u => u.id === parseInt(e.target.value));
                                                        if (usuarioSeleccionado) {
                                                            nuevos[index].institucion = usuarioSeleccionado.institucion || '';
                                                            nuevos[index].especialidad = usuarioSeleccionado.especialidad || '';
                                                            nuevos[index].bio = usuarioSeleccionado.bio || '';
                                                        }
                                                    } else {
                                                        nuevos[index].institucion = '';
                                                        nuevos[index].especialidad = '';
                                                        nuevos[index].bio = '';
                                                    }
                                                    
                                                    setData('miembros', nuevos);
                                                }}
                                                className="mt-1 w-full border-slate-300 focus:border-primary-500 focus:ring-primary-500 rounded-md shadow-sm"
                                                required
                                            >
                                                <option value="">Seleccionar usuario</option>
                                                {users.filter(user => ['Administrador', 'Investigador'].includes(user.role)).map((user) => (
                                                    <option key={user.id} value={user.id}>
                                                        {user.name} ({user.email}) - {user.role}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <InputLabel value="Rol *" />
                                            <select
                                                value={miembro.rol}
                                                onChange={(e) => {
                                                    const nuevos = [...data.miembros];
                                                    nuevos[index].rol = e.target.value;
                                                    setData('miembros', nuevos);
                                                }}
                                                className="mt-1 w-full border-slate-300 focus:border-primary-500 focus:ring-primary-500 rounded-md shadow-sm"
                                                required
                                            >
                                                <option value="Director">Director</option>
                                                <option value="Co-Director">Co-Director</option>
                                                <option value="Colaborador Interno">Colaborador Interno</option>
                                                <option value="Colaborador Externo">Colaborador Externo</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <InputLabel value="Institución" />
                                            <TextInput
                                                value={miembro.institucion}
                                                onChange={(e) => {
                                                    const nuevos = [...data.miembros];
                                                    nuevos[index].institucion = e.target.value;
                                                    setData('miembros', nuevos);
                                                }}
                                                className="mt-1 w-full"
                                            />
                                        </div>

                                        <div>
                                            <InputLabel value="Especialidad" />
                                            <TextInput
                                                value={miembro.especialidad}
                                                onChange={(e) => {
                                                    const nuevos = [...data.miembros];
                                                    nuevos[index].especialidad = e.target.value;
                                                    setData('miembros', nuevos);
                                                }}
                                                className="mt-1 w-full"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Botones de acción */}
                    <div className="flex items-center justify-end gap-4 pt-6 border-t border-slate-200">
                        <Link
                            href={route('proyectos.index')}
                            className="px-6 py-2 bg-slate-200 text-slate-700 rounded-md hover:bg-slate-300 transition-colors"
                        >
                            Cancelar
                        </Link>
                        <PrimaryButton disabled={processing}>
                            {processing ? 'Creando...' : 'Crear Proyecto'}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </PublicLayout>
    );
}

