"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const STATUS_MAP: Record<string, { label: string; class: string }> = {
  available: { label: "Beschikbaar", class: "bg-green-100 text-green-800" },
  sold: { label: "Verkocht", class: "bg-red-100 text-red-800" },
  reserved: { label: "Gereserveerd", class: "bg-yellow-100 text-yellow-800" },
};

interface ArtworkCardProps {
  title: string;
  technique: string;
  size?: string;
  status?: string;
  imageUrl?: string;
  price?: number;
  description?: string;
  year?: number;
  slug?: string;
  ctaLabel?: string;
  ctaHref?: string;
  index?: number;
  masonry?: boolean;
  onAddToCart?: () => void;
}

export default function ArtworkCard({
  title,
  technique,
  size,
  status = "available",
  imageUrl,
  price,
  description,
  year,
  slug,
  ctaLabel,
  ctaHref,
  index = 0,
  masonry = false,
  onAddToCart,
}: ArtworkCardProps) {
  const statusInfo = STATUS_MAP[status] ?? STATUS_MAP.available;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group break-inside-avoid mb-6"
    >
      <div className="rounded-2xl bg-white shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-primary-100">
        <Link href={slug ? `/galerie/${slug}` : "/galerie"} className="block">
          {imageUrl ? (
            <div className={`relative w-full ${masonry ? "min-h-[200px]" : "h-72"}`}>
              <Image
                src={imageUrl}
                alt={title}
                width={800}
                height={600}
                className={`w-full ${masonry ? "h-auto" : "h-72 object-cover"} group-hover:scale-[1.02] transition-transform duration-500`}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ) : (
            <div className="flex h-72 items-center justify-center bg-gradient-to-br from-primary-100 to-accent-100 text-6xl">
              🎨
            </div>
          )}
        </Link>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Link href={slug ? `/galerie/${slug}` : "/galerie"}>
                <h3 className="text-lg font-semibold text-primary-900 font-serif group-hover:text-accent-600 transition-colors">
                  {title}
                </h3>
              </Link>
              <p className="text-sm text-primary-600 mt-1">{technique}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusInfo.class}`}>
              {statusInfo.label}
            </span>
          </div>

          {description && (
            <p className="mt-3 text-sm text-primary-600 line-clamp-2">{description}</p>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            {typeof price === "number" ? (
              <span className="text-lg font-bold text-primary-900">€{price.toFixed(2)}</span>
            ) : (
              <span className="text-sm text-primary-500">Prijs op aanvraag</span>
            )}

            <div className="flex gap-2">
              {onAddToCart && status === "available" && (
                <button
                  onClick={onAddToCart}
                  className="rounded-full bg-accent-600 px-4 py-2 text-sm font-semibold text-white hover:bg-accent-700 transition-colors"
                >
                  In winkelwagen
                </button>
              )}
              {ctaLabel && ctaHref && (
                <Link
                  href={ctaHref}
                  className="rounded-full border border-primary-300 px-4 py-2 text-sm font-semibold text-primary-900 hover:bg-primary-50 transition-colors"
                >
                  {ctaLabel}
                </Link>
              )}
            </div>
          </div>

          {(size || year) && (
            <p className="mt-3 text-xs text-primary-500">
              {size && `Formaat: ${size}`}
              {size && year && " · "}
              {year && `Jaar: ${year}`}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
