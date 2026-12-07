"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function Copiar({ texto }: { texto: string }) {
  const [hecho, setHecho] = useState(false);
  return (
    <button
      type="button"
      className="rc-copiar"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
          setHecho(true);
          setTimeout(() => setHecho(false), 1800);
        } catch {
          // Algunos navegadores dentro de apps no dejan copiar: el texto sigue visible para seleccionarlo.
        }
      }}
    >
      {hecho ? <Check size={13} /> : <Copy size={13} />}
      {hecho ? "Copiado" : "Copiar"}
    </button>
  );
}
