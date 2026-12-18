import { Mail } from "lucide-react";
import SocialLinks from "./SocialLinks.jsx";
import { email } from "../data/social.js";

export default function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-5xl px-6 py-24">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/10 to-indigo-500/10 p-10 text-center sm:p-16">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-fuchsia-400">
          Contacto
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-slate-300">
          ¿Quieres colaborar o saludar? Escríbeme.
        </p>

        <a
          href={`mailto:${email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:-translate-y-0.5 hover:bg-fuchsia-400"
        >
          <Mail size={18} />
          Enviar correo
        </a>

        <SocialLinks className="mt-8 justify-center" />
      </div>
    </section>
  );
}
