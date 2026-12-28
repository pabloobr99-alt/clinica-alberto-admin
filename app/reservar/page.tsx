import Link from "next/link";
import { createClient } from "@/app/lib/supabase/server";
import { obtenerSupabasePrivado } from "@/app/lib/google-calendar-security";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };

const googleBookingUrl = "https://calendar.app.google/J3gMbwG2ZRZr3La96";

export default async function ReservarPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const cuentaConfirmada = Boolean(user?.email && user.email_confirmed_at);
  let ficha = false;
  let errorFicha = false;

  if (cuentaConfirmada && user) {
    try {
      const { data, error } = await obtenerSupabasePrivado()
        .from("pacientes").select("id").eq("auth_user_id", user.id).maybeSingle();
      if (error) throw error;
      ficha = Boolean(data);
    } catch {
      errorFicha = true;
    }
  }

  return (
    <main className="reserva-v2">
      <header className="reserva-v2__header">
        <Link href="/" className="reserva-v2__brand">
          <img src="/logo-alberto.png" alt="Alberto Matamoros" />
          <span><strong>Alberto Matamoros</strong><small>Terapias Naturales y Equilibrio</small></span>
        </Link>
        <Link href="/" className="reserva-v2__back">← Volver</Link>
      </header>
      <section className="reserva-v2__layout">
        <aside className="reserva-v2__intro">
          <span className="reserva-v2__eyebrow">RESERVA ONLINE</span>
          <h1>Tu momento,<em> a tu ritmo.</em></h1>
          <p className="reserva-v2__lead">Elige el día y la hora directamente en Google Calendar. Allí encontrarás la disponibilidad actual y recibirás la confirmación de tu cita.</p>
        </aside>
        <section className="reserva-v2__card" aria-labelledby="reserva-titulo">
          <div className="reserva-v2__cardhead"><div><span>GOOGLE CALENDAR</span><h2 id="reserva-titulo">Reserva tu cita</h2></div></div>
          {errorFicha ? (
            <div className="reserva-v2__error" role="alert">No hemos podido comprobar tu perfil. Recarga la página para volver a intentarlo.</div>
          ) : !cuentaConfirmada || !ficha ? (
            <div className="reserva-v2__form">
              <p>Inicia sesión o crea tu perfil de cliente para continuar a Google Calendar.</p>
              {cuentaConfirmada && <p>Tu cuenta aún necesita una ficha de cliente. Vuelve a iniciar sesión para completar su vinculación.</p>}
              <Link href="/paciente/login?next=/reservar" className="reserva-v2__submit">Iniciar sesión →</Link>
              <Link href="/paciente/registro?next=/reservar">Crear mi perfil →</Link>
            </div>
          ) : (
            <div className="reserva-v2__form">
              <p>Utiliza en Google Calendar el mismo correo que en tu perfil para que podamos identificar tu cita.</p>
              <p className="break-all font-semibold">{user?.email}</p>
              <a href={googleBookingUrl} className="reserva-v2__submit">Ver horarios en Google Calendar →</a>
              <p>La cita quedará reservada cuando completes la confirmación en Google Calendar.</p>
              <Link href="/paciente">Volver a mi área de cliente</Link>
            </div>
          )}
        </section>
      </section>
      <footer className="reserva-v2__legal"><Link href="/privacidad">Privacidad</Link><Link href="/aviso-legal">Aviso legal</Link><Link href="/cookies">Cookies</Link></footer>
    </main>
  );
}
