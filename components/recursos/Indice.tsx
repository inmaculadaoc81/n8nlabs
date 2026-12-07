"use client";

import { useEffect, useState } from "react";

export default function Indice({ apartados }: { apartados: { id: string; titulo: string }[] }) {
  const [activo, setActivo] = useState(apartados[0]?.id);

  useEffect(() => {
    // El apartado activo es el último cuyo comienzo ya ha pasado por debajo de la cabecera.
    const alMoverse = () => {
      let actual = apartados[0]?.id;
      for (const a of apartados) {
        const el = document.getElementById(a.id);
        if (el && el.getBoundingClientRect().top < 180) actual = a.id;
      }
      setActivo(actual);
    };
    alMoverse();
    window.addEventListener("scroll", alMoverse, { passive: true });
    return () => window.removeEventListener("scroll", alMoverse);
  }, [apartados]);

  return (
    <aside className="rc-indice">
      <p>En este recurso</p>
      <ol>
        {apartados.map((a, i) => (
          <li key={a.id}>
            <a href={`#${a.id}`} className={activo === a.id ? "activo" : ""}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {a.titulo}
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
