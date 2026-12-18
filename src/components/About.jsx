import { skillGroups } from "../data/skills.js";

export default function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-fuchsia-400">
        Sobre mí
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
        Escribe aquí una breve presentación: a qué te dedicas, qué te apasiona
        y qué tipo de proyectos te gusta construir.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {skillGroups.map(({ categoria, habilidades }) => (
          <div
            key={categoria}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <h3 className="mb-4 font-semibold text-white">{categoria}</h3>
            <ul className="flex flex-wrap gap-2">
              {habilidades.map((habilidad) => (
                <li
                  key={habilidad}
                  className="rounded-full bg-fuchsia-500/10 px-3 py-1 text-xs font-medium text-fuchsia-300"
                >
                  {habilidad}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
