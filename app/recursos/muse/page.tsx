import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import Copiar from "@/components/recursos/Copiar";
import Indice from "@/components/recursos/Indice";
import Lista from "@/components/recursos/Lista";
import Pie from "@/components/recursos/Pie";
import { partesFecha, RECURSOS } from "@/lib/recursos";

const recurso = RECURSOS.find((r) => r.slug === "muse")!;

export const metadata: Metadata = {
  title: "Conecta Muse a tu Instagram | Guía gratis",
  description: recurso.resumen,
  openGraph: { title: recurso.titulo, description: recurso.resumen, images: [recurso.portada], type: "article" },
};

const APARTADOS = [
  { id: "pasos", titulo: "Los seis pasos" },
  { id: "verificar", titulo: "Comprueba que lee tus datos" },
  { id: "paneles", titulo: "Tus dos paneles" },
  { id: "falla", titulo: "Si algo no cuadra" },
];

type Ficha = { titulo: string; texto?: string; codigo?: string; notas?: [string, string][] };

const PASOS: Ficha[] = [
  { titulo: "Entra en Muse web", texto: "Abre muse.ai e inicia sesión con la misma cuenta Meta que usa tu Instagram.", notas: [["Importante", "Lo que cuenta es la cuenta Meta (el mismo Meta Accounts Center), no el correo. Si entras con otra, tu Instagram no saldrá como conectado y los paneles se guardarán en esa otra cuenta."]] },
  { titulo: "Abre Settings / Ajustes", texto: "Al final de la barra lateral izquierda hay un menú. Ábrelo y entra en Settings / Ajustes.", notas: [["En Mac", "Atajo Cmd + ,"]] },
  { titulo: "Busca Instagram en Connectors", texto: "Dentro de Settings entra en Connectors / Conectores, escribe Instagram en el buscador y, en la pestaña Available, pulsa Connect.", notas: [["¿Ya estaba conectado?", "En lugar de Connect verás View y la cuenta aparecerá en la pestaña Connected: pasa directamente al paso 5."]] },
  { titulo: "Vincula tu cuenta en Meta Accounts Center", texto: "Muse te lleva a Meta Accounts Center. Ahí añades o confirmas tu Instagram. Es el único sitio donde escribes la contraseña, si te la pide.", notas: [["Antes de aceptar", "Revisa bien el @usuario. Si sale otra cuenta, detente: estás en otra cuenta Meta. Al terminar, vuelve a la pestaña de Muse."]] },
  { titulo: "Comprueba la conexión y los permisos", texto: "De vuelta en Muse, entra en Instagram › View. Debe aparecer como conectado, y aquí eliges qué puede hacer sin consultarte.", notas: [["Lecturas", "En Allow, para paneles y resúmenes automáticos."], ["Background sync", "En Allow para que se actualice solo. En Deny solo trabaja cuando se lo pides."], ["Publicar, responder y enviar", "En Ask: cada acción pública la apruebas tú."], ["Deny", "Bloquea las acciones públicas por completo. Solo si no quieres que toque nada."]] },
  { titulo: "Conecta también los DMs", texto: "Vuelve a buscar, ahora Instagram Messages, y pulsa Connect. Se autoriza por separado, igual que en los pasos 3 y 4.", notas: [["El error más habitual", "Sin este paso Muse ve tu contenido y tus métricas, pero no tus mensajes. Al autorizar, comprueba en Connected que aparecen las dos y deja el envío de DMs en Ask."]] },
];

