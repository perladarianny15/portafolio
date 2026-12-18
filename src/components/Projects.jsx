import { proyectos } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";

export default function Projects() {
  return (
    <section id="proyectos" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-fuchsia-400">
        Proyectos
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-slate-300">
        Algunos de los proyectos en los que he trabajado.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {proyectos.map((proyecto) => (
          <ProjectCard key={proyecto.titulo} {...proyecto} />
        ))}
      </div>
    </section>
  );
}
