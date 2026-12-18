import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ titulo, descripcion, tecnologias, enlace }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-fuchsia-400/30">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-fuchsia-500 to-indigo-500 opacity-0 transition group-hover:opacity-100" />

      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-white">{titulo}</h3>
        <a
          href={enlace}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver ${titulo}`}
          className="shrink-0 text-slate-500 transition group-hover:text-fuchsia-300"
        >
          <ArrowUpRight size={20} />
        </a>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-slate-400">{descripcion}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {tecnologias.map((tecnologia) => (
          <li
            key={tecnologia}
            className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300"
          >
            {tecnologia}
          </li>
        ))}
      </ul>
    </article>
  );
}
