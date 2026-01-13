import React, { useMemo, useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import PublicLayout from "@/Layouts/PublicLayout";
import HeroVideoBackground from "@/Components/HeroVideoBackground";
import { BookOpen, Users, Target, TrendingUp, Award, Microscope, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/utils/translations";
import TypewriterText from "@/Components/TypewriterText";

// Importa el MP4 para que Vite lo gestione en producción (hash + cache busting)
import heroVideo from "@/assets/video/video_investigacion.mp4";

export default function PresentacionProyectos({ stats = { proyectos_activos: 0, investigadores: 0, lineas_investigacion: 0 } }) {
  const { language } = useLanguage();

  const features = useMemo(
    () => [
      {
        icon: BookOpen,
        title: t("home.presentacionProyectos", language),
        description: t("home.presentacionDescripcion", language),
      },
      {
        icon: Target,
        title: t("home.lineasEjes", language),
        description: t("home.lineasEjesDescripcion", language),
      },
      {
        icon: TrendingUp,
        title: t("home.transparenciaImpacto", language),
        description: t("home.transparenciaDescripcion", language),
      },
    ],
    [language]
  );

  const statsData = useMemo(
    () => [
      { number: stats.proyectos_activos || 0, label: t("home.proyectosActivos", language), icon: Microscope },
      { number: stats.investigadores || 0, label: t("home.investigadores", language), icon: Users },
      { number: stats.lineas_investigacion || 0, label: t("home.lineasInvestigacion", language), icon: Target },
    ],
    [language, stats]
  );

  return (
    <PublicLayout title="Proyectos · Presentación">
      {/* HERO con componente reutilizable */}
      <HeroVideoBackground src={heroVideo} minHeight="min-h-[75vh]" overlayClass="bg-slate-900/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/10 backdrop-blur border border-white/20 shadow-sm mb-8">
              <div className="w-1.5 h-1.5 bg-primary-300 rounded-full" />
              <span className="text-sm font-medium text-white tracking-wide">
                <TypewriterText speed={20}>
                  {t("home.badge", language)}
                </TypewriterText>
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-6 text-white leading-tight">
              <TypewriterText speed={20}>
                {t("home.title", language)}
              </TypewriterText>
            </h1>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="w-24 h-1 bg-primary-300 mb-6" />

            <p className="text-lg text-white/90 mb-8 leading-relaxed font-light max-w-2xl">
              <TypewriterText speed={15}>
                {t("home.description", language)}
              </TypewriterText>
            </p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="flex flex-col sm:flex-row gap-4">
              <Link href="/proyectos" className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary-900 text-white font-medium hover:bg-primary-800 transition-all duration-200 shadow-sm">
                <TypewriterText speed={20}>
                  {t("home.catalogoProyectos", language)}
                </TypewriterText>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/login" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 text-white font-medium border border-white/20 hover:bg-white/15 transition-all duration-200 backdrop-blur">
                <TypewriterText speed={20}>
                  {t("home.accesoInstitucional", language)}
                </TypewriterText>
              </Link>
            </motion.div>
          </div>
        </div>
      </HeroVideoBackground>

      {/* ESTADÍSTICAS */}
      <section className="bg-white py-4 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {statsData.map((stat, index) => (
              <motion.div key={`stat-${index}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="text-center py-6">
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary-900" strokeWidth={1.5} />
                <div className="text-4xl font-serif font-bold text-slate-900 mb-2">{stat.number}</div>
                <div className="text-sm text-slate-600 font-medium uppercase tracking-wider">
                  <TypewriterText speed={15}>
                    {stat.label}
                  </TypewriterText>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CARACTERÍSTICAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 mb-4">
            <TypewriterText speed={20}>
              {t("home.contenidoPortal", language)}
            </TypewriterText>
          </h2>
          <div className="w-24 h-1 bg-primary-900 mx-auto mb-6" />
          <p className="text-lg text-slate-600 max-w-3xl mx-auto font-light">
            <TypewriterText speed={15}>
              {t("home.contenidoDescripcion", language)}
            </TypewriterText>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white p-8 border border-slate-200 hover:border-primary-900 hover:shadow-lg transition-all duration-300"
            >
              <div className="inline-flex p-3 bg-slate-100 mb-6 group-hover:bg-primary-900 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-bold text-slate-900 mb-4">
                <TypewriterText speed={20}>
                  {feature.title}
                </TypewriterText>
              </h3>
              <p className="text-slate-600 leading-relaxed font-light mb-4">
                <TypewriterText speed={15}>
                  {feature.description}
                </TypewriterText>
              </p>
              <div className="inline-flex items-center text-primary-900 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                {t("home.masInformacion", language)} <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden bg-gradient-to-r from-slate-50 to-white border-2 border-slate-200 shadow-sm"
        >
          <div className="relative z-10 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 mb-3">{t("home.exploreCatalogo", language)}</h3>
              <p className="text-slate-600 text-base sm:text-lg max-w-2xl font-light">{t("home.exploreDescripcion", language)}</p>
            </div>

            <Link href="/proyectos" className="group inline-flex items-center gap-3 px-8 py-4 bg-primary-900 text-white font-medium hover:bg-primary-800 transition-colors whitespace-nowrap shadow-sm">
              {t("home.verProyectos", language)}
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Líneas decorativas */}
          <div className="absolute top-0 left-0 w-2 h-full bg-primary-900" />
          <div className="absolute bottom-0 right-0 w-32 h-1 bg-primary-900" />
        </motion.div>
      </section>
    </PublicLayout>
  );
}
