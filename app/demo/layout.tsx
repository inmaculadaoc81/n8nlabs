import "../recursos/recursos.css";
import "../probar/probar.css";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <main className="rc pb-pagina">{children}</main>;
}
