import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await prisma.news.findUnique({ where: { slug } });
  if (!item) return { title: "Artikel niet gevonden" };
  return { title: `${item.title} | IH Studio`, description: item.content.slice(0, 160) };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await prisma.news.findUnique({ where: { slug } });

  if (!item || !item.published) notFound();

  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/nieuws" className="text-accent-600 text-sm font-medium hover:underline">
          ← Terug naar nieuws
        </Link>

        <p className="mt-6 text-sm text-accent-600 uppercase tracking-wider">
          {item.category} · {new Date(item.date).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })}
        </p>

        <h1 className="mt-4 text-4xl font-bold font-serif text-primary-900">{item.title}</h1>

        {item.imageUrl && (
          <div className="relative mt-8 aspect-video rounded-2xl overflow-hidden">
            <Image src={item.imageUrl} alt={item.title} fill className="object-cover" sizes="800px" />
          </div>
        )}

        <div className="mt-8 prose prose-lg text-primary-700 leading-relaxed whitespace-pre-line">
          {item.content}
        </div>
      </div>
    </main>
  );
}
