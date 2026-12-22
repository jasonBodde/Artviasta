import WorkshopCard from "@/components/WorkshopCard";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Workshops | IH Studio",
  description: "Workshops en cursussen van Ilse Hoekstra in Maassluis.",
};

export default async function Workshops() {
  const workshops = await prisma.workshop.findMany({
    include: { registrations: true },
    orderBy: { date: "asc" },
  });

  return (
    <main>
      <section className="bg-neutral-cream py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-5xl font-bold text-primary-900 font-serif mb-4">Workshops</h1>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            Leer schilderen in kleine groepen. Schrijf direct online in en ontvang een bevestiging per email.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 text-black">
        <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-3 text-black">
          {workshops.map((workshop, index) => (
            <WorkshopCard
              key={workshop.id}
              id={workshop.id}
              title={workshop.title}
              description={workshop.description ?? "Workshop bij IH Studio."}
              date={new Date(workshop.date).toLocaleDateString("nl-NL", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              time={workshop.time}
              location={workshop.location}
              price={`€${workshop.price.toFixed(2)}`}
              maxParticipants={workshop.maxParticipants}
              registrationCount={workshop.registrations.length}
              index={index}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
