import { Component, Suspense, lazy, useEffect, type ReactNode } from "react";
import { HashRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";

/* Portal del Socio: aplicación independiente (DEMO) con su propio layout */
const PortalApp = lazy(() => import("./portal/PortalApp").then((m) => ({ default: m.PortalApp })));

/* Code splitting: cada página se carga bajo demanda (salvo Home,
   que se mantiene eager para no retrasar el LCP del inicio). */
const Nosotros = lazy(() => import("./pages/Nosotros").then((m) => ({ default: m.Nosotros })));
const Ahorros = lazy(() => import("./pages/Ahorros").then((m) => ({ default: m.Ahorros })));
const Prestamos = lazy(() => import("./pages/Prestamos").then((m) => ({ default: m.Prestamos })));
const Servicios = lazy(() => import("./pages/Servicios").then((m) => ({ default: m.Servicios })));
const Calculadoras = lazy(() => import("./pages/Calculadoras").then((m) => ({ default: m.Calculadoras })));
const Educacion = lazy(() => import("./pages/Educacion").then((m) => ({ default: m.Educacion })));
const Articulo = lazy(() => import("./pages/Educacion").then((m) => ({ default: m.Articulo })));
const Noticias = lazy(() => import("./pages/Noticias").then((m) => ({ default: m.Noticias })));
const Contacto = lazy(() => import("./pages/Contacto").then((m) => ({ default: m.Contacto })));
const Sucursales = lazy(() => import("./pages/Sucursales").then((m) => ({ default: m.Sucursales })));
const HazteSocio = lazy(() => import("./pages/HazteSocio").then((m) => ({ default: m.HazteSocio })));
const Legal = lazy(() => import("./pages/Legal").then((m) => ({ default: m.Legal })));
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));

/** Layout del sitio público (header + footer); el portal usa el suyo */
function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="contenido" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

/** Fallback mínimo mientras se carga una página */
function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary" aria-hidden="true" />
        <span className="text-sm font-semibold text-muted">Cargando…</span>
      </div>
    </div>
  );
}

/** Vuelve al inicio de la página en cada navegación */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

/** Evita una pantalla en blanco ante cualquier error de renderizado */
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
          <div>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-primary">
              Cooperativa San Francisco Javier
            </p>
            <h1 className="mt-4 font-display text-3xl font-extrabold text-inktext">
              Algo salió mal al cargar esta página
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-muted">
              Recarga la página para volver al sitio. Si el problema persiste, llámanos al (829) 864-8524.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-7 rounded-lg bg-primary px-6 py-3.5 font-display text-sm font-bold text-white transition-colors hover:bg-primary-dark"
            >
              Recargar página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Portal del Socio (DEMO) — layout y sesión independientes */}
            <Route path="/portal/*" element={<PortalApp />} />

            {/* Sitio institucional público */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/ahorros" element={<Ahorros />} />
              <Route path="/prestamos" element={<Prestamos />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/calculadoras" element={<Calculadoras />} />
              <Route path="/educacion-financiera" element={<Educacion />} />
              <Route path="/educacion-financiera/:slug" element={<Articulo />} />
              <Route path="/noticias" element={<Noticias />} />
              <Route path="/hazte-socio" element={<HazteSocio />} />
              <Route path="/acceso" element={<Navigate to="/portal" replace />} />
              <Route path="/sucursales" element={<Sucursales />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/privacidad" element={<Legal kind="privacidad" />} />
              <Route path="/terminos" element={<Legal kind="terminos" />} />
              <Route path="/legal" element={<Legal kind="legal" />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </ErrorBoundary>
  );
}
