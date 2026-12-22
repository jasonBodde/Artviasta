import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const workshops = await prisma.workshop.findMany({
    include: { registrations: true },
    orderBy: { date: "asc" },
  });
  return NextResponse.json(workshops);
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { title, description, date, time, location, maxParticipants, price, imageUrl } = body;

  if (!title || !date || !price) {
    return NextResponse.json({ error: "Titel, datum en prijs zijn verplicht." }, { status: 400 });
  }

  const workshop = await prisma.workshop.create({
    data: {
      title,
      description: description || null,
      date: new Date(date),
      time: time || null,
      location: location || null,
      maxParticipants: maxParticipants ? Number(maxParticipants) : null,
      price: Number(price),
      imageUrl: imageUrl || null,
    },
  });

  return NextResponse.json(workshop);
}

export async function PATCH(req: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { id, ...rest } = body;

  const data: Record<string, unknown> = {};
  if (rest.title) data.title = rest.title;
  if (rest.description !== undefined) data.description = rest.description;
  if (rest.date) data.date = new Date(rest.date);
  if (rest.time !== undefined) data.time = rest.time;
  if (rest.location !== undefined) data.location = rest.location;
  if (rest.maxParticipants != null) data.maxParticipants = Number(rest.maxParticipants);
  if (rest.price != null) data.price = Number(rest.price);
  if (rest.imageUrl !== undefined) data.imageUrl = rest.imageUrl;

  const workshop = await prisma.workshop.update({
    where: { id: Number(id) },
    data,
  });

  return NextResponse.json(workshop);
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { id } = body;

  if (!id) {
    return NextResponse.json({ error: "Workshop id is verplicht." }, { status: 400 });
  }

  await prisma.workshop.delete({ where: { id: Number(id) } });
  return NextResponse.json({ success: true });
}
