import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const featured = searchParams.get("featured");
  const slug = searchParams.get("slug");

  if (slug) {
    const artwork = await prisma.artwork.findUnique({
      where: { slug },
      include: { category: true },
    });
    if (!artwork) return NextResponse.json({ error: "Niet gevonden" }, { status: 404 });
    return NextResponse.json(artwork);
  }

  const artworks = await prisma.artwork.findMany({
    where: {
      ...(category ? { category: { name: category } } : {}),
      ...(featured === "true" ? { featured: true } : {}),
      ...(search
        ? {
            OR: [
              { title: { contains: search } },
              { description: { contains: search } },
              { technique: { contains: search } },
            ],
          }
        : {}),
    },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(artworks);
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { title, description, imageUrl, price, categoryName, technique, dimensions, year, status, stock, featured } = body;

  if (!title || !price || !categoryName) {
    return NextResponse.json({ error: "Titel, prijs en categorie zijn verplicht." }, { status: 400 });
  }

  const slug = body.slug || slugify(title);

  const artwork = await prisma.artwork.create({
    data: {
      title,
      slug,
      description: description || null,
      imageUrl: imageUrl || null,
      price: Number(price),
      technique: technique || null,
      dimensions: dimensions || null,
      year: year ? Number(year) : null,
      status: status || "available",
      stock: stock ? Number(stock) : 1,
      featured: featured ?? false,
      category: {
        connectOrCreate: {
          where: { name: categoryName },
          create: { name: categoryName },
        },
      },
    },
    include: { category: true },
  });

  return NextResponse.json(artwork);
}

export async function PATCH(req: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { id, ...rest } = body;

  if (!id) {
    return NextResponse.json({ error: "Artwork id is verplicht." }, { status: 400 });
  }

  const data: Record<string, unknown> = {};
  if (rest.title) data.title = rest.title;
  if (rest.slug) data.slug = rest.slug;
  if (rest.description !== undefined) data.description = rest.description;
  if (rest.imageUrl !== undefined) data.imageUrl = rest.imageUrl;
  if (rest.price != null) data.price = Number(rest.price);
  if (rest.technique !== undefined) data.technique = rest.technique;
  if (rest.dimensions !== undefined) data.dimensions = rest.dimensions;
  if (rest.year != null) data.year = Number(rest.year);
  if (rest.status) data.status = rest.status;
  if (rest.stock != null) data.stock = Number(rest.stock);
  if (rest.featured != null) data.featured = rest.featured;
  if (rest.categoryName) {
    data.category = {
      connectOrCreate: {
        where: { name: rest.categoryName },
        create: { name: rest.categoryName },
      },
    };
  }

  const artwork = await prisma.artwork.update({
    where: { id: Number(id) },
    data,
    include: { category: true },
  });

  return NextResponse.json(artwork);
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
    return NextResponse.json({ error: "Artwork id is verplicht." }, { status: 400 });
  }

  await prisma.artwork.delete({ where: { id: Number(id) } });
  return NextResponse.json({ success: true });
}
