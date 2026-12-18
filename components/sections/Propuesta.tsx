import Link from "next/link";
import { Clock, Moon, Repeat, UserX, Inbox, Workflow, UserCheck, LineChart, ShieldCheck, FileSignature, KeyRound, CheckCheck, ArrowRight, MessageCircle, CalendarCheck } from "lucide-react";
import "./propuesta.css";

function Foto({ src, alt }: { src: string; alt: string }) {
  return <img className="pp-foto" src={src} alt={alt} loading="lazy" width={1400} height={800} />;
}

const CITA = "https://cal.com/n8n-automatizaciones/30min";

/* 1 · El problema y lo que proponemos */
export function ProblemasPropuesta() {
  const problemas = [
    { i: Clock, t: "Saturación en horas punta", d: "Cuando entra mucho a la vez, el equipo está atendiendo en persona y no llega a responder a tiempo. El cliente se va." },
    { i: Moon, t: "Consultas fuera de horario", d: "Siguen llegando a las 21 o 22 h. Se acumulan para el día siguiente o se las lleva la competencia." },
    { i: Repeat, t: "Tareas repetidas a mano", d: "Pasar facturas, anotar citas, copiar datos entre hojas y programas. Horas que no aportan nada." },
    { i: UserX, t: "Clientes que se pierden", d: "Quien preguntó y no compró se olvida. No hay forma ordenada de volver a hablar con él." },
  ];
  const pasos = [
    { i: Inbox, t: "1. Todo en un sitio", d: "WhatsApp, Instagram, correo y web ordenados en un solo lugar, con cada contacto unificado." },
    { i: Workflow, t: "2. Automatizamos lo repetitivo", d: "Respuestas, citas, facturas y avisos funcionan solos, a cualquier hora." },
    { i: UserCheck, t: "3. Tú entras al final", d: "Tu equipo solo interviene cuando hay un cliente real, con la conversación ya ordenada y una tarea asignada." },
    { i: LineChart, t: "4. Seguimiento y medición", d: "Seguimientos automáticos, reactivación de contactos y reportes de tiempos de respuesta." },
  ];
  return (
    <section className="pp pp-blanco" id="problema">
      <div className="pp-in">
        <p className="pp-eyebrow">Lo que vemos en los negocios</p>
        <h2 className="pp-h2">El problema no es la falta de clientes. Es que no da tiempo a atenderlos.</h2>
        <Foto src="/fotos/problema.jpg" alt="Dueña de una tienda atendiendo una llamada en el móvil" />
        <div className="pp-grid2">
          {problemas.map(({ i: I, t, d }) => (
            <article key={t} className="pp-card pp-card-crema"><span className="pp-ic"><I size={20} /></span><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
        <p className="pp-eyebrow" style={{ marginTop: 44 }}>Lo que proponemos</p>
        <div className="pp-grid4">
          {pasos.map(({ i: I, t, d }, n) => (
            <article key={t} className={`pp-paso pp-paso-${n}`}><I size={20} /><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
        <p className="pp-nota"><strong>Por qué automatizaciones con límites y no un bot que improvisa.</strong> Un flujo con preguntas y botones es predecible, se mide y se ajusta. Cuando usamos IA, la limitamos a lo que tu negocio ofrece: responde con tus servicios y tus precios, y deriva a una persona cuando no sabe.</p>
      </div>
    </section>
  );
}

/* 2 · Ejemplo de conversación */
export function EjemploBot() {
  const detras = [
    ["Responde al instante, a cualquier hora.", "Dentro o fuera de horario, nadie queda esperando."],
    ["Precalifica con botones.", "Qué necesita y cuándo. Cada respuesta queda guardada en la ficha del contacto."],
    ["Reserva o envía lo correcto.", "La cita en el calendario, el catálogo o el presupuesto que corresponde."],
    ["Lo ubica y lo etiqueta.", "Quien llegó hasta reservar no se trata igual que quien solo dijo «hola»."],
    ["Deriva a una persona.", "Cuando hace falta, pasa al equipo con una tarea y la conversación ordenada."],
  ];
  return (
    <section className="pp pp-gris" id="ejemplo">
      <div className="pp-in">
        <p className="pp-eyebrow">Ejemplo de atención automática</p>
        <h2 className="pp-h2">Así respondería un mensaje a las 21:40.</h2>
        <p className="pp-lead">Un ejemplo de cómo sería el flujo. Las preguntas, los botones y los textos se definen contigo en la implementación.</p>
        <div className="pp-doble">
          <div className="pp-chat" aria-label="Ejemplo de conversación de WhatsApp">
            <div className="pp-chat-top"><strong>WhatsApp · Clínica Sonrisa</strong><span>21:40</span></div>
            <div className="pp-msg pp-yo">Hola, ¿cuánto cuesta una limpieza?</div>
            <div className="pp-msg pp-bot">¡Hola! 👋 Gracias por escribir a Clínica Sonrisa. Te ayudo enseguida. ¿Qué necesitas?</div>
            <div className="pp-bts"><span className="on">Limpieza</span><span>Revisión</span><span>Tengo dolor</span></div>
            <div className="pp-msg pp-bot">La limpieza son 45 €. ¿Prefieres mañana o tarde?</div>
            <div className="pp-bts"><span>Mañana</span><span className="on">Tarde</span></div>
            <div className="pp-msg pp-bot">¡Hecho! ✅ Cita reservada: jueves a las 17:30. Te recordamos el día antes.</div>
            <div className="pp-hecho"><CheckCheck size={14} /> Cita en el calendario · tarea para recepción con la conversación ordenada</div>
          </div>
          <div>
            <h3 className="pp-sub">Qué pasa detrás</h3>
            <ol className="pp-lista">
              {detras.map(([t, d], n) => (<li key={t}><span>{n + 1}</span><p><strong>{t}</strong> {d}</p></li>))}
            </ol>
            <p className="pp-nota pp-nota-cl">Fuera de horario, el bot igual precalifica y reserva, y avisa de que una persona escribe a primera hora. La consulta queda arriba de la lista por la mañana.</p>
            <Link href="/probar" className="pp-btn">Pruébalo tú mismo <ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3 · Automatizaciones y flujos */
export function AutomatizacionesFlujos() {
  const casos = [
    { tag: "Bienvenida", t: "Bienvenida y precalificación", d: "Se activa con el primer mensaje. Saluda, pregunta con botones, envía lo que corresponde y, si hace falta, avisa a una persona con una tarea." },
    { tag: "Seguimiento", t: "Seguimiento automático", d: "Si el cliente recibió la información y no respondió, le llega un recordatorio a las pocas horas y otro a los dos días. El texto cambia según lo que pidió." },
    { tag: "Fuera de horario", t: "Nadie queda sin respuesta", d: "Después del cierre, el bot responde, precalifica y deja el contacto listo para la primera hora del día siguiente." },
    { tag: "Reactivación", t: "Volver a quien preguntó y no compró", d: "Con las etiquetas eliges a quién recontactar y con qué mensaje, por ejemplo una promoción para un tipo de cliente concreto." },
  ];
  const filas = [
    ["Atención al cliente", "Responde en WhatsApp e Instagram, precalifica y deriva al equipo."],
    ["Citas y reservas", "Agenda en tu calendario, confirma y recuerda el día antes."],
    ["Facturas y documentos", "Lee facturas, extrae los datos y los registra sin teclear."],
    ["Ventas y seguimiento", "Cada contacto en su etapa, con tareas y recordatorios automáticos."],
  ];
  return (
    <section className="pp pp-blanco" id="flujos">
      <div className="pp-in">
        <p className="pp-eyebrow">Automatizaciones y flujos</p>
        <h2 className="pp-h2">El sistema hace el seguimiento. Tu equipo atiende a quien quiere comprar.</h2>
        <Foto src="/fotos/flujos.jpg" alt="Equipo trabajando junto con portátiles" />
        <div className="pp-grid2">
          {casos.map((c) => (
            <article key={c.t} className="pp-card pp-card-borde"><span className="pp-tag">{c.tag}</span><h3>{c.t}</h3><p>{c.d}</p></article>
          ))}
        </div>
        <h3 className="pp-sub" style={{ marginTop: 40 }}>Qué podemos montar</h3>
        <div className="pp-tabla" role="table">
          <div className="pp-fila pp-cab" role="row"><span>Automatización</span><span>Para qué sirve</span></div>
          {filas.map(([a, b]) => (<div key={a} className="pp-fila" role="row"><strong>{a}</strong><span>{b}</span></div>))}
        </div>
        <p className="pp-nota"><strong>Sobre los mensajes de WhatsApp.</strong> Responder a quien te escribe dentro de las 24 h no tiene coste. Los mensajes que inicia la empresa pasadas esas 24 h, como un seguimiento o una difusión, se envían como plantilla y Meta los cobra aparte, a céntimos por mensaje.</p>
      </div>
    </section>
  );
}

/* 4 · Cómo empezamos */
export function ComoEmpezamos() {
  const pasos = [
    ["Acuerdo de confidencialidad", "Lo firmamos antes de conectar cualquier cuenta."],
    ["Demo en directo", "En 30 minutos vemos tu caso y te enseñamos la automatización con los datos de tu negocio."],
    ["Prueba en un solo proceso", "La dejamos funcionando en una parte de tu negocio, con clientes reales, para que veas el resultado antes de decidir. Sin coste."],
    ["Implementación completa", "Si te convence, la ampliamos al resto. Antes de empezar tienes el presupuesto cerrado y por escrito."],
  ];
  return (
    <section className="pp pp-gris" id="empezar">
      <div className="pp-in">
        <p className="pp-eyebrow">Cómo empezamos</p>
        <h2 className="pp-h2">Primero lo pruebas. Después decides.</h2>
        <Foto src="/fotos/empezar.jpg" alt="Reunión de trabajo con un cliente" />
        <div className="pp-grid4">
          {pasos.map(([t, d], n) => (
            <article key={t} className="pp-card pp-card-blanco"><span className="pp-num">{n + 1}</span><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
        <div className="pp-cta-fila">
          <a href={CITA} target="_blank" rel="noopener noreferrer" className="pp-btn"><CalendarCheck size={16} /> Agendar cita y demo</a>
          <a href="https://wa.me/34696660598" target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-claro"><MessageCircle size={16} /> Escribir por WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

/* 5 · Confidencialidad */
export function Confidencialidad() {
  return (
    <section className="pp pp-blanco" id="confidencialidad">
      <div className="pp-in">
        <p className="pp-eyebrow">Confidencialidad y respaldo</p>
        <h2 className="pp-h2">Tus clientes, tus precios y tus conversaciones son tuyos. Y queda por escrito.</h2>
        <Foto src="/fotos/confid.jpg" alt="Portátil con código en pantalla" />
        <p className="pp-lead">Para implementar necesitamos acceso a información sensible. Antes de tocar nada, firmamos un acuerdo de confidencialidad que la protege.</p>
        <div className="pp-grid2">
          <article className="pp-card pp-card-crema"><span className="pp-ic"><FileSignature size={20} /></span><h3>Qué garantiza el acuerdo</h3>
            <ul><li>Se firma <strong>antes</strong> de conectar cualquier cuenta, incluso para la prueba.</li><li>La información de clientes, precios, proveedores y conversaciones no se comparte ni se usa para ningún otro fin.</li><li>Aplica a todo el equipo que participe y sigue vigente al terminar el trabajo.</li></ul></article>
          <article className="pp-card pp-card-crema"><span className="pp-ic"><KeyRound size={20} /></span><h3>Cómo se cuidan los accesos</h3>
            <ul><li>Las cuentas y los datos son tuyos.</li><li>Tú tienes usuario administrador y ves todo.</li><li>Nuestro acceso es con usuario propio y lo puedes quitar cuando quieras.</li><li>Las cuentas de WhatsApp, Instagram y Facebook siguen a tu nombre.</li></ul></article>
        </div>
        <div className="pp-cierre"><ShieldCheck size={22} /><p><strong>Construimos tu automatización.</strong> <em>Y nos quedamos.</em></p></div>
      </div>
    </section>
  );
}
