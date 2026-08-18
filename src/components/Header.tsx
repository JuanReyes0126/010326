import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { StatusPill } from "./shared";
import { contactInfo, navigation, site } from "../data/siteConfig";
import { cx } from "../lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar el menú móvil al navegar
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Bloquear scroll del body con el menú abierto + tecla Escape
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:font-bold focus:text-white"
      >
        Saltar al contenido principal
      </a>

      {/* Barra de progreso de lectura */}
      <span
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <header className="sticky top-0 z-[70]">
        {/* Franja institucional superior */}
        <div className="hidden bg-ink text-white lg:block">
          <div className="wrap flex items-center justify-between gap-6 py-2 text-[13px] font-semibold">
            <p className="flex items-center gap-2 text-white/75">
              <Icon name="pin" className="h-4 w-4 text-accent" />
              Los Cerros de Gurabo · Santiago de los Caballeros, R.D.
            </p>
            <div className="flex items-center gap-6">
              <a
                href={contactInfo.phoneHref}
                className="flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Icon name="phone" className="h-4 w-4 text-accent" />
                {contactInfo.phoneDisplay}
              </a>
              <StatusPill light />
            </div>
          </div>
        </div>

        {/* Barra principal */}
        <div
          className={cx(
            "border-b border-line/80 bg-surface/92 backdrop-blur-md transition-shadow duration-300",
            scrolled && "shadow-[0_8px_30px_-18px_rgb(12_33_27/0.35)]"
          )}
        >
          <div className="wrap flex items-center justify-between gap-4 py-3">
            <Link to="/" aria-label={`${site.name} — Inicio`} className="rounded-md">
              <Logo compact={false} />
            </Link>

            <nav aria-label="Navegación principal" className="hidden lg:block">
              <ul className="flex items-center gap-0.5 xl:gap-1 2xl:gap-2">
                {navigation.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        cx(
                          "group relative whitespace-nowrap rounded-md px-1.5 py-2 text-xs font-bold transition-colors xl:px-2 xl:text-[13px] 2xl:px-2.5 2xl:text-sm",
                          isActive ? "text-primary" : "text-inktext/80 hover:text-primary"
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="2xl:hidden">{item.short || item.label}</span>
                          <span className="hidden 2xl:inline">{item.label}</span>
                          <span
                            className={cx(
                              "absolute inset-x-1.5 -bottom-px h-0.5 origin-left rounded-full bg-accent transition-transform duration-300 xl:inset-x-2 2xl:inset-x-2.5",
                              isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                            )}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden items-center gap-2.5 md:flex">
              <Link to="/acceso" className="btn btn-outline btn-sm hidden 2xl:inline-flex">
                <Icon name="lock" className="h-4 w-4" strokeWidth={2} />
                Acceso a socios
              </Link>
              <Link to="/hazte-socio" className="btn btn-primary btn-sm">
                Hazte socio
              </Link>
            </div>

            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-inktext transition-colors hover:border-primary hover:text-primary lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <Icon name={menuOpen ? "close" : "menu"} className="h-6 w-6" strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil */}
      <div
        className={cx(
          "fixed inset-0 z-[90] lg:hidden",
          menuOpen ? "visible" : "invisible pointer-events-none"
        )}
      >
        <div
          className={cx(
            "absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity duration-300",
            menuOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMenuOpen(false)}
        />
        <div
          id="menu-movil"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          className={cx(
            "absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-surface shadow-2xl transition-transform duration-300 ease-out",
            menuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Logo compact />
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-inktext"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar menú"
            >
              <Icon name="close" className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>

          <nav aria-label="Navegación móvil" className="flex-1 px-5 py-4">
            <ul className="divide-y divide-line/70">
              {navigation.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      cx(
                        "flex items-center justify-between py-3.5 font-display text-lg font-bold",
                        isActive ? "text-primary" : "text-inktext"
                      )
                    }
                  >
                    {item.label}
                    <Icon name="chevron" className="h-4.5 w-4.5 text-muted" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 border-t border-line px-5 py-6">
            <Link to="/hazte-socio" className="btn btn-primary w-full">
              Hazte socio
            </Link>
            <Link to="/acceso" className="btn btn-outline w-full">
              <Icon name="lock" className="h-4 w-4" strokeWidth={2} />
              Acceso a socios
            </Link>
            <div className="pt-2 text-sm text-muted">
              <a href={contactInfo.phoneHref} className="flex items-center gap-2 font-bold text-primary-dark">
                <Icon name="phone" className="h-4 w-4" /> {contactInfo.phoneDisplay}
              </a>
              <div className="mt-2.5">
                <StatusPill />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
