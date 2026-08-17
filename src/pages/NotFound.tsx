import { BtnLink } from "../components/shared";
import { usePageMeta } from "../lib/utils";

export function NotFound() {
  usePageMeta("Página no encontrada | Cooperativa San Francisco Javier");
  return (
    <section className="flex min-h-[55vh] items-center py-20">
      <div className="wrap text-center">
        <p className="kicker justify-center">Error 404</p>
        <h1 className="mt-5 font-display text-4xl font-black tracking-tight text-inktext md:text-6xl">
          Esta página <span className="italic text-primary">no existe</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted">
          El enlace que seguiste puede haber cambiado. Volvamos al inicio para encontrar lo que buscas.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <BtnLink to="/" variant="primary" arrow>
            Ir al inicio
          </BtnLink>
          <BtnLink to="/contacto" variant="outline">
            Contactar
          </BtnLink>
        </div>
      </div>
    </section>
  );
}
