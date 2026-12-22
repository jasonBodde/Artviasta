import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");
  const admin = searchParams.get("admin");

  if (admin === "true") {
    try {
      await requireAdmin();
    } catch {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const all = await prisma.news.findMany({ orderBy: { date: "desc" } });
    return NextResponse.json(all);
  }

  if (slug) {
    const item = await prisma.news.findUnique({ where: { slug } });
    if (!item) return NextResponse.json({ error: "Niet gevonden" }, { status: 404 });
    return NextResponse.json(item);
  }

  const news = await prisma.news.findMany({
    where: { published: true },
    orderBy: { date: "desc" },
  });

  return NextResponse.json(news);
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { title, content, date, imageUrl, category, published } = body;

  if (!title || !content) {
    return NextResponse.json({ error: "Titel en inhoud zijn verplicht." }, { status: 400 });
  }

  const slug = body.slug || slugify(title);

  const newsItem = await prisma.news.create({
    data: {
      title,
      slug,
      content,
      date: date ? new Date(date) : new Date(),
      imageUrl: imageUrl || null,
      category: category || "nieuws",
      published: published ?? true,
    },
  });

  return NextResponse.json(newsItem);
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
  if (rest.slug) data.slug = rest.slug;
  if (rest.content) data.content = rest.content;
  if (rest.imageUrl !== undefined) data.imageUrl = rest.imageUrl;
  if (rest.category) data.category = rest.category;
  if (rest.published != null) data.published = rest.published;
  if (rest.date) data.date = new Date(rest.date);

  const newsItem = await prisma.news.update({
    where: { id: Number(id) },
    data,
  });

  return NextResponse.json(newsItem);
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
    return NextResponse.json({ error: "News item id is verplicht." }, { status: 400 });
  }

  await prisma.news.delete({ where: { id: Number(id) } });
  return NextResponse.json({ success: true });
}
