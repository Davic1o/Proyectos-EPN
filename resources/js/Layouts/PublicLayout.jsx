import React, { useEffect, useState, useMemo } from "react";
import { Head, Link, usePage } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, LogIn, User, LogOut, Settings, LayoutDashboard } from "lucide-react";
import LanguageSelector from "@/Components/LanguageSelector";
import Dropdown from "@/Components/Dropdown";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/utils/translations";

// Helper route - usar directamente si está disponible globalmente

/* ======================================
   Enlace de navegación (NavLink)
   ====================================== */
function NavLink({ href, children, onClick }) {
  const { url } = usePage();
  const active = url === href || (href !== "/" && url.startsWith(href));

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={[
        "relative inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/60",
        active
          ? "bg-primary-700 text-white shadow-sm"
          : "text-secondary-700 hover:text-secondary-700 hover:bg-secondary-50",
        "dark:text-gray-200 dark:hover:text-white dark:hover:bg-white/10",
      ].join(" ")}
    >
      {children}

      {/* Línea inferior animada si está activo */}
      <motion.span
        layoutId="nav-underline"
        className={[
          "absolute left-3 right-3 -bottom-0.5 h-[2px] rounded",
          active ? "bg-white/80 dark:bg-primary-300" : "bg-transparent",
        ].join(" ")}
      />
    </Link>
  );
}

/* ======================================
   Layout Público
   ====================================== */
