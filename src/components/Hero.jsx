import { ArrowDown } from "lucide-react";
import SocialLinks from "./SocialLinks.jsx";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative mx-auto flex min-h-[90vh] max-w-5xl flex-col items-start justify-center px-6 py-24"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />

      <p className="mb-4 text-sm font-medium uppercase tracking-widest text-fuchsia-400">
        Hola, soy
      </p>
      <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
        Perla
      </h1>
      <p className="mt-2 text-xl font-medium text-slate-300 sm:text-2xl">
        Desarrolladora de software
      </p>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400">
        Construyo experiencias web limpias y funcionales. Bienvenida a mi
        portafolio: aquí encontrarás quién soy y los proyectos en los que he
        trabajado.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="#proyectos"
          className="rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:-translate-y-0.5 hover:bg-fuchsia-400"
        >
          Ver proyectos
        </a>
        <a
          href="#contacto"
          className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-white/30"
        >
          Contactar
        </a>
      </div>

      <SocialLinks className="mt-10" />

      <a
        href="#sobre-mi"
        aria-label="Desplázate hacia abajo"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 transition hover:text-slate-300"
      >
        <ArrowDown size={22} className="animate-bounce" />
      </a>
    </section>
  );
}
