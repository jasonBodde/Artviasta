import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ShareButtons from "@/components/ShareButtons";

const STATUS_LABELS: Record<string, string> = {
  available: "Beschikbaar",
  sold: "Verkocht",
  reserved: "Gereserveerd",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artwork = await prisma.artwork.findUnique({ where: { slug } });
  if (!artwork) return { title: "Kunstwerk niet gevonden" };
  return {
    title: `${artwork.title} | IH Studio`,
    description: artwork.description ?? artwork.title,
    openGraph: { images: artwork.imageUrl ? [artwork.imageUrl] : [] },
  };
}

export default async function ArtworkDetailPage({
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
      <div className="mx-auto max-w-6xl">
        <Link href="/galerie" className="text-accent-600 hover:text-accent-700 text-sm font-medium">
          ← Terug naar portfolio
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div className="relative rounded-3xl overflow-hidden bg-neutral-cream">
            {artwork.imageUrl ? (
              <Image
                src={artwork.imageUrl}
                alt={artwork.title}
                width={900}
                height={700}
                className="w-full h-auto"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="flex h-96 items-center justify-center text-8xl">🎨</div>
            )}
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-accent-600">
              {artwork.category.name}
            </p>
            <h1 className="mt-2 text-4xl font-bold text-primary-900 font-serif">{artwork.title}</h1>

            <div className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-full bg-primary-100 px-4 py-1 text-sm font-medium">
                {STATUS_LABELS[artwork.status] ?? artwork.status}
              </span>
              {artwork.year && (
                <span className="rounded-full bg-primary-100 px-4 py-1 text-sm">
                  {artwork.year}
                </span>
              )}
            </div>

            <p className="mt-6 text-3xl font-bold text-primary-900">
              €{artwork.price.toFixed(2)}
            </p>

            {artwork.description && (
              <p className="mt-6 text-primary-700 leading-relaxed">{artwork.description}</p>
            )}

            <dl className="mt-8 grid gap-3 text-sm">
              {artwork.technique && (
                <div className="flex gap-2">
                  <dt className="font-semibold text-primary-900 w-24">Techniek</dt>
                  <dd className="text-primary-600">{artwork.technique}</dd>
                </div>
              )}
              {artwork.dimensions && (
                <div className="flex gap-2">
                  <dt className="font-semibold text-primary-900 w-24">Afmetingen</dt>
                  <dd className="text-primary-600">{artwork.dimensions}</dd>
                </div>
              )}
              <div className="flex gap-2">
                <dt className="font-semibold text-primary-900 w-24">Voorraad</dt>
                <dd className="text-primary-600">{artwork.stock}</dd>
              </div>
            </dl>

              <Link
                href={`/shop/${artwork.slug}`}
                className="inline-flex items-center justify-center rounded-full border-2 border-primary-900 px-8 py-3 font-semibold hover:bg-primary-900 hover:text-white transition-colors"
              >
                Bekijk in webshop
              </Link>
            </div>

            <ShareButtons
              title={artwork.title}
              url={`/galerie/${artwork.slug}`}
            />
          </div>
        </div>
    
    </main>
  );
}
