import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { FiFolder, FiArrowRight, FiEye } from 'react-icons/fi';

export default function Dashboard({ auth }) {
    // Si es usuario normal, usar PublicLayout
    const isNormalUser = auth?.user?.role === 'Usuario' || !auth?.user?.role;
    
    if (isNormalUser) {
        return (
            <PublicLayout title="Bienvenido" auth={auth}>
                <Head title="Bienvenido" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-neutral-200"
                    >
                        <div className="p-8 text-center">
                            <div className="mb-6">
                                <div className="inline-flex p-4 bg-primary-100 rounded-full mb-4">
                                    <FiFolder className="w-12 h-12 text-primary-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                                    Explora los Proyectos de Investigación
                                </h3>
                                <p className="text-neutral-600 max-w-2xl mx-auto">
                                    Accede a todos los proyectos de investigación disponibles. Puedes ver detalles, 
                                    equipos de trabajo, objetivos y resultados de cada proyecto.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/proyectos"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700 transition-colors"
                                >
                                    <FiEye className="w-5 h-5" />
                                    Ver Todos los Proyectos
                                    <FiArrowRight className="w-5 h-5" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </PublicLayout>
        );
    }
    
    // Para otros roles, mantener el comportamiento anterior si es necesario
    return null;
}
