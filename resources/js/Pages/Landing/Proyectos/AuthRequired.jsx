import React from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import PublicLayout from '@/Layouts/PublicLayout';
import { FiLock, FiLogIn, FiUserPlus, FiArrowRight } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/utils/translations';
import TypewriterText from '@/Components/TypewriterText';

export default function AuthRequired() {
    const { language } = useLanguage();

    return (
        <PublicLayout title={t('proyecto.accesoRequerido.titulo', language)}>
            <div className="min-h-[60vh] flex items-center justify-center py-16 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-2xl w-full text-center"
                >
                    <div className="bg-white rounded-lg shadow-lg border border-neutral-200 p-8 sm:p-12">
                        {/* Icono */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="inline-flex p-4 bg-primary-100 rounded-full mb-6"
                        >
                            <FiLock className="w-12 h-12 text-primary-600" />
                        </motion.div>

                        {/* Título */}
                        <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
                            <TypewriterText speed={20}>
                                {t('proyecto.accesoRequerido.titulo', language)}
                            </TypewriterText>
                        </h1>

                        {/* Mensaje */}
                        <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                            <TypewriterText speed={15}>
                                {t('proyecto.accesoRequerido.mensaje', language) + ' '}
                            </TypewriterText>
                            <span className="font-semibold text-neutral-900">
                                <TypewriterText speed={15}>
                                    {t('proyecto.accesoRequerido.registrarseOIniciarSesion', language)}
                                </TypewriterText>
                            </span>.
                        </p>

                        {/* Botones de acción */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/login"
                                className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700 transition-colors shadow-sm"
                            >
                                <FiLogIn className="w-5 h-5" />
                                <span>
                                    <TypewriterText speed={20}>
                                        {t('proyecto.accesoRequerido.iniciarSesion', language)}
                                    </TypewriterText>
                                </span>
                                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                href="/register"
                                className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-neutral-700 font-semibold rounded-md border-2 border-neutral-300 hover:border-primary-600 hover:text-primary-600 transition-colors shadow-sm"
                            >
                                <FiUserPlus className="w-5 h-5" />
                                <span>
                                    <TypewriterText speed={20}>
                                        {t('proyecto.accesoRequerido.registrarse', language)}
                                    </TypewriterText>
                                </span>
                                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        {/* Información adicional */}
                        <div className="mt-8 pt-6 border-t border-neutral-200">
                            <p className="text-sm text-neutral-500">
                                <TypewriterText speed={15}>
                                    {t('proyecto.accesoRequerido.yaTienesCuenta', language) + ' '}
                                </TypewriterText>
                                <Link href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                                    <TypewriterText speed={15}>
                                        {t('proyecto.accesoRequerido.iniciaSesionAqui', language)}
                                    </TypewriterText>
                                </Link>
                            </p>
                            <p className="text-sm text-neutral-500 mt-2">
                                <TypewriterText speed={15}>
                                    {t('proyecto.accesoRequerido.eresNuevo', language) + ' '}
                                </TypewriterText>
                                <Link href="/register" className="text-primary-600 hover:text-primary-700 font-medium">
                                    <TypewriterText speed={15}>
                                        {t('proyecto.accesoRequerido.registrateGratis', language)}
                                    </TypewriterText>
                                </Link>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </PublicLayout>
    );
}

