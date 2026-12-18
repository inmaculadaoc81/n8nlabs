import "../recursos/recursos.css";
import "../probar/probar.css";
import "@/components/sections/propuesta.css";
import Pie from "@/components/recursos/Pie";

// Páginas interiores (Servicios, Reseñas, Casos de éxito, Cómo trabajamos, Sobre nosotros): misma base visual que /probar y /demo.
export default function InteriorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="rc pb-pagina">{children}</main>
      <Pie />
    </>
  );
}
