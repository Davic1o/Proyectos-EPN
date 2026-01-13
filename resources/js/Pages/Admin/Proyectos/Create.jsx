import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    FiArrowLeft,
    FiPlus,
    FiX,
    FiUpload,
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
        post(route('admin.proyectos.store'), {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Crear Nuevo Proyecto
                    </h2>
                    <Link
                        href={route('admin.proyectos.index')}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        Volver
                    </Link>
                </div>
            }
        >
            <Head title="Crear Proyecto" />

            <div className="py-8">
                <div className="max-w-5xl mx-auto sm:px-6 lg:px-8">
                    <form onSubmit={submit} className="space-y-8">
                        {/* Información Básica */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white shadow-sm rounded-lg border border-gray-200 p-6"
                        >
                            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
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
                                    <InputLabel htmlFor="slug" value="Slug (URL amigable) *" />
                                    <TextInput
                                        id="slug"
                                        value={data.slug}
                                        onChange={(e) => setData('slug', e.target.value)}
                                        className="mt-1 w-full"
                                        required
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
                                                    <label className="block text-xs font-medium text-gray-700 mb-1">
                                                        Año Inicio
                                                    </label>
                                                    <select
                                                        value={anoInicio}
                                                        onChange={(e) => handleAnoInicioChange(e.target.value)}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 text-sm"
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
                                                    <span className="text-gray-400 font-bold">–</span>
                                                </div>
                                                <div className="flex-1">
                                                    <label className="block text-xs font-medium text-gray-700 mb-1">
                                                        Año Fin
                                                    </label>
                                                    <select
                                                        value={anoFin}
                                                        onChange={(e) => handleAnoFinChange(e.target.value)}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 text-sm"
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
                                            className="mt-1 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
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
                                        className="mt-1 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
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
                                        className="mt-1 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
                                    />
                                    <InputError message={errors.objetivo_general} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="hipotesis" value="Hipótesis" />
                                    <textarea
                                        id="hipotesis"
                                        value={data.hipotesis}
                                        onChange={(e) => setData('hipotesis', e.target.value)}
                                        rows={3}
                                        className="mt-1 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
                                    />
                                    <InputError message={errors.hipotesis} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="estado_arte_breve" value="Estado del Arte (Breve)" />
                                    <textarea
                                        id="estado_arte_breve"
                                        value={data.estado_arte_breve}
                                        onChange={(e) => setData('estado_arte_breve', e.target.value)}
                                        rows={5}
                                        className="mt-1 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
                                    />
                                    <InputError message={errors.estado_arte_breve} className="mt-2" />
                                </div>
                            </div>
                        </motion.div>

                        {/* Objetivos Específicos */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white shadow-sm rounded-lg border border-gray-200 p-6"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <FiTarget className="w-5 h-5" />
                                    Objetivos Específicos
                                </h3>
                                <button
                                    type="button"
                                    onClick={addObjetivoEspecifico}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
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
                            className="bg-white shadow-sm rounded-lg border border-gray-200 p-6"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <FiCheckCircle className="w-5 h-5" />
                                    Resultados Esperados
                                </h3>
                                <button
                                    type="button"
                                    onClick={addResultadoEsperado}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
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
                            className="bg-white shadow-sm rounded-lg border border-gray-200 p-6"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <FiUsers className="w-5 h-5" />
                                    Miembros del Equipo
                                </h3>
                                <button
                                    type="button"
                                    onClick={addMiembro}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                                >
                                    <FiPlus className="w-4 h-4" />
                                    Agregar Miembro
                                </button>
                            </div>

                            <div className="space-y-4">
                                {data.miembros.map((miembro, index) => (
                                    <div key={index} className="p-4 border border-gray-200 rounded-md space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-gray-700">Miembro {index + 1}</span>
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
                                                    className="mt-1 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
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
                                                    className="mt-1 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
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

                                        <div>
                                            <InputLabel value="Biografía" />
                                            <textarea
                                                value={miembro.bio}
                                                onChange={(e) => {
                                                    const nuevos = [...data.miembros];
                                                    nuevos[index].bio = e.target.value;
                                                    setData('miembros', nuevos);
                                                }}
                                                rows={2}
                                                className="mt-1 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Hero Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="bg-white shadow-sm rounded-lg border border-gray-200 p-6"
                        >
                            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                                <FiImage className="w-5 h-5" />
                                Hero Section
                            </h3>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <InputLabel value="Imagen Hero" />
                                    {heroImagePreview && (
                                        <img src={heroImagePreview} alt="Preview" className="mt-2 w-full h-32 object-cover rounded-md" />
                                    )}
                                    <label className="mt-2 block">
                                        <span className="sr-only">Seleccionar imagen</span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleHeroImage}
                                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                        />
                                    </label>
                                    <InputError message={errors.hero_image} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel value="Video Hero" />
                                    {heroVideoPreview && (
                                        <video src={heroVideoPreview} controls className="mt-2 w-full h-32 rounded-md" />
                                    )}
                                    <label className="mt-2 block">
                                        <span className="sr-only">Seleccionar video</span>
                                        <input
                                            type="file"
                                            accept="video/mp4,video/webm,video/ogg,video/quicktime,video/x-msvideo"
                                            onChange={handleHeroVideo}
                                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                        />
                                    </label>
                                    <InputError message={errors.hero_video} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel value="Poster del Video" />
                                    {heroPosterPreview && (
                                        <img src={heroPosterPreview} alt="Preview" className="mt-2 w-full h-32 object-cover rounded-md" />
                                    )}
                                    <label className="mt-2 block">
                                        <span className="sr-only">Seleccionar poster</span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleHeroPoster}
                                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                        />
                                    </label>
                                    <InputError message={errors.hero_poster} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel value="ID de YouTube (opcional)" />
                                    <TextInput
                                        value={data.hero_youtube_id}
                                        onChange={(e) => setData('hero_youtube_id', e.target.value)}
                                        placeholder="Ej: dQw4w9WgXcQ"
                                        className="mt-1 w-full"
                                    />
                                    <InputError message={errors.hero_youtube_id} className="mt-2" />
                                </div>
                            </div>
                        </motion.div>

                        {/* Enlaces y Documentos */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="bg-white shadow-sm rounded-lg border border-gray-200 p-6"
                        >
                            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                                <FiLink className="w-5 h-5" />
                                Enlaces y Documentos
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <InputLabel value="Enlace Web" />
                                    <TextInput
                                        type="url"
                                        value={data.enlace_web}
                                        onChange={(e) => setData('enlace_web', e.target.value)}
                                        placeholder="https://..."
                                        className="mt-1 w-full"
                                    />
                                    <InputError message={errors.enlace_web} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel value="PDF Resumen Ejecutivo" />
                                    {pdfResumenPreview && (
                                        <p className="mt-2 text-sm text-gray-600">{pdfResumenPreview}</p>
                                    )}
                                    <label className="mt-2 block">
                                        <span className="sr-only">Seleccionar PDF</span>
                                        <input
                                            type="file"
                                            accept=".pdf"
                                            onChange={handlePdfResumen}
                                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                        />
                                    </label>
                                    <InputError message={errors.enlace_pdf_resumen} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel value="PDF Póster Científico" />
                                    {pdfPosterPreview && (
                                        <p className="mt-2 text-sm text-gray-600">{pdfPosterPreview}</p>
                                    )}
                                    <label className="mt-2 block">
                                        <span className="sr-only">Seleccionar PDF</span>
                                        <input
                                            type="file"
                                            accept=".pdf"
                                            onChange={handlePdfPoster}
                                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                        />
                                    </label>
                                    <InputError message={errors.enlace_pdf_poster} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel value="Enlace Repositorio" />
                                    <TextInput
                                        type="url"
                                        value={data.enlace_repo}
                                        onChange={(e) => setData('enlace_repo', e.target.value)}
                                        placeholder="https://github.com/..."
                                        className="mt-1 w-full"
                                    />
                                    <InputError message={errors.enlace_repo} className="mt-2" />
                                </div>
                            </div>
                        </motion.div>

                        {/* Videos */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            className="bg-white shadow-sm rounded-lg border border-gray-200 p-6"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <FiVideo className="w-5 h-5" />
                                    Videos
                                </h3>
                                <button
                                    type="button"
                                    onClick={addVideo}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                                >
                                    <FiPlus className="w-4 h-4" />
                                    Agregar Video
                                </button>
                            </div>

                            <div className="space-y-4">
                                {data.videos.map((video, index) => (
                                    <div key={index} className="p-4 border border-gray-200 rounded-md space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-gray-700">Video {index + 1}</span>
                                            <button
                                                type="button"
                                                onClick={() => removeVideo(index)}
                                                className="text-red-600 hover:text-red-800"
                                            >
                                                <FiX className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div>
                                            <InputLabel value="URL del Video *" />
                                            <TextInput
                                                type="url"
                                                value={video.url || ''}
                                                onChange={(e) => {
                                                    const nuevos = [...data.videos];
                                                    nuevos[index].url = e.target.value;
                                                    setData('videos', nuevos);
                                                }}
                                                placeholder="https://www.youtube.com/watch?v=... o https://vimeo.com/..."
                                                className="mt-1 w-full"
                                                required
                                            />
                                            <p className="mt-1 text-xs text-gray-500">
                                                Ingresa la URL completa del video (YouTube, Vimeo, etc.)
                                            </p>
                                        </div>

                                        <div>
                                            <InputLabel value="Título del Video" />
                                            <TextInput
                                                value={video.titulo}
                                                onChange={(e) => {
                                                    const nuevos = [...data.videos];
                                                    nuevos[index].titulo = e.target.value;
                                                    setData('videos', nuevos);
                                                }}
                                                placeholder="Título descriptivo"
                                                className="mt-1 w-full"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Galería */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="bg-white shadow-sm rounded-lg border border-gray-200 p-6"
                        >
                            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                                <FiImage className="w-5 h-5" />
                                Galería de Imágenes
                            </h3>

                            {galeriaPreviews.length > 0 && (
                                <div className="grid grid-cols-4 gap-4 mb-4">
                                    {galeriaPreviews.map((preview, index) => (
                                        <div key={index} className="relative">
                                            <img src={preview} alt={`Preview ${index + 1}`} className="w-full h-32 object-cover rounded-md" />
                                            <button
                                                type="button"
                                                onClick={() => removeGaleriaImage(index)}
                                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                            >
                                                <FiX className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <label className="block">
                                <span className="sr-only">Seleccionar imágenes</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleGaleria}
                                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                />
                            </label>
                            <InputError message={errors.galeria} className="mt-2" />
                        </motion.div>

                        {/* Botones de acción */}
                        <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
                            <Link
                                href={route('admin.proyectos.index')}
                                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                            >
                                Cancelar
                            </Link>
                            <PrimaryButton disabled={processing}>
                                {processing ? 'Creando...' : 'Crear Proyecto'}
                            </PrimaryButton>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