const VERIFICAR: Ficha[] = [
  { titulo: "Detecta las cuentas conectadas", codigo: "¿Qué cuentas de Instagram tengo conectadas a Muse? Dime solo los @usuarios y cuál usarás por defecto. No publiques ni envíes nada.", notas: [["Funciona si", "Aparece tu @usuario correcto."]] },
  { titulo: "Fija tu cuenta principal", codigo: "Mi cuenta principal es @tu_cuenta. Cuando te pida algo de Instagram sin decir la cuenta, usa esa. Si alguna vez dudas entre dos cuentas, pregúntame antes de actuar.", notas: [["Funciona si", "Lo confirma y lo recuerda."]] },
  { titulo: "Verifica perfil, métricas y publicaciones", codigo: "Comprueba la conexión de Instagram de @tu_cuenta: dime mi nombre visible, mis seguidores, mis 5 publicaciones más recientes con fecha y cuál rindió mejor frente a mi mediana. Solo lectura, no cambies nada.", notas: [["Funciona si", "Los datos coinciden con tu perfil."]] },
  { titulo: "Comprueba Instagram Messages", codigo: "Comprueba si Instagram Messages está conectado para @tu_cuenta. Si lo está, dime cuántos hilos tengo en la bandeja principal y cuántas solicitudes pendientes, sin enviar nada. Si no lo está, dime exactamente qué conexión falta.", notas: [["Funciona si", "Te da los números. Si falta algo, repite el paso 6, no el 3."]] },
  { titulo: "Dale el contexto de tu negocio", codigo: "Guarda este contexto para todo lo que hagamos con mi Instagram: negocio [qué vendes], cliente ideal [quién], oferta [qué ofreces], tono [cómo hablas] y objetivo [alcance/autoridad/ventas]. Confírmame qué has guardado.", notas: [["Funciona si", "Te lo resume bien."]] },
  { titulo: "Revisa los permisos", codigo: "Antes de crear ningún panel, dime qué permisos tienes ahora sobre mi Instagram y mis DMs: qué puedes leer, qué necesita mi aprobación y qué no puedes hacer.", notas: [["Funciona si", "Separa lo que lee de las acciones públicas que necesitan tu OK."]] },
];

const PANELES: Ficha[] = [
  { titulo: "Panel 1 · Análisis de cuenta", texto: "KPIs, outliers, embudo, producción (tablero y calendario) y competidores, con tus datos reales. El prompt completo está en las páginas 8 y 9 del PDF." },
  { titulo: "Panel 2 · Referencias de contenido", texto: "Una biblioteca visual de reels clasificados, con su guion y adaptados a tu negocio. El prompt completo está en las páginas 10 y 11 del PDF." },
  { titulo: "Cómo se piden", texto: "Siempre de uno en uno, cada uno en un chat distinto: haz una captura de la imagen de referencia del PDF (página 7), abre un chat nuevo en Muse, adjunta la captura, pega el prompt cambiando los [CORCHETES] por tus datos y añade al final la frase de estilo.", notas: [["La regla de oro", "Muse prepara, tú apruebas: que no publique ni envíe nada sin tu OK, comentarios y DMs incluidos."]] },
];

const FALLA: Ficha[] = [
  { titulo: "No aparece mi cuenta", texto: "Lo más probable es que hayas entrado en muse.ai con otra cuenta Meta, o que tu Instagram no esté vinculado en ese Accounts Center. Revisa las dos cosas." },
  { titulo: "Veo el contenido, pero no los DMs", texto: "Te falta conectar Instagram Messages (paso 6). Son dos conexiones distintas." },
  { titulo: "Me pide aprobación todo el rato", texto: "Es el permiso Ask. Es lo normal, y lo recomendable, para acciones públicas como publicar o enviar." },
  { titulo: "Quiero desconectarlo", texto: "Settings › Connectors › Instagram / Instagram Messages › View › Disconnect. Si también quieres quitar el vínculo, hazlo en Meta Accounts Center." },
];

