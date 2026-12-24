import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de privacidad | Osteopatía Alberto Matamoros",
  description: "Política de privacidad de Osteopatía Alberto Matamoros.",
};

const sections: [string, string][] = [
  ["1. Responsable del tratamiento", "Alberto Matamoros Montero (Osteopatía Alberto Matamoros / Centro de Osteopatía y Terapias Naturales Alberto Matamoros), con NIF 30252668D y domicilio en C/ Administrador Gutiérrez Anaya 5, oficina 246, 41020 Sevilla. Correo electrónico: albertommtrabajo@gmail.com. Teléfono: 617 257 256. Sitio web: osteopatiaalbertomatamoros.com."],
  ["2. Datos que recogemos", "Recogemos los datos que nos facilitas voluntariamente a través de formularios de anuncios de Meta y TikTok (nombre y teléfono); a través de WhatsApp, cuando inicias la conversación (tu número de teléfono y el contenido de la conversación); y a través de las reservas realizadas con Google Calendar (nombre, correo electrónico o teléfono y fecha y hora de la cita). También tratamos datos técnicos imprescindibles derivados del uso básico de la web, como la dirección IP y el navegador en los registros del servidor. Esta web no utiliza cookies de analítica ni el píxel de Meta o TikTok; en su caso, solo se utilizan cookies técnicas imprescindibles. No recogemos datos de salud a través de los formularios publicitarios ni de esta web."],
  ["3. Finalidad", "Utilizamos tus datos para contactar contigo en relación con tu primera sesión y tu reserva, gestionar y recordar tu cita, atender tus consultas y cumplir las obligaciones legales y de facturación que resulten aplicables. No vendemos ni cedemos tus datos a terceros con fines comerciales."],
  ["4. Base legal", "La base legal del tratamiento es tu consentimiento, que prestas al rellenar un formulario, iniciar una conversación por WhatsApp o realizar una reserva, y que puedes retirar en cualquier momento. Cuando existe una relación de cliente, el tratamiento se basa también en la ejecución de esa relación y en el cumplimiento de obligaciones legales."],
  ["5. Conservación", "Los datos de contactos que no llegan a reservar se conservan durante un máximo de 12 meses desde el último contacto. Los datos de clientes se conservan mientras dure la relación y, después, durante los plazos legalmente exigibles. Las conversaciones de WhatsApp se conservan mientras sean necesarias para las finalidades descritas."],
  ["6. Encargados y destinatarios", "Para prestar nuestros servicios utilizamos las plataformas de Meta Platforms, TikTok, Google y WhatsApp (Meta), que actúan como encargados del tratamiento o destinatarios según el caso. Pueden producirse transferencias internacionales de datos, con las garantías previstas en el Reglamento General de Protección de Datos conforme a las políticas de dichas plataformas. Fuera de estos supuestos y de las obligaciones legales, tus datos no se comunican a terceros."],
  ["7. Tus derechos", "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar tu consentimiento, escribiendo a albertommtrabajo@gmail.com e indicando tu nombre, el derecho que deseas ejercer y un medio de contacto. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es)."],
  ["8. Seguridad", "Aplicamos medidas técnicas y organizativas razonables para proteger tus datos y limitamos el acceso a los mismos."],
  ["9. Menores", "Nuestros servicios y esta web no están dirigidos a menores de 14 años. Si tuviéramos conocimiento de que se han recogido datos de un menor sin el consentimiento de sus padres o tutores, procederemos a eliminarlos."],
  ["10. Cambios en esta política", "La versión vigente de esta política será la publicada en esta página, con indicación de su fecha de última actualización."],
];

export default function PrivacidadPage() {
  return (
    <main style={{ background: "#f7f3ec", color: "#2b2b2b", minHeight: "100vh", padding: "64px 24px 32px", lineHeight: 1.7 }}>
      <article style={{ maxWidth: 860, margin: "0 auto" }}>
        <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 500, fontSize: "clamp(2rem, 5vw, 3rem)", margin: "0 0 8px" }}>Política de privacidad</h1>
        <p style={{ color: "#6b6257", marginTop: 0 }}>Última actualización: 24 de diciembre de 2026.</p>
        {sections.map(([title, body]) => (
          <section key={title}>
            <h2 style={{ fontFamily: "Georgia, serif", fontWeight: 500, fontSize: "1.35rem", margin: "32px 0 8px" }}>{title}</h2>
            <p style={{ margin: 0 }}>{body}</p>
          </section>
        ))}
        <footer style={{ borderTop: "1px solid #ddd3c4", marginTop: 56, paddingTop: 20, fontSize: "0.9rem", color: "#6b6257", display: "flex", flexWrap: "wrap", gap: "8px 20px", justifyContent: "space-between" }}>
          <span>© 2026 Alberto Matamoros — Osteopatía y Terapias Naturales</span>
          <span>
            <Link href="/privacidad" style={{ color: "inherit" }}>Política de privacidad</Link>
            {" · "}
            <Link href="/aviso-legal" style={{ color: "inherit" }}>Aviso legal</Link>
          </span>
        </footer>
      </article>
    </main>
  );
}
