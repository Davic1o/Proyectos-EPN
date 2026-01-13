import React, { useEffect, useState } from "react";
import { Head, useForm } from "@inertiajs/react";
import { FiLock, FiEye, FiEyeOff, FiShield } from "react-icons/fi";
import PublicLayout from "@/Layouts/PublicLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/utils/translations";

export default function ConfirmPassword() {
  const { language } = useLanguage();
  const { data, setData, post, processing, errors, reset } = useForm({
    password: "",
  });

  const [showPwd, setShowPwd] = useState(false);

  useEffect(() => {
    return () => {
      reset("password");
    };
  }, []);

  const submit = (e) => {
    e.preventDefault();
    post(route("password.confirm"));
  };

  return (
    <PublicLayout title="Confirmar Contraseña">
      {/* Hero sólido (solo primary) */}
      <section className="bg-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h1 className="text-3xl md:text-4xl font-bold">{t("auth.confirmPassword.titulo", language)}</h1>
          <p className="text-primary-100 mt-2">
            {t("auth.confirmPassword.descripcion", language)}
          </p>
        </div>
        {/* Separador fino solo secondary */}
        <div className="h-1 w-full bg-secondary-600" />
      </section>

      {/* Card de confirmación (fondo blanco, bordes en secondary) */}
      <section className="max-w-xl mx-auto px-6">
        <div className="relative -mt-10">
          <div className="mx-auto max-w-xl rounded-2xl bg-white shadow-xl border border-secondary-200 p-6 md:p-8
                          dark:bg-[#0f1115] dark:border-primary-700/40">
            <form onSubmit={submit} className="space-y-5" noValidate>
              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  {t("auth.login.contraseña", language)}
                </label>
                <div className="mt-1 relative">
                  <FiLock className="absolute left-3 top-2.5 text-gray-400 pointer-events-none" />
                  <input
                    id="password"
                    type={showPwd ? "text" : "password"}
                    name="password"
                    value={data.password}
                    onChange={(e) => setData("password", e.target.value)}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="block w-full rounded-lg border border-gray-300 pl-10 pr-10 py-2
                               focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600
                               dark:bg-[#0b0e13] dark:border-gray-700 dark:text-gray-100 dark:placeholder-gray-400"
                    required
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    aria-label={showPwd ? t("auth.login.ocultarContraseña", language) : t("auth.login.mostrarContraseña", language)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPwd ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.password}</p>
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
                  <FiShield />
                  {processing ? t("auth.confirmPassword.confirmando", language) : t("auth.confirmPassword.confirmar", language)}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
