import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { partesFecha, type Recurso } from "@/lib/recursos";

export default function Lista({ recursos }: { recursos: Recurso[] }) {
  return (
    <ul className="rc-lista">
      {recursos.map((r) => {
        const f = partesFecha(r.fecha);
        return (
          <li key={r.slug}>
            <Link href={`/recursos/${r.slug}`}>
              <div className="rc-lista-fecha">
                <strong>{f.dia}</strong>
                <span>{f.mes} {f.anio}</span>
              </div>
              <div className="rc-lista-img">
                <em>{r.etiqueta}</em>
                <img src={r.portada} alt="" loading="lazy" />
              </div>
              <div className="rc-lista-texto">
                <h3>{r.titulo}</h3>
                <p>{r.resumen}</p>
                <small>{r.temas.join(" · ")}</small>
              </div>
              <span className="rc-lista-flecha"><ArrowRight size={18} /></span>
            </Link>
          </li>
        );
      })}
      <li className="rc-lista-pronto">Pronto habrá más: cada guía que prometamos en un vídeo aparecerá aquí.</li>
    </ul>
  );
}
