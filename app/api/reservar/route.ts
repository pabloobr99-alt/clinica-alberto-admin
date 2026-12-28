import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Las citas se confirman en Google Calendar. Abre la página de reservas para continuar.", reservaUrl: "/reservar" },
    { status: 410, headers: { "Cache-Control": "no-store" } }
  );
}
