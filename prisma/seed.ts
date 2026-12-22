import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";
import bcrypt from "bcryptjs";

const adapter = new PrismaMariaDb({
  host: process.env.DB_HOST ?? "localhost",
  user: process.env.DB_USER ?? "root",
  password: process.env.DB_PASS ?? "",
  database: process.env.DB_NAME ?? "artvista",
  port: Number(process.env.DB_PORT ?? 3306),
  allowPublicKeyRetrieval: true,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.workshopRegistration.deleteMany();
  await prisma.contactRequest.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.artwork.deleteMany();
  await prisma.workshop.deleteMany();
  await prisma.news.deleteMany();
  await prisma.category.deleteMany();
  await prisma.artistProfile.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.create({
    data: {
      email: "admin@artvista.nl",
      username: "admin",
      password: adminPassword,
      role: "admin",
    },
  });

  const categories = await Promise.all([
    prisma.category.create({ data: { name: "Aquarel", description: "Waterverf werken" } }),
    prisma.category.create({ data: { name: "Acryl", description: "Acryl schilderijen" } }),
    prisma.category.create({ data: { name: "Pastel", description: "Pastel technieken" } }),
    prisma.category.create({ data: { name: "Prints", description: "Kunstprints" } }),
    prisma.category.create({ data: { name: "Gemengde technieken", description: "Mixed media" } }),
  ]);

  const [aquarel, acryl, pastel, prints, mixed] = categories;

  const artworks = await Promise.all([
    prisma.artwork.create({
      data: {
        title: "Zonsondergang over de rivier",
        slug: "zonsondergang-over-de-rivier",
        description: "Een prachtige zonsondergang boven het water, geschilderd in warme aquarel tinten.",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        price: 250,
        technique: "Aquarel",
        dimensions: "40x60 cm",
        year: 2025,
        status: "available",
        stock: 1,
        featured: true,
        categoryId: aquarel.id,
      },
    }),
    prisma.artwork.create({
      data: {
        title: "Abstract expressie",
        slug: "abstract-expressie",
        description: "Modern abstract kunstwerk met dynamische acryl lagen.",
        imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
        price: 350,
        technique: "Acryl",
        dimensions: "50x70 cm",
        year: 2024,
        status: "available",
        stock: 1,
        featured: true,
        categoryId: acryl.id,
      },
    }),
    prisma.artwork.create({
      data: {
        title: "Pastel portret",
        slug: "pastel-portret",
        description: "Intiem portret in zachte pastelkleuren.",
        imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800",
        price: 280,
        technique: "Pastel",
        dimensions: "30x40 cm",
        year: 2025,
        status: "reserved",
        stock: 1,
        featured: true,
        categoryId: pastel.id,
      },
    }),
    prisma.artwork.create({
      data: {
        title: "Stad in zwart-wit",
        slug: "stad-in-zwart-wit",
        description: "Limited edition kunstprint van de stad.",
        imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800",
        price: 95,
        technique: "Print",
        dimensions: "30x45 cm",
        year: 2024,
        status: "available",
        stock: 25,
        featured: false,
        categoryId: prints.id,
      },
    }),
    prisma.artwork.create({
      data: {
        title: "Gemengde media landschap",
        slug: "gemengde-media-landschap",
        description: "Landschap met collage en acryl elementen.",
        imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800",
        price: 420,
        technique: "Gemengde technieken",
        dimensions: "60x80 cm",
        year: 2025,
        status: "sold",
        stock: 0,
        featured: false,
        categoryId: mixed.id,
      },
    }),
  ]);

  const workshops = await Promise.all([
    prisma.workshop.create({
      data: {
        title: "Aquarel Basis",
        description: "Leer de fundamentele technieken van aquarel schilderen in een rustige studio-omgeving.",
        date: new Date("2026-07-15"),
        time: "14:00",
        location: "IH Studio, Maassluis",
        maxParticipants: 15,
        price: 45,
        imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800",
      },
    }),
    prisma.workshop.create({
      data: {
        title: "Acryl Avontuur",
        description: "Verken geavanceerde acryl technieken en expressieve stijlen.",
        date: new Date("2026-07-22"),
        time: "18:00",
        location: "IH Studio, Maassluis",
        maxParticipants: 12,
        price: 55,
        imageUrl: "https://images.unsplash.com/photo-1460661419341-ecc99c86e2a2?w=800",
      },
    }),
    prisma.workshop.create({
      data: {
        title: "Pastel Masterclass",
        description: "Ontdek de kunst van pastel schilderen in detail.",
        date: new Date("2026-08-05"),
        time: "10:00",
        location: "IH Studio, Maassluis",
        maxParticipants: 10,
        price: 65,
        imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800",
      },
    }),
  ]);

  await Promise.all([
    prisma.news.create({
      data: {
        title: "Expositie in Kunsthal Rotterdam",
        slug: "expositie-kunsthal-rotterdam",
        content:
          "Ik ben verheugd te delen dat mijn werk deel uitmaakt van een gezamenlijke expositie in Kunsthal Rotterdam. Kom langs en ontdek mijn nieuwste collectie.",
        category: "expositie",
        date: new Date("2026-06-20"),
        imageUrl: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800",
        published: true,
      },
    }),
    prisma.news.create({
      data: {
        title: "Nieuwe workshopserie aangekondigd",
        slug: "nieuwe-workshopserie",
        content:
          "Deze zomer start ik een nieuwe reeks workshops voor beginners en gevorderden. Reserveer snel je plek.",
        category: "nieuws",
        date: new Date("2026-06-10"),
        imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800",
        published: true,
      },
    }),
    prisma.news.create({
      data: {
        title: "Studio Open Dag",
        slug: "studio-open-dag",
        content:
          "Bezoek mijn studio en ontdek mijn creatieve proces. Gratis toegang, workshops en demonstraties.",
        category: "expositie",
        date: new Date("2026-05-15"),
        imageUrl: "https://images.unsplash.com/photo-1460661419341-ecc99c86e2a2?w=800",
        published: true,
      },
    }),
  ]);

  await prisma.artistProfile.create({
    data: {
      name: "Ilse Hoekstra",
      biography:
        "Ilse Hoekstra is een hedendaagse kunstenaar uit Maassluis. Haar werk combineert traditionele technieken met moderne expressie. Met meer dan 15 jaar ervaring exposeert ze regelmatig in Nederland en België.",
      artistStatement:
        "Kunst is voor mij een manier om de wereld te observeren en emotie te vertalen naar kleur en vorm. Elk werk is een moment van stilte en reflectie.",
      cv: "2010 — Start professionele kunstpraktijk\n2015 — Eerste solo-expositie Maassluis\n2020 — Collectie in Kunsthal Rotterdam\n2024 — Workshopprogramma IH Studio",
      inspiration:
        "Natuur, licht en de Nederlandse landschappen vormen de basis van mijn inspiratie. Ik word geïnspireerd door de veranderingen van seizoenen en het spel van licht op water.",
      workProcess:
        "Ik begin met observatie en schetsen, gevolgd door lagen van kleur. Mijn proces is intuïtief maar gedisciplineerd — elk werk groeit organisch.",
      photoUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600",
      location: "Maassluis, Nederland",
      email: "info@ihstudio.nl",
      phone: "+31 6 12345678",
    },
  });

  console.log("Database seed completed ✅");
  console.log(`Admin login: admin@artvista.nl / admin123`);
  console.log(`Artworks: ${artworks.length}, Workshops: ${workshops.length}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
