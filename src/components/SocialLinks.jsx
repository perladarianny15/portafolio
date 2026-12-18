import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons.jsx";
import { redes } from "../data/social.js";

const iconos = { github: GithubIcon, linkedin: LinkedinIcon, mail: Mail };

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {redes.map(({ nombre, url, icono }) => {
        const Icono = iconos[icono];
        return (
          <a
            key={nombre}
            href={url}
            target={icono === "mail" ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={nombre}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-fuchsia-400/50 hover:text-fuchsia-300"
          >
            <Icono size={18} />
          </a>
        );
      })}
    </div>
  );
}
