import React, { useMemo, useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiFilter, FiSearch, FiX, FiUsers, FiArrowRight, FiTag, FiLayers, FiCalendar,
  FiGrid, FiList, FiMapPin, FiAward, FiTrendingUp, FiChevronDown, FiPlus
} from "react-icons/fi";
import PublicLayout from "@/Layouts/PublicLayout";
import ProyectoCard from "./Proyectos/Components/ProyectoCard";
import ProyectoListItem from "./Proyectos/Components/ProyectoListItem";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/utils/translations";
import TypewriterText from "@/Components/TypewriterText";

/* ========= Utilidades ========= */
const uniq = (arr) => [...new Set(arr.filter(Boolean))];
const norm = (s) => (s || "").toString().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

export default function ProyectosLista({ proyectos: proyectosFromServer = [], filtros: filtrosIniciales = {} }) {
  const { language } = useLanguage();

  // Usar solo los datos que vienen del servidor
  const proyectos = proyectosFromServer || [];

  const todosValue = t("proyectos.todos", language);
  const [q, setQ] = useState(filtrosIniciales.q || "");
  const [anoSel, setAnoSel] = useState(filtrosIniciales.ano || todosValue);
  const [directorSel, setDirectorSel] = useState(filtrosIniciales.director || todosValue);
  const [areaSel, setAreaSel] = useState(filtrosIniciales.area || todosValue);
  const [estadoSel, setEstadoSel] = useState(todosValue);
  const [viewMode, setViewMode] = useState("grid");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(true);
  const pageSize = 9;

  /* ======= Opciones dinámicas ======= */
  // Extraer años del periodo (ej: "2025–2027" -> ["2025", "2027"])
  const anosOptions = useMemo(() => {
    const anos = proyectos.flatMap((p) => {
      if (!p.periodo) return [];
      // Extraer años del periodo (formato: "2025–2027" o "2025-2027")
      const match = p.periodo.match(/(\d{4})/g);
      return match || [];
    });
    return [todosValue, ...uniq(anos).sort((a, b) => b.localeCompare(a))]; // Ordenar descendente
  }, [proyectos, todosValue]);

  const directoresOptions = useMemo(() => {
    const noms = proyectos.flatMap((p) => (p.directores || []).map((d) => d.nombre));
    return [todosValue, ...uniq(noms)];
  }, [proyectos, todosValue]);

  const areasOptions = useMemo(() => {
    const areas = proyectos.map((p) => {
      const lineaText = typeof p.linea === 'object' ? (p.linea[language] || p.linea.es || '') : p.linea;
      return lineaText;
    }).filter(Boolean);
    return [todosValue, ...uniq(areas)];
  }, [proyectos, todosValue, language]);
  const estadoOptions = useMemo(() => [
    todosValue,
    t("proyectos.enEjecucion", language),
    t("proyectos.propuesta", language),
    t("proyectos.finalizado", language),
  ], [language, todosValue]);

  /* ======= Filtrado ======= */
  const filtrados = useMemo(() => {
    const nq = norm(q);
    return proyectos.filter((p) => {
      // Obtener textos traducidos para búsqueda
      const tituloText = typeof p.titulo === 'object' ? (p.titulo[language] || p.titulo.es || '') : p.titulo;
      const resumenText = typeof p.resumen === 'object' ? (p.resumen[language] || p.resumen.es || '') : p.resumen;
      const lineaText = typeof p.linea === 'object' ? (p.linea[language] || p.linea.es || '') : p.linea;

      const hitQ =
        !nq ||
        norm(tituloText).includes(nq) ||
        norm(resumenText).includes(nq) ||
        norm(lineaText || "").includes(nq) ||
        (p.directores || []).some((d) => norm(d.nombre).includes(nq)) ||
        (p.colaboradores || []).some((c) => norm(c.nombre).includes(nq));

      // Filtrar por año: verificar si el periodo contiene el año seleccionado
      const hitAno = anoSel === todosValue || (p.periodo && p.periodo.includes(anoSel));
      const hitDir = directorSel === todosValue || (p.directores || []).some((d) => d.nombre === directorSel);
      const hitArea = areaSel === todosValue || lineaText === areaSel;
      const hitEstado = estadoSel === todosValue || p.estado === estadoSel;

      return hitQ && hitAno && hitDir && hitArea && hitEstado;
    });
  }, [proyectos, q, anoSel, directorSel, areaSel, estadoSel, language, todosValue]);

  /* ======= Paginación ======= */
  const total = filtrados.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const pageSafe = Math.min(page, totalPages);
  const slice = filtrados.slice((pageSafe - 1) * pageSize, pageSafe * pageSize);

  React.useEffect(() => setPage(1), [q, anoSel, directorSel, areaSel, estadoSel]);

  const activeFiltersCount = [q, anoSel !== todosValue, directorSel !== todosValue, areaSel !== todosValue, estadoSel !== todosValue].filter(Boolean).length;

  return (
    <PublicLayout title="Proyectos · Listado">
      {/* Hero académico */}
      <section className="relative bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
        <div className="absolute top-0 left-0 w-1 h-24 bg-primary-900" />
        <div className="absolute top-0 right-0 w-1 h-24 bg-primary-900" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 shadow-sm mb-6">
              <div className="w-1.5 h-1.5 bg-primary-900 rounded-full" />
              <span className="text-sm font-medium text-slate-700 tracking-wide">
                {proyectos.length} <TypewriterText speed={20}>{t("proyectos.proyectosRegistrados", language)}</TypewriterText>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4 text-slate-900">
              <TypewriterText speed={20}>
                {t("proyectos.titulo", language)}
              </TypewriterText>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-24 h-1 bg-primary-900 mb-6"
            />

            <p className="text-lg text-slate-600 leading-relaxed font-light">
              <TypewriterText speed={15}>
                {t("proyectos.descripcion", language)}
              </TypewriterText>
            </p>
          </div>
        </div>
      </section>

      {/* Barra de herramientas académica */}
      <section className="sticky top-0 z-40 bg-white border-b-2 border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4 gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="inline-flex items-center gap-2 px-4 py-2.5 border-2 border-slate-300 hover:border-primary-900 hover:bg-slate-50 transition-all font-medium text-slate-700"
              >
                <FiFilter className="w-4 h-4" />
                <span className="hidden sm:inline">{t("proyectos.filtrosBusqueda", language)}</span>
                {activeFiltersCount > 0 && (
                  <span className="px-2 py-0.5 bg-primary-900 text-white text-xs font-bold">
                    {activeFiltersCount}
                  </span>
                )}
                <FiChevronDown className={`w-4 h-4 transition-transform ${filtersOpen ? "rotate-180" : ""}`} />
              </button>

              <div className="text-sm text-slate-600">
                <span className="font-bold text-slate-900">{total}</span> {total === 1 ? t("proyectos.proyectoEncontrado", language) : t("proyectos.proyectosEncontrados", language)}
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* Panel de Filtros académico */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.section
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-50 border-b-2 border-slate-200 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid lg:grid-cols-5 sm:grid-cols-2 gap-6">
                {/* Búsqueda */}
                <div className="lg:col-span-2">
                  <label className="block">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 block">
                      {t("proyectos.busquedaGeneral", language)}
                    </span>
                    <div className="relative">
                      <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input
                        type="text"
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder={t("proyectos.busquedaPlaceholder", language)}
                        className="w-full pl-12 pr-4 py-3 border-2 border-slate-300 focus:border-primary-900 focus:ring-0 bg-white font-light"
                      />
                      {q && (
                        <button
                          onClick={() => setQ("")}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                        >
                          <FiX className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </label>
                </div>

                {/* Estado */}
                <label className="block">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 block">
                    {t("proyectos.estadoProyecto", language)}
                  </span>
                  <select
                    value={estadoSel}
                    onChange={(e) => setEstadoSel(e.target.value)}
                    className="w-full py-3 border-2 border-slate-300 focus:border-primary-900 focus:ring-0 bg-white font-light"
                  >
                    {estadoOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </label>

                {/* Área de Investigación */}
                <label className="block">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 block">
                    {t("proyectos.areaInvestigacion", language)}
                  </span>
                  <select
                    value={areaSel}
                    onChange={(e) => setAreaSel(e.target.value)}
                    className="w-full py-3 border-2 border-slate-300 focus:border-primary-900 focus:ring-0 bg-white font-light"
                  >
                    {areasOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </label>

                {/* Año */}
                <label className="block">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 block">
                    {t("proyectos.ano", language)}
                  </span>
                  <select
                    value={anoSel}
                    onChange={(e) => setAnoSel(e.target.value)}
                    className="w-full py-3 border-2 border-slate-300 focus:border-primary-900 focus:ring-0 bg-white font-light"
                  >
                    {anosOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </label>

                {/* Director */}
                <label className="block lg:col-span-2">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 block">
                    {t("proyectos.directorCoDirector", language)}
                  </span>
                  <select
                    value={directorSel}
                    onChange={(e) => setDirectorSel(e.target.value)}
                    className="w-full py-3 border-2 border-slate-300 focus:border-primary-900 focus:ring-0 bg-white font-light"
                  >
                    {directoresOptions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Filtros activos */}
              {activeFiltersCount > 0 && (
                <div className="mt-6 pt-6 border-t-2 border-slate-300">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">{t("proyectos.filtrosActivos", language)}</span>
                    {q && (
                      <button
                        onClick={() => setQ("")}
                        className="inline-flex items-center gap-2 text-sm bg-white text-slate-700 px-4 py-2 border-2 border-slate-300 hover:border-primary-900 transition-all"
                      >
                        <FiSearch className="w-3.5 h-3.5" /> "{q}"
                        <FiX className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {estadoSel !== todosValue && (
                      <button
                        onClick={() => setEstadoSel(todosValue)}
                        className="inline-flex items-center gap-2 text-sm bg-white text-slate-700 px-4 py-2 border-2 border-slate-300 hover:border-primary-900 transition-all"
                      >
                        {t("proyectos.estado", language)} {estadoSel}
                        <FiX className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {areaSel !== todosValue && (
                      <button
                        onClick={() => setAreaSel(todosValue)}
                        className="inline-flex items-center gap-2 text-sm bg-white text-slate-700 px-4 py-2 border-2 border-slate-300 hover:border-primary-900 transition-all"
                      >
                        {t("proyectos.area", language)} {areaSel}
                        <FiX className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {anoSel !== todosValue && (
                      <button
                        onClick={() => setAnoSel(todosValue)}
                        className="inline-flex items-center gap-2 text-sm bg-white text-slate-700 px-4 py-2 border-2 border-slate-300 hover:border-primary-900 transition-all"
                      >
                        {t("proyectos.anoLabel", language)} {anoSel}
                        <FiX className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {directorSel !== todosValue && (
                      <button
                        onClick={() => setDirectorSel(todosValue)}
                        className="inline-flex items-center gap-2 text-sm bg-white text-slate-700 px-4 py-2 border-2 border-slate-300 hover:border-primary-900 transition-all"
                      >
                        {t("proyectos.director", language)} {directorSel}
                        <FiX className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setQ("");
                        setAnoSel(todosValue);
                        setDirectorSel(todosValue);
                        setAreaSel(todosValue);
                        setEstadoSel(todosValue);
                      }}
                      className="ml-auto inline-flex items-center gap-2 text-sm text-slate-700 hover:text-blue-900 font-bold uppercase tracking-wider"
                    >
                      <FiX className="w-4 h-4" /> {t("proyectos.limpiarTodos", language)}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Lista de proyectos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <AnimatePresence mode="wait">
          {slice.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="border-2 border-slate-300 bg-slate-50 p-16 text-center"
            >
              <div className="max-w-md mx-auto">
                <div className="w-20 h-20 mx-auto mb-6 bg-slate-200 flex items-center justify-center">
                  <FiSearch className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">{t("proyectos.noEncontrados", language)}</h3>
                <p className="text-slate-600 mb-8 font-light">
                  {t("proyectos.noEncontradosDescripcion", language)}
                </p>
                <button
                  onClick={() => {
                    setQ("");
                    setAnoSel(todosValue);
                    setDirectorSel(todosValue);
                    setAreaSel(todosValue);
                    setEstadoSel(todosValue);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-900 text-white font-medium hover:bg-blue-800 transition-colors"
                >
                  <FiX className="w-4 h-4" /> {t("proyectos.restablecerFiltros", language)}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`${viewMode}-${pageSafe}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {viewMode === "grid" ? (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {slice.map((p, idx) => (
                    <ProyectoCard key={p.id} p={p} index={idx} />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {slice.map((p, idx) => (
                    <ProyectoListItem key={p.id} p={p} index={idx} />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Paginación académica */}
        {totalPages > 1 && slice.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-16 pt-8 border-t-2 border-slate-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-sm text-slate-600 font-light">
                {t("proyectos.mostrando", language)} <span className="font-bold text-slate-900">{(pageSafe - 1) * pageSize + 1}</span> {t("proyectos.a", language)}{" "}
                <span className="font-bold text-slate-900">{Math.min(pageSafe * pageSize, total)}</span> {t("proyectos.de", language)}{" "}
                <span className="font-bold text-slate-900">{total}</span> {t("proyectos.proyectos", language)}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((x) => Math.max(1, x - 1))}
                  disabled={pageSafe === 1}
                  className="px-5 py-2.5 border-2 border-slate-300 text-slate-700 font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary-900 hover:bg-slate-50 transition-all"
                >
                  {t("proyectos.anterior", language)}
                </button>

                <div className="hidden sm:flex items-center gap-2">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (pageSafe <= 3) {
                      pageNum = i + 1;
                    } else if (pageSafe >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = pageSafe - 2 + i;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`w-12 h-12 font-medium transition-all ${
                          pageSafe === pageNum ? "bg-primary-900 text-white" : "text-slate-700 border-2 border-slate-300 hover:border-primary-900 hover:bg-slate-50"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <div className="sm:hidden text-sm font-medium text-slate-700">
                  {t("proyectos.pagina", language)} {pageSafe} {t("proyectos.de", language)} {totalPages}
                </div>

                <button
                  onClick={() => setPage((x) => Math.min(totalPages, x + 1))}
                  disabled={pageSafe === totalPages}
                  className="px-5 py-2.5 border-2 border-slate-300 text-slate-700 font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary-900 hover:bg-slate-50 transition-all"
                >
                  {t("proyectos.siguiente", language)}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </section>

      {/* CTA final académico */}
      <section className="bg-gradient-to-b from-white to-slate-50 border-t-2 border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mb-4">
                {t("proyectos.tieneProyecto", language)}
              </h2>
              <div className="w-24 h-1 bg-primary-900 mx-auto mb-6" />
              <p className="text-lg text-slate-600 font-light">
                {t("proyectos.tieneProyectoDescripcion", language)}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary-900 text-white font-medium hover:bg-blue-800 transition-all shadow-sm"
              >
                {t("home.accesoInstitucional", language)}
                <FiArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-slate-300 text-slate-700 font-medium hover:border-primary-900 hover:bg-slate-50 transition-all"
              >
                {t("proyectos.masInformacion", language)}
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
