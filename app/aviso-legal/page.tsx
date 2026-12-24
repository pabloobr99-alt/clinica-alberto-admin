import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso legal | Osteopatía Alberto Matamoros",
  description: "Aviso legal de Osteopatía Alberto Matamoros.",
};

const sections: [string, string][] = [
  ["1. Titular del sitio web", "En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico, se informa de que el titular de este sitio web es Alberto Matamoros Montero, con nombre comercial Osteopatía Alberto Matamoros / Centro de Osteopatía y Terapias Naturales Alberto Matamoros, NIF 30252668D y domicilio en C/ Administrador Gutiérrez Anaya 5, oficina 246, 41020 Sevilla. Correo electrónico: albertommtrabajo@gmail.com. Teléfono: 617 257 256. Alberto Matamoros Montero ejerce su actividad como autónomo dado de alta; no es un profesional colegiado."],
  ["2. Objeto", "Este sitio web tiene por objeto informar sobre los servicios de osteopatía y terapias naturales orientados al bienestar y al cuidado corporal, así como facilitar el contacto y la reserva de sesiones. La información publicada es de carácter general y no sustituye una valoración personalizada."],
  ["3. Uso del sitio web", "El acceso a este sitio web es gratuito. El usuario se compromete a hacer un uso correcto del mismo y a no emplearlo para fines ilícitos ni de forma que pueda perjudicar al titular o a terceros."],
  ["4. Propiedad intelectual", "Los contenidos de este sitio web pertenecen a su titular o se utilizan con autorización. No está permitida su reproducción o distribución sin autorización previa, salvo para uso personal."],
  ["5. Enlaces a terceros", "Este sitio web puede contener enlaces a plataformas de terceros, como Google, WhatsApp, Instagram, Facebook y TikTok. El titular no es responsable de los contenidos ni de las políticas de dichas plataformas."],
  ["6. Datos personales y cookies", "El tratamiento de datos personales se rige por la Política de privacidad de este sitio web. Esta web no utiliza cookies de analítica ni píxeles publicitarios; en su caso, solo se utilizan cookies técnicas imprescindibles, por lo que no se muestra banner de cookies."],
  ["7. Legislación aplicable", "Este aviso legal se rige por la legislación española. Para cualquier controversia serán competentes los juzgados y tribunales que correspondan conforme a la normativa vigente, sin perjuicio de los derechos que asisten a las personas consumidoras."],
];

export default function AvisoLegalPage() {
  return (
    <main style={{ background: "#f7f3ec", color: "#2b2b2b", minHeight: "100vh", padding: "64px 24px 32px", lineHeight: 1.7 }}>
      <article style={{ maxWidth: 860, margin: "0 auto" }}>
        <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 500, fontSize: "clamp(2rem, 5vw, 3rem)", margin: "0 0 8px" }}>Aviso legal</h1>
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
