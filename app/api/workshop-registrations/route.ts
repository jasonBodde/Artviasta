import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { sendWorkshopConfirmation } from "@/lib/email";

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const registrations = await prisma.workshopRegistration.findMany({
    include: { workshop: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(registrations);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { workshopId, name, email, phone } = body;

  if (!workshopId || !name || !email) {
    return NextResponse.json(
      { error: "Workshop, naam en email zijn verplicht." },
      { status: 400 }
    );
  }

  const workshop = await prisma.workshop.findUnique({
    where: { id: Number(workshopId) },
    include: { registrations: true },
  });

  if (!workshop) {
    return NextResponse.json({ error: "Workshop niet gevonden." }, { status: 404 });
  }

  if (
    workshop.maxParticipants &&
    workshop.registrations.length >= workshop.maxParticipants
  ) {
    return NextResponse.json({ error: "Workshop is vol." }, { status: 400 });
  }

  const registration = await prisma.workshopRegistration.create({
    data: {
      workshopId: workshop.id,
      name,
      email,
      phone: phone || null,
    },
  });

  const dateStr = new Date(workshop.date).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  await sendWorkshopConfirmation(email, workshop.title, dateStr);

  return NextResponse.json({ success: true, registration });
}
