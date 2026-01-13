import React, { useEffect, useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { FiUser, FiMail, FiLock, FiUserPlus, FiEye, FiEyeOff } from "react-icons/fi";
import PublicLayout from "@/Layouts/PublicLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/utils/translations";
import TypewriterText from "@/Components/TypewriterText";

export default function Register() {
  const { language } = useLanguage();
  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [showPwd, setShowPwd] = useState(false);
  const [showPwdConf, setShowPwdConf] = useState(false);

  useEffect(() => {
    return () => {
      reset("password", "password_confirmation");
    };
  }, []);

  const submit = (e) => {
    e.preventDefault();
    post(route("register"));
  };

  return (
    <PublicLayout title={t("auth.register.titulo", language)}>
      {/* Hero sólido (solo primary) */}
      <section className="bg-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h1 className="text-3xl md:text-4xl font-bold">
            <TypewriterText speed={20}>
              {t("auth.register.titulo", language)}
            </TypewriterText>
          </h1>
          <p className="text-primary-100 mt-2">
            <TypewriterText speed={15}>
              {t("auth.register.descripcion", language)}
            </TypewriterText>
          </p>
        </div>
        {/* Separador fino solo secondary */}
        <div className="h-1 w-full bg-secondary-600" />
      </section>

      {/* Card de registro (fondo blanco, bordes en secondary) */}
      <section className="max-w-xl mx-auto px-6">
        <div className="relative -mt-10">
          <div className="mx-auto max-w-xl rounded-2xl bg-white shadow-xl border border-secondary-200 p-6 md:p-8
                          dark:bg-[#0f1115] dark:border-primary-700/40">
            <form onSubmit={submit} className="space-y-5" noValidate>
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  <TypewriterText speed={20}>
                    {t("auth.register.nombre", language)}
                  </TypewriterText>
                </label>
                <div className="mt-1 relative">
                  <FiUser className="absolute left-3 top-2.5 text-gray-400 pointer-events-none" />
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={data.name}
                    onChange={(e) => setData("name", e.target.value)}
                    autoComplete="name"
                    placeholder={t("auth.register.nombrePlaceholder", language)}
                    className="block w-full rounded-lg border border-gray-300 pl-10 pr-3 py-2
                               focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600
                               dark:bg-[#0b0e13] dark:border-gray-700 dark:text-gray-100 dark:placeholder-gray-400"
                    required
                    autoFocus
                  />
                </div>
                {errors.name && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  <TypewriterText speed={20}>
                    {t("auth.login.correoElectronico", language)}
                  </TypewriterText>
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
                  />
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  <TypewriterText speed={20}>
                    {t("auth.login.contraseña", language)}
                  </TypewriterText>
                </label>
                <div className="mt-1 relative">
                  <FiLock className="absolute left-3 top-2.5 text-gray-400 pointer-events-none" />
                  <input
                    id="password"
                    type={showPwd ? "text" : "password"}
                    name="password"
                    value={data.password}
                    onChange={(e) => setData("password", e.target.value)}
                    autoComplete="new-password"
                    placeholder="••••••••"
                    className="block w-full rounded-lg border border-gray-300 pl-10 pr-10 py-2
                               focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600
                               dark:bg-[#0b0e13] dark:border-gray-700 dark:text-gray-100 dark:placeholder-gray-400"
                    required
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

              {/* Password Confirmation */}
              <div>
                <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  <TypewriterText speed={20}>
                    {t("auth.register.confirmarContraseña", language)}
                  </TypewriterText>
                </label>
                <div className="mt-1 relative">
                  <FiLock className="absolute left-3 top-2.5 text-gray-400 pointer-events-none" />
                  <input
                    id="password_confirmation"
                    type={showPwdConf ? "text" : "password"}
                    name="password_confirmation"
                    value={data.password_confirmation}
                    onChange={(e) => setData("password_confirmation", e.target.value)}
                    autoComplete="new-password"
                    placeholder="••••••••"
                    className="block w-full rounded-lg border border-gray-300 pl-10 pr-10 py-2
                               focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600
                               dark:bg-[#0b0e13] dark:border-gray-700 dark:text-gray-100 dark:placeholder-gray-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwdConf((v) => !v)}
                    aria-label={showPwdConf ? t("auth.login.ocultarContraseña", language) : t("auth.login.mostrarContraseña", language)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPwdConf ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password_confirmation && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.password_confirmation}</p>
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
                  <FiUserPlus />
                  <TypewriterText speed={20}>
                    {processing ? t("auth.register.registrando", language) : t("auth.register.registrarse", language)}
                  </TypewriterText>
                </button>
              </div>

              {/* Login link — solo secondary en link */}
              <p className="text-center text-sm text-gray-600 mt-1 dark:text-gray-300">
                <TypewriterText speed={15}>
                  {t("auth.register.yaTienesCuenta", language) + " "}
                </TypewriterText>
                <Link
                  href={route("login")}
                  className="font-semibold text-secondary-700 hover:text-secondary-800
                             dark:text-primary-200 dark:hover:text-white"
                >
                  <TypewriterText speed={15}>
                    {t("auth.register.iniciaSesion", language)}
                  </TypewriterText>
                </Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