export default function PublicLayout({ title = "Portal de Proyectos", children, nav, auth }) {
  const year = new Date().getFullYear();
  const { language } = useLanguage();
  const { props } = usePage();
  const user = auth?.user || props?.auth?.user;

  const defaultNav = useMemo(
    () => {
      const baseNav = [
        { label: t("nav.proyectos", language), href: "/proyectos", icon: null },
      ];
      
      // Si no hay usuario autenticado, mostrar login
      if (!user) {
        baseNav.push({ label: t("nav.login", language), href: "/login", icon: LogIn });
      }
      
      return baseNav;
    },
    [language, user]
  );

  const links = nav && nav.length ? nav : defaultNav;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efecto de sombra al hacer scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar menú móvil al navegar
  const handleItemClick = () => setMobileOpen(false);

  return (
    <>
      <Head title={title} />

      {/* Acceso rápido al contenido */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-3 focus:py-2 focus:rounded-md focus:bg-primary-700 focus:text-white"
      >
        {t("accessibility.saltarContenido", language)}
      </a>

      {/* HEADER */}
      <header
        className={[
          "fixed top-0 inset-x-0 z-40 transition-all",
          "backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90",
          scrolled ? "shadow-md" : "shadow-sm",
          "dark:bg-zinc-900/80 dark:supports-[backdrop-filter]:bg-zinc-900/60",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-16 flex items-center justify-between gap-4">
            {/* Logo y título */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-9 w-9 rounded-lg bg-primary-700 shadow-sm group-hover:scale-105 transition-transform" />
              <div className="leading-tight">
                <p className="text-base font-bold text-primary-700 dark:text-white">
                  {t("header.title", language)}
                </p>
                <p className="text-[11px] text-secondary-700 dark:text-gray-400">
                  {t("header.subtitle", language)}
                </p>
              </div>
            </Link>

            {/* Navegación escritorio */}
            <nav className="hidden md:flex items-center gap-1">
              {links.map((item) => (
                <NavLink key={item.href} href={item.href}>
                  {item.icon ? (
                    <span className="flex items-center gap-2">
                      <item.icon className="w-4 h-4" />
                      <span className="hidden lg:inline">{item.label}</span>
                    </span>
                  ) : (
                    item.label
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Botones de acción */}
            <div className="flex items-center gap-2">
              {/* Selector de idioma */}
              <LanguageSelector />

              {/* Menú de usuario si está autenticado */}
              {user && (
                <div className="hidden md:block">
                  <Dropdown>
                    <Dropdown.Trigger>
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-secondary-700 hover:bg-secondary-50 hover:text-secondary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-gray-200 dark:hover:bg-white/10 transition"
                      >
                        <span className="hidden lg:inline">Bienvenido,</span>
                        <span className="font-semibold">{user.name}</span>
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </button>
                    </Dropdown.Trigger>
                    <Dropdown.Content align="right" width="48">
                      {(user.role === 'Administrador' || user.role === 'Investigador') && (
                        <Dropdown.Link 
                          href={user.role === 'Administrador' ? route('admin.index') : route('investigator.index')} 
                          className="flex items-center gap-2 text-primary-600 hover:text-primary-700 hover:bg-primary-50"
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          Ir a Panel
                        </Dropdown.Link>
                      )}
                      <Dropdown.Link href="/profile" className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Editar Perfil
                      </Dropdown.Link>
                      <Dropdown.Link href="/logout" method="post" as="button" className="flex items-center gap-2 text-secondary-600 hover:text-secondary-700 hover:bg-secondary-50">
                        <LogOut className="w-4 h-4" />
                        Cerrar Sesión
                      </Dropdown.Link>
                    </Dropdown.Content>
                  </Dropdown>
                </div>
              )}

              <button
                type="button"
                className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-secondary-700 hover:bg-secondary-50 hover:text-secondary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-gray-200 dark:hover:bg-white/10"
                aria-label={mobileOpen ? t("accessibility.cerrarMenu", language) : t("accessibility.abrirMenu", language)}
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Menú móvil */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              key="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden border-t border-secondary-200 dark:border-white/10"
            >
              <div className="px-4 sm:px-6 py-2 space-y-1 bg-white/95 dark:bg-zinc-900/90 backdrop-blur">
                {links.map((item) => (
                  <NavLink key={item.href} href={item.href} onClick={handleItemClick}>
                    {item.icon ? (
                      <span className="flex items-center gap-2">
                        <item.icon className="w-4 h-4" />
                        {item.label}
                      </span>
                    ) : (
                      item.label
                    )}
                  </NavLink>
                ))}
                
                {/* Menú de usuario en móvil */}
                {user && (
                  <div className="pt-2 mt-2 border-t border-secondary-200 dark:border-white/10 space-y-1">
                    <div className="px-3 py-2 text-sm font-medium text-secondary-700 dark:text-gray-200">
                      Bienvenido, {user.name}
                    </div>
                    {(user.role === 'Administrador' || user.role === 'Investigador') && (
                      <NavLink 
                        href={user.role === 'Administrador' ? route('admin.index') : route('investigator.index')} 
                        onClick={handleItemClick} 
                        className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Ir a Panel
                      </NavLink>
                    )}
                    <NavLink href="/profile" onClick={handleItemClick} className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Editar Perfil
                    </NavLink>
                    <Link
                      href="/logout"
                      method="post"
                      as="button"
                      onClick={handleItemClick}
                      className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-secondary-600 hover:bg-secondary-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Cerrar Sesión
                    </Link>
                  </div>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main id="main" className="pt-20 sm:pt-24  bg-white dark:bg-zinc-950">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="bg-primary-700 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3">{t("footer.title", language)}</h3>
            <p className="text-sm text-white/80">
              {t("footer.description", language)}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">{t("footer.navegacion", language)}</h3>
            <ul className="text-sm space-y-1">
              {links.map((l) => (
                <li key={`f-${l.href}`}>
                  <Link
                    href={l.href}
                    className="hover:opacity-90 inline-flex items-center gap-1 text-secondary-200 hover:text-secondary-100"
                  >
                    {l.icon && <l.icon className="w-3 h-3" />}
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">{t("footer.contacto", language)}</h3>
            <p className="text-sm text-white/80">info@proyectos.edu.ec</p>
            <p className="text-sm text-white/80">Quito · Ecuador</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">{t("footer.acercaDe", language)}</h3>
            <p className="text-sm text-white/80">
              {t("footer.transparencia", language)}
            </p>
          </div>
        </div>

        <div className="border-t border-secondary-300/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-center text-xs text-white/70">
            © {year} {t("footer.title", language)}. {t("footer.derechos", language)}
          </div>
        </div>
      </footer>
    </>
  );
}
