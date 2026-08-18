import { Component, useEffect, type ReactNode } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Nosotros } from "./pages/Nosotros";
import { Ahorros } from "./pages/Ahorros";
import { Prestamos } from "./pages/Prestamos";
import { Servicios } from "./pages/Servicios";
import { Calculadoras } from "./pages/Calculadoras";
import { Educacion, Articulo } from "./pages/Educacion";
import { Noticias } from "./pages/Noticias";
import { Contacto } from "./pages/Contacto";
import { Sucursales } from "./pages/Sucursales";
import { HazteSocio } from "./pages/HazteSocio";
import { Acceso } from "./pages/Acceso";
import { Legal } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";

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
        <div className="flex min-h-screen flex-col">
          <Header />
          <main id="contenido" className="flex-1">
          <Routes>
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
            <Route path="/acceso" element={<Acceso />} />
            <Route path="/sucursales" element={<Sucursales />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/privacidad" element={<Legal kind="privacidad" />} />
            <Route path="/terminos" element={<Legal kind="terminos" />} />
            <Route path="/legal" element={<Legal kind="legal" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        </div>
      </HashRouter>
    </ErrorBoundary>
  );
}
