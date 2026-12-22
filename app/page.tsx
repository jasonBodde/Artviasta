import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import HeroSlideshow from "@/components/HeroSlideshow";
import ArtworkCard from "@/components/ArtworkCard";

export default async function Home() {
  const featured = await prisma.artwork.findMany({
    where: { featured: true },
    include: { category: true },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  const profile = await prisma.artistProfile.findFirst();

  return (
    <main>
      <HeroSlideshow />

      {/* Artist intro */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-cream">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent-700 mb-4">Over de kunstenaar</p>
            <h2 className="text-4xl font-bold text-primary-900 font-serif mb-6">
              {profile?.name ?? "Ilse Hoekstra"}
            </h2>
            <p className="text-lg text-primary-700 leading-relaxed">
              {profile?.biography?.slice(0, 280) ??
                "Hedendaagse kunstenaar uit Maassluis. Schilderijen, workshops en exposities."}
              ...
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-primary-900 px-8 py-3 text-white font-semibold hover:bg-primary-800 transition-colors"
            >
              Lees meer over mij
            </Link>
          </div>
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={profile?.photoUrl ?? "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800"}
              alt={profile?.name ?? "Ilse Hoekstra"}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Featured artworks */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black font-serif">Uitgelichte werken</h2>
            <p className="mt-4 text-black">Een selectie uit de huidige collectie</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 text-black">
            {featured.map((artwork, index) => (
              <ArtworkCard
                key={artwork.id}
                title={artwork.title}
                technique={artwork.technique ?? artwork.category.name}
                size={artwork.dimensions ?? undefined}
                status={artwork.status}
                price={artwork.price}
                imageUrl={artwork.imageUrl ?? undefined}
                year={artwork.year ?? undefined}
                slug={artwork.slug}
                ctaLabel="Bekijk"
                ctaHref={`/galerie/${artwork.slug}`}
                index={index}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/galerie"
              className="inline-flex items-center justify-center rounded-full border-2 border-accent-600 px-8 py-3 text-accent-700 text-black font-semibold hover:bg-accent-50 transition-colors"
            >
              Bekijk volledige portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="bg-primary-900 py-20 px-4 sm:px-6 lg:px-8 text-white">
        <div className="mx-auto max-w-7xl grid gap-8 md:grid-cols-3 text-center">
          {[
            { title: "Portfolio", desc: "Bekijk alle kunstwerken", href: "/galerie" },
            { title: "Webshop", desc: "Bestel veilig online", href: "/shop" },
            { title: "Workshops", desc: "Schrijf je in voor een les", href: "/workshops" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl bg-white/10 p-8 hover:bg-white/20 transition-colors"
            >
              <h3 className="text-2xl font-bold font-serif">{item.title}</h3>
              <p className="mt-3 text-gray-300">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
