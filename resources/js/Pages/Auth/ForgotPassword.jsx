import React, { useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { FiMail, FiArrowLeft, FiSend } from "react-icons/fi";
import PublicLayout from "@/Layouts/PublicLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/utils/translations";

export default function ForgotPassword({ status }) {
  const { language } = useLanguage();
  const { data, setData, post, processing, errors } = useForm({
    email: "",
  });

  const submit = (e) => {
    e.preventDefault();
    post(route("password.email"));
  };

  return (
    <PublicLayout title="Recuperar Contraseña">
      {/* Hero sólido (solo primary) */}
      <section className="bg-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h1 className="text-3xl md:text-4xl font-bold">{t("auth.forgotPassword.titulo", language)}</h1>
          <p className="text-primary-100 mt-2">
            {t("auth.forgotPassword.descripcion", language)}
          </p>
        </div>
        {/* Separador fino solo secondary */}
        <div className="h-1 w-full bg-secondary-600" />
      </section>

      {/* Card de recuperación (fondo blanco, bordes en secondary) */}
      <section className="max-w-xl mx-auto px-6">
        <div className="relative -mt-10">
          <div className="mx-auto max-w-xl rounded-2xl bg-white shadow-xl border border-secondary-200 p-6 md:p-8
                          dark:bg-[#0f1115] dark:border-primary-700/40">
            {/* Estado (opcional) — solo secondary */}
            {status && (
              <div className="mb-4 rounded-md bg-secondary-50 px-4 py-2 text-sm font-medium text-secondary-800 dark:bg-secondary-700/20 dark:text-secondary-300">
                {status}
              </div>
            )}

            <form onSubmit={submit} className="space-y-5" noValidate>
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  {t("auth.login.correoElectronico", language)}
                </label>
                <div className="mt-1 relative">
                  <FiMail className="absolute left-3 top-2.5 text-gray-400 pointer-events-none" />
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={data.email}
                    onChange={(e) => setData("email", e.target.value)}
                    autoComplete="username"
                    placeholder={t("auth.login.correoPlaceholder", language)}
                    className="block w-full rounded-lg border border-gray-300 pl-10 pr-3 py-2
                               focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600
                               dark:bg-[#0b0e13] dark:border-gray-700 dark:text-gray-100 dark:placeholder-gray-400"
                    required
                    autoFocus
                  />
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.email}</p>
                )}
              </div>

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
                  <FiSend />
                  {processing ? t("auth.forgotPassword.enviando", language) : t("auth.forgotPassword.enviarEnlace", language)}
                </button>
              </div>

              {/* Volver a login — solo secondary en link */}
              <p className="text-center text-sm text-gray-600 mt-1 dark:text-gray-300">
                <Link
                  href={route("login")}
                  className="inline-flex items-center gap-2 font-semibold text-secondary-700 hover:text-secondary-800
                             dark:text-primary-200 dark:hover:text-white"
                >
                  <FiArrowLeft className="w-4 h-4" />
                  {t("auth.forgotPassword.volverLogin", language)}
                </Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
