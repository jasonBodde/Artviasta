"use client";

import { useState, useMemo } from "react";
import ArtworkCard from "@/components/ArtworkCard";


export interface GalleryArtwork {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  price: number;
  technique: string | null;
  dimensions: string | null;
  year: number | null;
  status: string;
  stock: number;
  category: { name: string };
}

interface GalleryClientProps {
  artworks: GalleryArtwork[];
  categories: string[];
}

export default function GalleryClient({ artworks, categories }: GalleryClientProps) {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");


  const filtered = useMemo(() => {
    return artworks.filter((a) => {
      const matchCategory = !category || a.category.name === category;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        (a.description?.toLowerCase().includes(q) ?? false) ||
        (a.technique?.toLowerCase().includes(q) ?? false);
      return matchCategory && matchSearch;
    });
  }, [artworks, category, search]);

  return (
    <div>
      <div className="mb-10 flex flex-col sm:flex-row gap-4">
        <input
          type="search"
          placeholder="Zoek kunstwerken..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-full border border-primary-200 px-5 py-3 bg-white focus:outline-none focus:border-accent-600"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-full border border-primary-200 px-5 py-3 bg-white focus:outline-none focus:border-accent-600"
        >
          <option value="">Alle categorieën</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
        {filtered.map((artwork, index) => (
          <ArtworkCard
            key={artwork.id}
            title={artwork.title}
            technique={artwork.technique ?? artwork.category.name}
            size={artwork.dimensions ?? undefined}
            status={artwork.status}
            price={artwork.price}
            description={artwork.description ?? undefined}
            year={artwork.year ?? undefined}
            imageUrl={artwork.imageUrl ?? undefined}
            slug={artwork.slug}
            ctaLabel="Details"
            ctaHref={`/galerie/${artwork.slug}`}
            index={index}
            masonry
            
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-primary-600 py-12">Geen kunstwerken gevonden.</p>
      )}
    </div>
  );
}
