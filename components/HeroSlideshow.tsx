"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1600",
    title: "Ontdek hedendaagse kunst",
    subtitle: "Portfolio & Webshop van Ilse Hoekstra",
  },
  {
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1600",
    title: "Workshops & Creativiteit",
    subtitle: "Leer schilderen in de studio",
  },
  {
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600",
    title: "Exposities & Nieuws",
    subtitle: "Blijf op de hoogte van het laatste",
  },
];

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative h-[85vh] min-h-[500px] overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-primary-900/50" />
        </div>
      ))}

      <div className="relative z-10 flex h-full items-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl w-full">
          <p className="text-sm uppercase tracking-[0.3em] text-accent-300 mb-4">
            IH Studio — Maassluis
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white font-serif max-w-3xl leading-tight">
            {slide.title}
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-200 max-w-xl">
            {slide.subtitle}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/galerie"
              className="inline-flex items-center justify-center rounded-full bg-accent-600 px-8 py-3 text-base font-semibold text-white hover:bg-accent-700 transition-colors"
            >
              Bekijk portfolio
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-3 text-base font-semibold text-white hover:bg-white hover:text-primary-900 transition-colors"
            >
              Shop kunstwerken
            </Link>
            <Link
              href="/workshops"
              className="inline-flex items-center justify-center rounded-full bg-white/10 backdrop-blur px-8 py-3 text-base font-semibold text-white hover:bg-white/20 transition-colors"
            >
              Bekijk workshops
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === index ? "bg-accent-400 w-8" : "bg-white/50"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
