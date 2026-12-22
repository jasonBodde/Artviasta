import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPassword, createSession } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json({ error: "Email en wachtwoord zijn verplicht." }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.password))) {
    return NextResponse.json({ error: "Ongeldige inloggegevens." }, { status: 401 });
  }

  await createSession({
    id: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
  });

  return NextResponse.json({
    success: true,
    user: { email: user.email, username: user.username, role: user.role },
  });
}
