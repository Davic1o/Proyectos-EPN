import React from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { FiMail, FiLogOut, FiCheckCircle } from "react-icons/fi";
import PublicLayout from "@/Layouts/PublicLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/utils/translations";

export default function VerifyEmail({ status }) {
  const { language } = useLanguage();
  const { post, processing } = useForm({});

  const submit = (e) => {
    e.preventDefault();
    post(route("verification.send"));
  };

  return (
    <PublicLayout title="Verificar Email">
      {/* Hero sólido (solo primary) */}
      <section className="bg-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h1 className="text-3xl md:text-4xl font-bold">{t("auth.verifyEmail.titulo", language)}</h1>
          <p className="text-primary-100 mt-2">
            {t("auth.verifyEmail.descripcion", language)}
          </p>
        </div>
        {/* Separador fino solo secondary */}
        <div className="h-1 w-full bg-secondary-600" />
      </section>

      {/* Card de verificación (fondo blanco, bordes en secondary) */}
      <section className="max-w-xl mx-auto px-6">
        <div className="relative -mt-10">
          <div className="mx-auto max-w-xl rounded-2xl bg-white shadow-xl border border-secondary-200 p-6 md:p-8
                          dark:bg-[#0f1115] dark:border-primary-700/40">
            {/* Mensaje informativo */}
            <div className="mb-4 text-sm text-gray-600 dark:text-gray-300">
              {t("auth.verifyEmail.mensaje", language)}
            </div>

            {/* Estado de éxito */}
            {status === "verification-link-sent" && (
              <div className="mb-4 rounded-md bg-green-50 px-4 py-3 text-sm font-medium text-green-800 dark:bg-green-900/20 dark:text-green-300 flex items-center gap-2">
                <FiCheckCircle className="w-5 h-5" />
                {t("auth.verifyEmail.linkEnviado", language)}
              </div>
            )}

            <form onSubmit={submit} className="space-y-5">
              {/* Botón principal — solo primary */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={processing}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5
                             font-semibold text-white bg-primary-700 hover:bg-primary-800
                             focus:outline-none focus:ring-2 focus:ring-primary-600
                             disabled:opacity-60 disabled:cursor-not-allowed
                             dark:bg-primary-800 dark:hover:bg-primary-700"
                >
                  <FiMail />
                  {processing ? t("auth.verifyEmail.enviando", language) : t("auth.verifyEmail.reenviarCorreo", language)}
                </button>
              </div>

              {/* Logout link — solo secondary en link */}
              <div className="pt-2">
                <Link
                  href={route("logout")}
                  method="post"
                  as="button"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5
                             text-sm font-medium text-secondary-700 hover:text-secondary-800
                             border border-secondary-300 hover:border-secondary-400
                             focus:outline-none focus:ring-2 focus:ring-secondary-500
                             dark:text-primary-200 dark:border-primary-700 dark:hover:border-primary-600"
                >
                  <FiLogOut />
                  {t("auth.verifyEmail.cerrarSesion", language)}
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