function Apartado({ id, numero, titulo, nota, fichas, desde = 1 }: { id: string; numero: number; titulo: string; nota: string; fichas: Ficha[]; desde?: number }) {
  return (
    <section id={id} className="rc-apartado">
      <h2><span>{String(numero).padStart(2, "0")}</span>{titulo}</h2>
      <p className="rc-apartado-nota">{nota}</p>
      {fichas.map((f, i) => (
        <article key={f.titulo} className="rc-ficha">
          <header>
            <b>{String(desde + i).padStart(2, "0")}</b>
            <h3>{f.titulo}</h3>
            {f.codigo && <Copiar texto={f.codigo} />}
          </header>
          {f.texto && <p>{f.texto}</p>}
          {f.codigo && <pre><code>{f.codigo}</code></pre>}
          {f.notas && (
            <dl>
              {f.notas.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          )}
        </article>
      ))}
    </section>
  );
}

export default function GuiaMusePage() {
  const f = partesFecha(recurso.fecha);
  return (
    <>
      <div className="rc-barra">
        <div className="rc-ancho">
          <Link href="/recursos"><ArrowLeft size={14} /> Recursos</Link>
          <span>{f.dia} {f.mes} {f.anio}</span>
        </div>
      </div>

      <header className="rc-hero">
        <div className="rc-ancho">
          <div>
            <h1>Conecta <mark>Muse</mark> a tu Instagram</h1>
            <p>Conéctala paso a paso, comprueba que lee bien tus datos y llévate dos prompts listos para crear tus paneles.</p>
            <a className="rc-boton" href={recurso.pdf} download>
              <Download size={15} /> Descargar la guía en PDF
            </a>
          </div>
          <a className="rc-portada" href={recurso.pdf} target="_blank" rel="noopener noreferrer" aria-label="Abrir la guía en PDF">
            <em>{recurso.etiqueta}</em>
            <img src={recurso.portada} alt="Portada de la guía de Muse e Instagram de N8n Labs" />
          </a>
        </div>
      </header>

      <div className="rc-ancho rc-cuerpo">
        <Indice apartados={APARTADOS} />
        <article>
          <p className="rc-intro">
            Esto es lo que prometimos en el vídeo. <strong>Muse</strong> es una IA que se enlaza con tu cuenta de Instagram y puede consultar tus
            publicaciones, tus estadísticas, tus comentarios y tus mensajes. Bien configurada, te evita entrar en la app para saber qué está
            funcionando y te prepara borradores para que tú solo los apruebes.
          </p>

          <div className="rc-uso">
            <h2>Antes de empezar</h2>
            <ol>
              <li><b>1</b><span>Necesitas acceso a muse.ai y a la cuenta de Instagram que vas a enlazar. Si gestionas varias, no las mezcles.</span></li>
              <li><b>2</b><span><strong>Son dos conexiones, no una:</strong> Instagram (perfil, publicaciones, métricas y comentarios) e Instagram Messages (DMs). Activar una no activa la otra.</span></li>
              <li><b>3</b><span>Tu contraseña, solo en páginas oficiales de Meta o Instagram. Nunca en un chat.</span></li>
            </ol>
          </div>

          <Apartado id="pasos" numero={1} titulo="Los seis pasos" nota="Conexión de Instagram y de los mensajes" fichas={PASOS} />
          <Apartado id="verificar" numero={2} titulo="Comprueba que lee tus datos" nota="Antes de crear ningún panel, mándale estos seis mensajes en un chat de Muse, en este orden" fichas={VERIFICAR} desde={7} />
          <Apartado id="paneles" numero={3} titulo="Tus dos paneles" nota="Con todo verificado, ya puedes pedirle los paneles" fichas={PANELES} desde={13} />
          <Apartado id="falla" numero={4} titulo="Si algo no cuadra" nota="Los problemas más habituales" fichas={FALLA} desde={16} />
        </article>
      </div>

      <section className="rc-mas">
        <div className="rc-ancho">
          <div className="rc-mas-titulo">
            <h2>Más recursos</h2>
            <Link href="/recursos">Ver todos →</Link>
          </div>
          <Lista recursos={RECURSOS} />
        </div>
      </section>

      <Pie />
    </>
  );
}
