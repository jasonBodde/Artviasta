import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Nieuws & Exposities | IH Studio",
};

const CATEGORY_LABELS: Record<string, string> = {
  nieuws: "Nieuws",
  expositie: "Expositie",
  blog: "Blog",
};

export default async function NieuwsPage() {
  const newsItems = await prisma.news.findMany({
    where: { published: true },
    orderBy: { date: "desc" },
  });

  return (
    <main>
      <section className="bg-neutral-cream py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-5xl font-bold text-primary-900 font-serif">Nieuws & Exposities</h1>
          <p className="mt-4 text-lg text-primary-600">Updates over exposities, workshops en het atelier</p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-8 md:grid-cols-2 lg:grid-cols-3 text-black">
          {newsItems.map((item) => (
            <Link
              key={item.id}
              href={`/nieuws/${item.slug}`}
              className="group rounded-2xl bg-white border border-primary-100 shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              {item.imageUrl && (
                <div className="relative h-48">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="400px"
                  />
                </div>
              )}
              <div className="p-6">
                <p className="text-xs font-semibold text-accent-600 uppercase tracking-wider">
                  {CATEGORY_LABELS[item.category] ?? item.category} ·{" "}
                  {new Date(item.date).toLocaleDateString("nl-NL", { month: "long", year: "numeric" })}
                </p>
                <h2 className="mt-2 text-xl font-bold font-serif text-primary-900 group-hover:text-accent-600 transition-colors">
                  {item.title}
                </h2>
                <p className="mt-3 text-primary-600 text-sm line-clamp-3">{item.content}</p>
              </div>
            </Link>
          ))}
        </div>

        {newsItems.length === 0 && (
          <p className="text-center text-primary-600 py-12">Nog geen nieuwsberichten.</p>
        )}
      </section>
    </main>
  );
}
