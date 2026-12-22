import Image from "next/image";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Over Mij | IH Studio",
  description: "Biografie en artist statement van kunstenaar Ilse Hoekstra.",
};

export default async function AboutPage() {
  const profile = await prisma.artistProfile.findFirst();

  if (!profile) {
    return (
      <main className="py-20 px-4 text-center">
        <p>Profiel wordt binnenkort toegevoegd.</p>
      </main>
    );
  }

  return (
    <main>
      <section className="bg-neutral-cream py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-5xl font-bold text-primary-900 font-serif">Over Mij</h1>
          <p className="mt-4 text-lg text-primary-600">{profile.name} — {profile.location}</p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-xl">
              {profile.photoUrl && (
                <Image
                  src={profile.photoUrl}
                  alt={profile.name}
                  fill
                  className="object-cover"
                  sizes="400px"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-12">
            <article>
              <h2 className="text-2xl font-bold font-serif text-primary-900 mb-4">Biografie</h2>
              <p className="text-primary-700 leading-relaxed whitespace-pre-line">{profile.biography}</p>
            </article>

            <article>
              <h2 className="text-2xl font-bold font-serif text-primary-900 mb-4">Artist Statement</h2>
              <p className="text-primary-700 leading-relaxed whitespace-pre-line">{profile.artistStatement}</p>
            </article>

            <article>
              <h2 className="text-2xl font-bold font-serif text-primary-900 mb-4">CV</h2>
              <p className="text-primary-700 leading-relaxed whitespace-pre-line">{profile.cv}</p>
            </article>

            <article>
              <h2 className="text-2xl font-bold font-serif text-primary-900 mb-4">Inspiratie</h2>
              <p className="text-primary-700 leading-relaxed whitespace-pre-line">{profile.inspiration}</p>
            </article>

            <article>
              <h2 className="text-2xl font-bold font-serif text-primary-900 mb-4">Werkwijze</h2>
              <p className="text-primary-700 leading-relaxed whitespace-pre-line">{profile.workProcess}</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
