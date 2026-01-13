// resources/js/Pages/ShowProyecto.jsx
import React, { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowLeft, FiClock, FiUsers, FiBookOpen, FiFileText,
  FiDownload, FiGlobe, FiChevronDown, FiPlayCircle, FiTarget, FiAward,
  FiCheckCircle, FiCalendar, FiTrendingUp, FiExternalLink, FiMapPin,
  FiZap, FiLayers, FiGrid, FiShare2, FiMail, FiMaximize2, FiX, FiVideo,
  FiGithub, FiInfo, FiUser, FiEye, FiChevronLeft, FiChevronRight
} from "react-icons/fi";
import PublicLayout from "@/Layouts/PublicLayout";
import Modal from "@/Components/Modal";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslatedText, getTranslatedArray } from "@/utils/projectTranslations";
import { t } from "@/utils/translations";
import TypewriterText from "@/Components/TypewriterText";

/* ===== Componentes Reutilizables ===== */
const Badge = ({ children, variant = "default", icon: Icon }) => {
  const variants = {
    default: "bg-blue-50 text-blue-700 border border-blue-700",
    success: "bg-slate-100 text-slate-800 border border-slate-400",
    info: "bg-slate-50 text-slate-700 border border-slate-300",
  };

  return (
    <span className={`inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 text-xs font-bold uppercase tracking-wider ${variants[variant]} mr-1.5 sm:mr-2 md:mr-3 mb-1.5 sm:mb-2 md:mb-3 break-words`}>
      {Icon && <Icon className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" strokeWidth={2} />}
      <span className="break-words">{children}</span>
    </span>
  );
};

const StatCard = ({ icon: Icon, label, value, onClick, showButton = false, language = 'es' }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={`border-2 border-slate-200 bg-white p-3 sm:p-4 md:p-6 hover:border-blue-700 hover:shadow-md transition-all rounded-lg sm:rounded-xl ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
        <div className="p-2 sm:p-2.5 md:p-3 bg-slate-100 text-slate-700 rounded-md sm:rounded-lg flex-shrink-0">
          <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" strokeWidth={1.5} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm text-slate-600 mb-1 font-medium uppercase tracking-wide break-words">{label}</p>
          <p className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-slate-700 break-words">{value}</p>
          {showButton && onClick && (
            <button className="mt-2 sm:mt-3 text-xs text-blue-700 hover:text-blue-800 font-medium uppercase tracking-wide flex items-center gap-1">
              <FiEye className="w-3 h-3" />
              <span className="hidden sm:inline">{t('proyecto.verDetalles', language)}</span>
              <span className="sm:hidden">{t('proyecto.verDetalles', language)}</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Section = ({ title, subtitle, children, icon: Icon }) => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 sm:mb-12 md:mb-16">
      <div className="flex items-center gap-3 sm:gap-4 md:gap-6 mb-3 sm:mb-4">
        {Icon && (
          <div className="p-2.5 sm:p-3 md:p-3.5 bg-blue-700 text-white rounded-md flex-shrink-0">
            <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.5} />
          </div>
        )}
        <div className="flex-1 border-b-2 border-slate-200 pb-2 sm:pb-3 min-w-0">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-slate-900 tracking-tight break-words">{title}</h2>
        </div>
      </div>
      {subtitle && (
        <p className="text-slate-600 text-sm sm:text-base font-light ml-0 sm:ml-12 md:ml-[4.5rem] italic max-w-3xl">{subtitle}</p>
      )}
    </motion.div>
    <div>{children}</div>
  </section>
);

/* ===== Componente Principal ===== */
export default function ShowProyecto({ proyecto: proyectoProp = {} }) {
  const { language } = useLanguage();
  const [openEA, setOpenEA] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showObjetivoModal, setShowObjetivoModal] = useState(false);
  const [showResultadosModal, setShowResultadosModal] = useState(false);
  const [showEquipoModal, setShowEquipoModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [showResumenModal, setShowResumenModal] = useState(false);

  // Estados para gestos táctiles
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Usar los datos que vienen de Inertia
  const proyecto = proyectoProp;

  const estadoConfig = {
    "En ejecución": {
      color: "bg-blue-700",
      pill: "bg-blue-50 text-blue-700 border-blue-700",
    },
    Propuesta: {
      color: "bg-slate-600",
      pill: "bg-slate-100 text-slate-700 border-slate-400",
    },
    Finalizado: {
      color: "bg-slate-400",
      pill: "bg-slate-50 text-slate-600 border-slate-300",
    },
  };

  const cfg = estadoConfig[proyecto?.estado] || estadoConfig["En ejecución"];

  // Función helper para detectar si es YouTube
  const isYouTube = (url) => {
    if (!url) return false;
    return url.includes('youtube.com') || url.includes('youtu.be');
  };

  // Función helper para detectar si es PDF
  const isPDF = (url) => {
    if (!url) return false;
    return url.toLowerCase().endsWith('.pdf') || url.toLowerCase().includes('.pdf');
  };

  // Navegación con teclado en el modal
  useEffect(() => {
    if (selectedImageIndex === null || !proyecto?.galeria) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIndex = selectedImageIndex > 0 ? selectedImageIndex - 1 : proyecto.galeria.length - 1;
        setSelectedImageIndex(prevIndex);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIndex = selectedImageIndex < proyecto.galeria.length - 1 ? selectedImageIndex + 1 : 0;
        setSelectedImageIndex(nextIndex);
      } else if (e.key === 'Escape') {
        setSelectedImageIndex(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, proyecto?.galeria]);

  // Funciones para gestos táctiles (swipe)
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd || !proyecto?.galeria) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isRightSwipe) {
      // Swipe derecha = siguiente imagen (como deslizar hacia adelante)
      const nextIndex = selectedImageIndex < proyecto.galeria.length - 1 ? selectedImageIndex + 1 : 0;
      setSelectedImageIndex(nextIndex);
    } else if (isLeftSwipe) {
      // Swipe izquierda = imagen anterior (como deslizar hacia atrás)
      const prevIndex = selectedImageIndex > 0 ? selectedImageIndex - 1 : proyecto.galeria.length - 1;
      setSelectedImageIndex(prevIndex);
    }

    // Resetear valores para el próximo gesto
    setTouchStart(null);
    setTouchEnd(null);
  };

  // Si no hay proyecto, mostrar mensaje
  const tituloText = getTranslatedText(proyecto?.titulo, language);
  if (!proyecto || !tituloText) {
    return (
      <PublicLayout title={t('proyecto.noEncontrado', language)}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-700 mb-4">{t('proyecto.noEncontrado', language)}</h1>
          <Link href="/proyectos" className="text-blue-700 hover:text-blue-800">
            {t('proyecto.volverListado', language)}
          </Link>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout title={`Proyecto · ${tituloText}`}>
      {/* ===== HERO ACADÉMICO ===== */}
      <section className="relative overflow-hidden bg-slate-700">
        <div className="relative h-[50vh] min-h-[400px] sm:h-[60vh] sm:min-h-[500px] md:h-[65vh] md:min-h-[550px] md:max-h-[750px]">
          <motion.div initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.5 }} className="absolute inset-0">
            <img src={proyecto?.hero?.poster || proyecto?.hero?.image || "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80"} alt={tituloText || "Proyecto"} className="w-full h-full object-cover" />
          </motion.div>

          {/* Overlay institucional - más transparente */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-700/60 via-slate-700/50 to-slate-700/40" />

          {/* Líneas decorativas */}
          <div className="absolute top-0 left-0 w-2 h-full bg-blue-700" />
          <div className="absolute top-0 right-0 w-2 h-full bg-blue-700" />

          {/* Contenido */}
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 md:pb-16 lg:pb-20 w-full">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="max-w-4xl">
                <Link
                  href="/proyectos"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/90 hover:text-white mb-4 sm:mb-6 transition-colors bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 border border-white/20 font-medium uppercase tracking-wider"
                >
                  <FiArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Volver al Catálogo</span>
                  <span className="sm:hidden">Volver</span>
                </Link>

                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-4 sm:mb-6 md:mb-8 leading-tight">
                  <TypewriterText speed={20}>
                    {tituloText || t('proyecto.proyectoLabel', language)}
                  </TypewriterText>
                </h1>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {proyecto?.periodo && (
                    <Badge variant="success" icon={FiClock}>
                      {proyecto.periodo}
                    </Badge>
                  )}
                  {proyecto?.estado && (
                    <Badge variant={proyecto.estado === "En ejecución" ? "default" : "success"} icon={FiZap}>
                      {proyecto.estado}
                    </Badge>
                  )}
                  {proyecto?.linea && (
                    <Badge variant="info" icon={FiLayers}>
                      {getTranslatedText(proyecto.linea, language)}
                    </Badge>
                  )}
                </div>

                <div className="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  {proyecto?.enlaces?.pdfResumen && (
                    <a
                      href={proyecto.enlaces.pdfResumen}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 bg-blue-700 text-white font-semibold hover:bg-blue-800 transition-all uppercase tracking-widest text-xs w-full sm:w-auto"
                    >
                      <FiDownload className="w-4 h-4" />
                      <span className="hidden sm:inline">{t('proyecto.descargarResumenEjecutivo', language)}</span>
                      <span className="sm:hidden">{t('proyecto.descargarResumen', language)}</span>
                    </a>
                  )}
                  <button
                    onClick={() => setShowShareMenu(!showShareMenu)}
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 bg-transparent border-2 border-white/30 text-white font-semibold hover:bg-white/10 hover:border-white/50 transition-all uppercase tracking-widest text-xs w-full sm:w-auto"
                  >
                    <FiShare2 className="w-4 h-4" />
                    <span className="hidden sm:inline">{t('proyecto.compartirProyecto', language)}</span>
                    <span className="sm:hidden">{t('proyecto.compartir', language)}</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO (opcional) */}
      {(proyecto.hero.video || proyecto.hero.youtubeId) && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 md:-mt-16 relative z-20 mb-8 sm:mb-12 md:mb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="overflow-hidden shadow-xl border-2 sm:border-4 border-white bg-black rounded-lg sm:rounded-xl md:rounded-2xl">
            {proyecto.hero.video ? (
              <video controls poster={proyecto.hero.poster} className="w-full h-[240px] sm:h-[360px] md:h-[480px] lg:h-[600px] object-cover">
                <source src={proyecto.hero.video} type="video/mp4" />
              </video>
            ) : proyecto.hero.youtubeId ? (
              <div className="relative w-full aspect-video">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${proyecto.hero.youtubeId}`}
                  title={t('proyecto.videoProyecto', language)}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : null}
          </motion.div>
        </div>
      )}

      {/* ESTADÍSTICAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <StatCard
            icon={FiUsers}
            label={t('proyecto.equipo', language)}
            value={(proyecto.equipo.directores?.length || 0) + (proyecto.equipo.colaboradores?.length || 0)}
            onClick={() => setShowEquipoModal(true)}
            showButton={true}
            language={language}
          />
          <StatCard
            icon={FiTarget}
            label={t('proyecto.objetivoGeneral', language)}
            value="1"
            onClick={() => setShowObjetivoModal(true)}
            showButton={true}
            language={language}
          />
          <StatCard
            icon={FiAward}
            label={t('proyecto.resultadosEsperados', language)}
            value={proyecto.resultadosEsperados.length}
            onClick={() => setShowResultadosModal(true)}
            showButton={true}
            language={language}
          />
        </div>
      </section>

      {/* RESUMEN + ODS */}
      <Section title={t('proyecto.resumenEjecutivo', language)} icon={FiFileText}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-2">
            <div className="border-l-4 border-blue-700 pl-4 sm:pl-6">
              <p className="text-slate-700 leading-relaxed text-base sm:text-lg font-light">
                <TypewriterText speed={15}>
                  {getTranslatedText(proyecto?.resumen, language) || t('proyecto.sinResumenDisponible', language)}
                </TypewriterText>
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
            {proyecto?.ods && proyecto.ods.length > 0 && (
              <div className="border-2 border-slate-200 bg-slate-50 p-6 rounded-xl">
                <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2 uppercase tracking-wide text-sm">
                  <FiAward className="w-5 h-5" strokeWidth={2} />
                  {t('proyecto.objetivosDesarrolloSostenible', language)}
                </h3>
                <div className="space-y-3">
                  {proyecto.ods.map((o) => (
                    <div key={o} className="flex items-center gap-3 p-3 bg-white border-2 border-slate-200 text-sm font-medium text-slate-800 rounded-lg">
                      <div className="w-2 h-2 bg-blue-700" />
                      {o}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </Section>

      {/* EQUIPO (CORREGIDO) */}
      <Section title={t('proyecto.equipoInvestigacion', language)} icon={FiUsers}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
          {/* Directores */}
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="h-1 w-10 sm:w-12 md:w-16 bg-blue-700" />
              <h3 className="text-base sm:text-lg md:text-xl font-serif font-bold text-slate-700">{t('proyecto.direccionProyecto', language)}</h3>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {(proyecto?.equipo?.directores || []).map((p, idx) => (
                <motion.div
                  key={p.nombre}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  onClick={() => setSelectedMember(p)}
                  className="group border-2 border-slate-200 bg-white p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl hover:border-blue-700 hover:shadow-md transition-all flex gap-3 sm:gap-4 items-center cursor-pointer"
                >
                  <img
                    src={p.avatar || "https://ui-avatars.com/api/?name=" + encodeURIComponent(p.nombre)}
                    className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-full object-cover ring-2 sm:ring-4 ring-slate-100 flex-shrink-0"
                    alt={p.nombre}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-700 text-sm sm:text-base truncate">{p.nombre}</p>
                    <p className="text-xs sm:text-sm text-blue-700 font-medium">{p.rol}</p>
                    {p.email && <p className="text-xs text-slate-500 mt-1 truncate">{p.email}</p>}
                    {p.institucion && <p className="text-xs text-slate-500 truncate">{getTranslatedText(p.institucion, language)}</p>}
                  </div>
                  <FiInfo className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 group-hover:text-blue-700 transition-colors flex-shrink-0" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Colaboradores */}
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="h-1 w-10 sm:w-12 md:w-16 bg-blue-700" />
              <h3 className="text-base sm:text-lg md:text-xl font-serif font-bold text-slate-700">{t('proyecto.colaboradores', language)}</h3>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {(proyecto?.equipo?.colaboradores || []).map((p, idx) => (
                <motion.div
                  key={p.nombre}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  onClick={() => setSelectedMember(p)}
                  className="group border-2 border-slate-200 bg-white p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl hover:border-blue-700 hover:shadow-md transition-all flex gap-3 sm:gap-4 items-center cursor-pointer"
                >
                  <img
                    src={p.avatar || "https://ui-avatars.com/api/?name=" + encodeURIComponent(p.nombre)}
                    className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-full object-cover ring-2 sm:ring-4 ring-slate-100 flex-shrink-0"
                    alt={p.nombre}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-700 text-sm sm:text-base truncate">{p.nombre}</p>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">{p.rol}</p>
                    {p.email && <p className="text-xs text-slate-500 mt-1 truncate">{p.email}</p>}
                    {p.institucion && <p className="text-xs text-slate-500 truncate">{getTranslatedText(p.institucion, language)}</p>}
                  </div>
                  <FiInfo className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 group-hover:text-blue-700 transition-colors flex-shrink-0" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ESTADO DEL ARTE (MOVIDO AQUÍ) */}
      <Section title={t('proyecto.estadoArte', language)} icon={FiBookOpen} subtitle={t('proyecto.marcoTeorico', language)}>
        <div className="mt-2 border-2 border-slate-200 bg-slate-50 p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl md:rounded-2xl">
          <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none">
            <p className="text-slate-700 leading-relaxed mb-6 sm:mb-8 font-light text-sm sm:text-base md:text-lg">
              <TypewriterText speed={15}>
                {getTranslatedText(proyecto?.estadoArteBreve, language) || t('proyecto.sinInformacionDisponible', language)}
              </TypewriterText>
            </p>

            <h4 className="text-base sm:text-lg font-serif font-bold text-slate-700 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <div className="w-1 h-5 sm:h-6 bg-blue-700" />
              Aspectos Clave Revisados
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {(proyecto?.estadoArteAspectos && proyecto.estadoArteAspectos.length > 0) ? (
                proyecto.estadoArteAspectos.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-white border-2 border-slate-200 rounded-md sm:rounded-lg">
                    <FiCheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-700 flex-shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-slate-700 text-xs sm:text-sm font-light break-words">
                      <TypewriterText speed={10}>
                        {getTranslatedText(item, language)}
                      </TypewriterText>
                    </span>
                  </div>
                ))
              ) : (
                <div className="col-span-1 md:col-span-2 text-center text-slate-500 py-4 text-sm sm:text-base">
                  No hay aspectos clave registrados
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* GALERÍA */}
      <Section title={t('proyecto.galeriaMultimedia', language)} icon={FiGrid} subtitle={t('proyecto.imagenesDiagramas', language)}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {(proyecto?.galeria || []).map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImageIndex(i)}
              className="group relative overflow-hidden border-2 border-slate-200 bg-white hover:border-blue-700 hover:shadow-md transition-all cursor-pointer aspect-square rounded-lg sm:rounded-xl"
            >
              <img src={`${src}`} alt={`Galería ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-700/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white text-sm font-medium flex items-center gap-2 uppercase tracking-wide">
                  <FiMaximize2 className="w-4 h-4" />
                  Ampliar
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {proyecto?.hero?.video && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8 overflow-hidden border-4 border-slate-200 rounded-2xl">
            <div className="relative bg-black">
              <video controls className="w-full h-[360px] md:h-[440px] object-cover" poster={proyecto.hero.poster}>
                <source src={proyecto.hero.video} type="video/mp4" />
              </video>
            </div>
          </motion.div>
        )}
      </Section>

      {/* Modal imagen */}
      <AnimatePresence>
        {selectedImageIndex !== null && proyecto?.galeria && proyecto.galeria.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImageIndex(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex items-center justify-center w-full h-full"
            >
              {/* Botón cerrar */}
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white hover:text-slate-300 transition-colors z-10 bg-black/50 rounded-full p-2 hover:bg-black/70"
              >
                <FiX className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>

              {/* Flecha izquierda - Anterior */}
              {proyecto.galeria.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const prevIndex = selectedImageIndex > 0 ? selectedImageIndex - 1 : proyecto.galeria.length - 1;
                    setSelectedImageIndex(prevIndex);
                  }}
                  className="absolute left-4 md:left-8 text-white hover:text-slate-300 transition-colors z-10 bg-black/50 rounded-full p-3 hover:bg-black/70 hidden md:flex items-center justify-center"
                  aria-label={t('proyecto.imagenAnterior', language)}
                >
                  <FiChevronLeft className="w-8 h-8" />
                </button>
              )}

              {/* Imagen con soporte para gestos táctiles */}
              <div
                className="w-[95vw] h-[95vw] sm:w-[90vw] sm:h-[90vw] md:w-[90vmin] md:h-[90vmin] max-w-[90vw] max-h-[90vh] aspect-square touch-none"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                <motion.img
                  key={selectedImageIndex}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  src={proyecto.galeria[selectedImageIndex]}
                  alt={`Galería ${selectedImageIndex + 1}`}
                  className="w-full h-full object-contain border-4 border-white rounded-xl select-none"
                  draggable={false}
                />
              </div>

              {/* Flecha derecha - Siguiente */}
              {proyecto.galeria.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const nextIndex = selectedImageIndex < proyecto.galeria.length - 1 ? selectedImageIndex + 1 : 0;
                    setSelectedImageIndex(nextIndex);
                  }}
                  className="absolute right-4 md:right-8 text-white hover:text-slate-300 transition-colors z-10 bg-black/50 rounded-full p-3 hover:bg-black/70 hidden md:flex items-center justify-center"
                  aria-label={t('proyecto.imagenSiguiente', language)}
                >
                  <FiChevronRight className="w-8 h-8" />
                </button>
              )}

              {/* Indicador de posición (solo en pantalla grande si hay más de 1 imagen) */}
              {proyecto.galeria.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white bg-black/50 rounded-full px-4 py-2 text-sm font-medium hidden md:block">
                  {selectedImageIndex + 1} / {proyecto.galeria.length}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PRODUCTOS ACADÉMICOS */}
      <Section title={t('proyecto.recursosPublicaciones', language)} icon={FiBookOpen}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Resumen Ejecutivo con modal */}
          {proyecto?.enlaces?.pdfResumen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 * 0.05 }}
              className="group relative bg-gradient-to-br from-white to-slate-50 border-l-4 border-blue-700 shadow-sm hover:shadow-lg transition-all overflow-hidden"
            >
              <div className="p-5 sm:p-6 md:p-8">
                <div className="flex items-start justify-between mb-4 sm:mb-6">
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                    <div className="p-2.5 sm:p-3 bg-blue-700 text-white rounded-md group-hover:bg-blue-800 transition-colors flex-shrink-0">
                      <FiFileText className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Documento</div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 leading-tight">Resumen Ejecutivo</h3>
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-6 leading-relaxed font-light">
                  Documento técnico que presenta los aspectos fundamentales del proyecto de investigación doctoral.
                </p>
                <div className="flex flex-col gap-2 sm:gap-3">
                  <a
                    href={proyecto.enlaces.pdfResumen}
                    download
                    className="flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 bg-blue-700 text-white font-medium hover:bg-blue-800 transition-colors text-xs sm:text-sm uppercase tracking-wider"
                  >
                    <FiDownload className="w-4 h-4" strokeWidth={2} />
                    {t('proyecto.descargarPDF', language)}
                  </a>
                  <button
                    onClick={() => setShowResumenModal(true)}
                    className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-blue-300 text-blue-700 font-medium hover:border-blue-400 hover:bg-blue-50 transition-colors text-xs sm:text-sm"
                  >
                    <FiEye className="w-4 h-4" />
                    Vista Previa
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Póster Científico */}
          {proyecto?.enlaces?.pdfPoster && (
            <motion.a
              href={proyecto.enlaces.pdfPoster}
              download
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1 * 0.05 }}
              className="group relative bg-gradient-to-br from-white to-slate-50 border-l-4 border-blue-700 shadow-sm hover:shadow-lg transition-all overflow-hidden block"
            >
              <div className="p-5 sm:p-6 md:p-8">
                <div className="flex items-start justify-between mb-4 sm:mb-6">
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                    <div className="p-2.5 sm:p-3 bg-blue-700 text-white rounded-md group-hover:bg-blue-800 transition-colors flex-shrink-0">
                      <FiFileText className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Póster</div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 leading-tight">Póster Científico</h3>
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-6 leading-relaxed font-light">
                  Presentación visual diseñada para congresos y eventos académicos internacionales.
                </p>
                <div className="flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 bg-blue-700 text-white font-medium hover:bg-blue-800 transition-colors text-xs sm:text-sm uppercase tracking-wider">
                  <FiDownload className="w-4 h-4" strokeWidth={2} />
                  {t('proyecto.descargarPoster', language)}
                </div>
              </div>
            </motion.a>
          )}

          {/* Videos */}
          {(proyecto?.enlaces?.videos && proyecto.enlaces.videos.length > 0) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 2 * 0.05 }}
              className="group relative bg-gradient-to-br from-white to-slate-50 border-l-4 border-blue-700 shadow-sm hover:shadow-lg transition-all overflow-hidden"
            >
              <div className="p-5 sm:p-6 md:p-8">
                <div className="flex items-start justify-between mb-4 sm:mb-6">
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                    <div className="p-2.5 sm:p-3 bg-blue-700 text-white rounded-md group-hover:bg-blue-800 transition-colors flex-shrink-0">
                      <FiVideo className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Multimedia</div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 leading-tight">Videos</h3>
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-6 leading-relaxed font-light">
                  Material audiovisual complementario del proyecto de investigación.
                </p>
                <div className="space-y-2 sm:space-y-3">
                  {proyecto.enlaces.videos.map((video, idx) => {
                    const isYT = isYouTube(video.url);
                    return (
                      <a
                        key={idx}
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/item flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all"
                      >
                        <div className={`p-2 sm:p-2.5 rounded flex-shrink-0 ${
                          isYT
                            ? 'bg-red-600 text-white'
                            : 'bg-blue-700 text-white'
                        }`}>
                          {isYT ? (
                            <FiPlayCircle className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                          ) : (
                            <FiVideo className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-slate-900 mb-1 leading-tight text-xs sm:text-sm truncate">
                            {video.titulo || `Video ${idx + 1}`}
                          </h4>
                          <p className="text-xs text-slate-500 font-light">
                            {isYT ? t('proyecto.youtube', language) : t('proyecto.videoEnLinea', language)}
                          </p>
                        </div>
                        <FiExternalLink className="w-4 h-4 text-slate-400 group-hover/item:text-blue-600 transition-colors flex-shrink-0" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* Repositorio */}
          {proyecto?.enlaces?.repo && (
            <motion.a
              href={proyecto.enlaces.repo}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 3 * 0.05 }}
              className="group relative bg-gradient-to-br from-white to-slate-50 border-l-4 border-blue-700 shadow-sm hover:shadow-lg transition-all overflow-hidden block"
            >
              <div className="p-5 sm:p-6 md:p-8">
                <div className="flex items-start justify-between mb-4 sm:mb-6">
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                    <div className="p-2.5 sm:p-3 bg-blue-700 text-white rounded-md group-hover:bg-blue-800 transition-colors flex-shrink-0">
                      {proyecto.enlaces.repo.includes('github') ? (
                        <FiGithub className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" strokeWidth={1.5} />
                      ) : (
                        <FiGlobe className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" strokeWidth={1.5} />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Código</div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 leading-tight">Repositorio</h3>
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-6 leading-relaxed font-light">
                  Código fuente, datasets y documentación técnica del proyecto.
                </p>
                <div className="flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 bg-blue-700 text-white font-medium hover:bg-blue-800 transition-colors text-xs sm:text-sm uppercase tracking-wider">
                  <FiExternalLink className="w-4 h-4" strokeWidth={2} />
                  <span className="hidden sm:inline">Acceder al Repositorio</span>
                  <span className="sm:hidden">Repositorio</span>
                </div>
              </div>
            </motion.a>
          )}

          {/* Contacto - Líder del equipo */}
          {proyecto?.equipo?.directores && proyecto.equipo.directores.length > 0 && (
            <motion.a
              href={proyecto.equipo.directores[0].email ? `mailto:${proyecto.equipo.directores[0].email}` : "#"}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 4 * 0.05 }}
              className="group relative bg-gradient-to-br from-white to-slate-50 border-l-4 border-blue-700 shadow-sm hover:shadow-lg transition-all overflow-hidden block"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-700 text-white rounded-md group-hover:bg-blue-800 transition-colors">
                      <FiUser className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Contacto</div>
                      <h3 className="font-serif text-xl font-bold text-slate-900 leading-tight">Director</h3>
                    </div>
                  </div>
                </div>
                <div className="mb-6">
                  <p className="text-base font-semibold text-slate-900 mb-2">{proyecto.equipo.directores[0].nombre}</p>
                  <p className="text-sm text-slate-600 font-light">Director del Proyecto de Investigación</p>
                </div>
                <div className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-700 text-white font-medium hover:bg-blue-800 transition-colors text-sm uppercase tracking-wider">
                  <FiMail className="w-4 h-4" strokeWidth={2} />
                  Enviar Correo
                </div>
              </div>
            </motion.a>
          )}
        </div>
      </Section>

      {/* MODALES */}

      {/* Modal Objetivo General */}
      <Modal show={showObjetivoModal} onClose={() => setShowObjetivoModal(false)} maxWidth="2xl">
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-3 sm:mb-4 gap-2">
            <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-slate-700 flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <FiTarget className="w-5 h-5 sm:w-6 sm:h-6 text-blue-700 flex-shrink-0" />
              <span className="break-words">{t('proyecto.objetivoGeneral', language)}</span>
            </h2>
            <button
              onClick={() => setShowObjetivoModal(false)}
              className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0"
            >
              <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
          <div className="border-t border-slate-200 pt-3 sm:pt-4">
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base md:text-lg break-words">
              <TypewriterText speed={15}>
                {getTranslatedText(proyecto?.objetivoGeneral, language) || t('proyecto.sinObjetivoGeneralDisponible', language)}
              </TypewriterText>
            </p>
          </div>
        </div>
      </Modal>

      {/* Modal Resultados Esperados */}
      <Modal show={showResultadosModal} onClose={() => setShowResultadosModal(false)} maxWidth="2xl">
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-3 sm:mb-4 gap-2">
            <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-slate-700 flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <FiAward className="w-5 h-5 sm:w-6 sm:h-6 text-blue-700 flex-shrink-0" />
              <span className="break-words">{t('proyecto.resultadosEsperados', language)}</span>
            </h2>
            <button
              onClick={() => setShowResultadosModal(false)}
              className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0"
            >
              <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
          <div className="border-t border-slate-200 pt-3 sm:pt-4 max-h-96 overflow-y-auto">
            <ul className="space-y-2 sm:space-y-3">
              {(proyecto?.resultadosEsperados || []).map((resultado, idx) => (
                <li key={idx} className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 bg-slate-50 rounded-md sm:rounded-lg border border-slate-200">
                  <FiCheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-700 flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <span className="text-slate-700 leading-relaxed text-sm sm:text-base break-words">
                    <TypewriterText speed={10}>
                      {getTranslatedText(resultado, language)}
                    </TypewriterText>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Modal>

      {/* Modal Equipo */}
      <Modal show={showEquipoModal} onClose={() => setShowEquipoModal(false)} maxWidth="3xl">
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-3 sm:mb-4 gap-2">
            <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-slate-700 flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <FiUsers className="w-5 h-5 sm:w-6 sm:h-6 text-blue-700 flex-shrink-0" />
              <span className="break-words">Equipo de Investigación</span>
            </h2>
            <button
              onClick={() => setShowEquipoModal(false)}
              className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0"
            >
              <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
          <div className="border-t border-slate-200 pt-3 sm:pt-4">
            <div className="space-y-4 sm:space-y-6">
              {/* Directores */}
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-700 mb-3 sm:mb-4 flex items-center gap-2">
                  <div className="h-1 w-8 sm:w-10 md:w-12 bg-blue-700 flex-shrink-0" />
                  <span className="break-words">Dirección del Proyecto</span>
                </h3>
                <div className="space-y-2 sm:space-y-3">
                  {[...(proyecto?.equipo?.directores || [])].map((miembro, idx) => (
                    <div key={idx} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-slate-50 rounded-md sm:rounded-lg border border-slate-200">
                      <img
                        src={miembro.avatar || "https://ui-avatars.com/api/?name=" + encodeURIComponent(miembro.nombre)}
                        className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover ring-2 ring-slate-200 flex-shrink-0"
                        alt={miembro.nombre}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-700 text-sm sm:text-base break-words">{miembro.nombre}</p>
                        <p className="text-xs sm:text-sm text-blue-700 font-medium break-words">{miembro.rol}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Colaboradores */}
              {proyecto?.equipo?.colaboradores && proyecto.equipo.colaboradores.length > 0 && (
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-700 mb-3 sm:mb-4 flex items-center gap-2">
                    <div className="h-1 w-8 sm:w-10 md:w-12 bg-blue-700 flex-shrink-0" />
                    <span className="break-words">{t('proyecto.colaboradores', language)}</span>
                  </h3>
                  <div className="space-y-2 sm:space-y-3">
                    {proyecto.equipo.colaboradores.map((miembro, idx) => (
                      <div key={idx} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-slate-50 rounded-md sm:rounded-lg border border-slate-200">
                        <img
                          src={miembro.avatar || "https://ui-avatars.com/api/?name=" + encodeURIComponent(miembro.nombre)}
                          className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover ring-2 ring-slate-200 flex-shrink-0"
                          alt={miembro.nombre}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-slate-700 text-sm sm:text-base break-words">{miembro.nombre}</p>
                          <p className="text-xs sm:text-sm text-slate-700 font-medium break-words">{miembro.rol}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Modal>

      {/* Modal Información del Miembro */}
      <Modal show={selectedMember !== null} onClose={() => setSelectedMember(null)} maxWidth="2xl">
        {selectedMember && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-serif font-bold text-slate-700 flex items-center gap-3">
                <FiUser className="w-6 h-6 text-blue-700" />
                Información del Miembro
              </h2>
              <button
                onClick={() => setSelectedMember(null)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>
            <div className="border-t border-slate-200 pt-4">
              <div className="flex items-start gap-6 mb-6">
                <img
                  src={selectedMember.avatar || "https://ui-avatars.com/api/?name=" + encodeURIComponent(selectedMember.nombre)}
                  className="h-24 w-24 rounded-full object-cover ring-4 ring-slate-200"
                  alt={selectedMember.nombre}
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-700 mb-1">{selectedMember.nombre}</h3>
                  <p className="text-sm text-blue-700 font-medium mb-2">{selectedMember.rol}</p>
                  {selectedMember.institucion && (
                    <p className="text-sm text-slate-600">{getTranslatedText(selectedMember.institucion, language)}</p>
                  )}
                </div>
              </div>

              {selectedMember.bio && (
                <div className="mb-4">
                  <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-2">{t('proyecto.biografia', language)}</h4>
                  <p className="text-slate-700 leading-relaxed">
                    <TypewriterText speed={15}>
                      {getTranslatedText(selectedMember.bio, language)}
                    </TypewriterText>
                  </p>
                </div>
              )}

              {selectedMember.especialidad && (
                <div className="mb-4">
                  <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-2">{t('proyecto.especialidad', language)}</h4>
                  <p className="text-slate-700">
                    <TypewriterText speed={15}>
                      {getTranslatedText(selectedMember.especialidad, language)}
                    </TypewriterText>
                  </p>
                </div>
              )}

              {selectedMember.email && (
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <a
                    href={`mailto:${selectedMember.email}`}
                    className="inline-flex items-center gap-2 text-blue-700 hover:text-blue-800 font-medium"
                  >
                    <FiMail className="w-5 h-5" />
                    {selectedMember.email}
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Resumen Ejecutivo */}
      <Modal show={showResumenModal} onClose={() => setShowResumenModal(false)} maxWidth="3xl">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-serif font-bold text-slate-700 flex items-center gap-3">
              <FiFileText className="w-6 h-6 text-blue-700" />
              Resumen Ejecutivo
            </h2>
            <div className="flex items-center gap-3">
              {proyecto.enlaces.pdfResumen && (
                <a
                  href={proyecto.enlaces.pdfResumen}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 text-white font-medium hover:bg-blue-800 transition-colors rounded-lg text-sm"
                >
                  <FiDownload className="w-4 h-4" />
                  Descargar PDF
                </a>
              )}
              <button
                onClick={() => setShowResumenModal(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <p className="text-slate-700 leading-relaxed text-lg">{proyecto?.resumen || "Sin resumen disponible"}</p>
          </div>
        </div>
      </Modal>

    </PublicLayout>
  );
}

