import { prisma } from "@/lib/prisma";
import ShopClient from "@/components/ShopClient";

export const metadata = {
  title: "Webshop | IH Studio",
  description: "Koop kunstwerken online van Ilse Hoekstra.",
};

export default async function Shop() {
  const artworks = await prisma.artwork.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main>
      <section className="bg-neutral-cream py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-5xl font-bold text-primary-900 font-serif mb-4">Webshop</h1>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            Kies kunstwerken en bestel veilig online. binnenkort beschikbaar.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 text-black">
        <div className="mx-auto max-w-7xl text-black">
          <ShopClient artworks={artworks} />
        </div>
      </section>
    </main>
  );
}
