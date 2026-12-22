import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await prisma.artistProfile.findFirst();
  return NextResponse.json(profile);
}

export async function PUT(req: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const existing = await prisma.artistProfile.findFirst();

  const data = {
    name: body.name,
    biography: body.biography,
    artistStatement: body.artistStatement,
    cv: body.cv,
    inspiration: body.inspiration,
    workProcess: body.workProcess,
    photoUrl: body.photoUrl || null,
    location: body.location,
    email: body.email,
    phone: body.phone || null,
  };

  const profile = existing
    ? await prisma.artistProfile.update({ where: { id: existing.id }, data })
    : await prisma.artistProfile.create({ data });

  return NextResponse.json(profile);
}
