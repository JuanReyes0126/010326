import { useEffect } from "react";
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

export default function App() {
  return (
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
  );
}
