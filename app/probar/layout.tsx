import "../recursos/recursos.css";
import "./probar.css";

export default function ProbarLayout({ children }: { children: React.ReactNode }) {
  return <main className="rc pb-pagina">{children}</main>;
}
