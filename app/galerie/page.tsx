import GalleryClient from "@/components/GalleryClient";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Kunstwerken | IH Studio",
  description: "Bekijk het Kunstwerken van Ilse Hoekstra — aquarel, acryl, pastel en meer.",
};

export default async function Galerie() {
  const artworks = await prisma.artwork.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  return (
    <main>
      <section className="bg-neutral-cream py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-5xl font-bold font-serif mb-4">Kunstwerken</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Ontdek kunstwerken in aquarel, acryl, pastel, prints en gemengde technieken.
            Filter op categorie of zoek op titel.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-black">
          <GalleryClient
            artworks={artworks}
            categories={categories.map((c) => c.name)}
          />
        </div>
      </section>
    </main>
  );
}
