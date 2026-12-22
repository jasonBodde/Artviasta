"use client";

export default function ShareButtons({ title, url }: { title: string; url: string }) {
  const fullUrl = typeof window !== "undefined" ? `${window.location.origin}${url}` : url;

  const share = async (platform: string) => {
    const encoded = encodeURIComponent(fullUrl);
    const text = encodeURIComponent(title);
    const links: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`,
      twitter: `https://twitter.com/intent/tweet?url=${encoded}&text=${text}`,
      pinterest: `https://pinterest.com/pin/create/button/?url=${encoded}&description=${text}`,
    };
    if (links[platform]) window.open(links[platform], "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mt-8">
      <p className="text-sm font-semibold text-primary-900 mb-3">Deel dit werk</p>
      <div className="flex gap-2">
        {["facebook", "twitter", "pinterest"].map((p) => (
          <button
            key={p}
            onClick={() => share(p)}
            className="px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-medium hover:bg-primary-200 transition-colors capitalize"
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
