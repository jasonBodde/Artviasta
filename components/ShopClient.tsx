"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";


interface Artwork {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  price: number;
  status: string;
  stock: number;
  category: { name: string };
}

export default function ShopClient({ artworks }: { artworks: Artwork[] }) {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  const categories = [...new Set(artworks.map((a) => a.category.name))];

  const filtered = artworks.filter((a) => {
    const matchCat = !category || a.category.name === category;
    const q = search.toLowerCase();
    const matchSearch =
      !q || a.title.toLowerCase().includes(q) || (a.description?.toLowerCase().includes(q) ?? false);
    return matchCat && matchSearch && a.status !== "sold" && a.stock > 0;
  });

  return (
    <div>
      <div className="mb-10 flex flex-col sm:flex-row gap-4">
        <input
          type="search"
          placeholder="Zoek producten..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-full border border-primary-200 px-5 py-3 bg-white"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-full border border-primary-200 px-5 py-3 bg-white"
        >
          <option value="">Alle categorieën</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((artwork) => (
          <div key={artwork.id} className="rounded-2xl border border-primary-100 bg-white shadow-sm overflow-hidden">
            <Link href={`/shop/${artwork.slug}`}>
              {artwork.imageUrl ? (
                <Image
                  src={artwork.imageUrl}
                  alt={artwork.title}
                  width={600}
                  height={450}
                  className="w-full h-56 object-cover"
                />
              ) : (
                <div className="h-56 bg-primary-100 flex items-center justify-center text-5xl">🎨</div>
              )}
            </Link>
            <div className="p-5">
              <Link href={`/shop/${artwork.slug}`}>
                <h3 className="text-lg font-semibold font-serif text-primary-900 hover:text-accent-600">
                  {artwork.title}
                </h3>
              </Link>
              <p className="text-sm text-primary-600 mt-1">{artwork.category.name}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold">€{artwork.price.toFixed(2)}</span>
                            </div>
          </div>
      
      </div>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-primary-600 py-12">Geen producten beschikbaar.</p>
      )}
    </div>
  );
}
