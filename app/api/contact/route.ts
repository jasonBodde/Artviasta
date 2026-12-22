import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const requests = await prisma.contactRequest.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(requests);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, subject, message, phone } = body;

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "Vul alle velden in." }, { status: 400 });
  }

  await prisma.contactRequest.create({
    data: {
      name,
      email,
      subject,
      message,
      phone: phone || null,
      status: "unread",
    },
  });

  return NextResponse.json({ success: true });
}

export async function PATCH(req: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { id, status } = body;

  const request = await prisma.contactRequest.update({
    where: { id: Number(id) },
    data: { status },
  });

  return NextResponse.json(request);
}
