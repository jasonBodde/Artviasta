import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ShareButtons from "@/components/ShareButtons";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artwork = await prisma.artwork.findUnique({ where: { slug } });
  if (!artwork) return { title: "Product niet gevonden" };
  return { title: `${artwork.title} | Webshop IH Studio` };
}

export default async function ShopProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artwork = await prisma.artwork.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!artwork) notFound();

  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2">
        <div className="rounded-3xl overflow-hidden bg-neutral-cream">
          {artwork.imageUrl && (
            <Image
              src={artwork.imageUrl}
              alt={artwork.title}
              width={900}
              height={700}
              className="w-full h-auto"
            />
          )}
        </div>
        <div>
          <p className="text-sm text-accent-600 uppercase tracking-widest">{artwork.category.name}</p>
          <h1 className="text-4xl font-bold font-serif text-primary-900 mt-2">{artwork.title}</h1>
          <p className="mt-4 text-3xl font-bold">€{artwork.price.toFixed(2)}</p>
          <p className="mt-2 text-sm text-primary-600">
            Voorraad: {artwork.stock} · {artwork.status === "available" ? "Beschikbaar" : artwork.status}
          </p>
          {artwork.description && (
            <p className="mt-6 text-primary-700">{artwork.description}</p>
          )}
         <ShareButtons title={artwork.title} url={`/shop/${artwork.slug}`} />
               </div>
               </div>
    </main>
  );
}
