import { useState } from "react";
import { Heart, X, ChevronLeft, ChevronRight } from "lucide-react";

const PHOTOS = [
  {
    url: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80",
    caption: "Pasangan di depan Air Terjun Tumpak Sewu",
  },
  {
    url: "https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1200&q=80",
    caption: "Sahabat tertawa di puncak gunung",
  },
  {
    url: "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=1200&q=80",
    caption: "Keluarga menjelajahi Candi Borobudur",
  },
  {
    url: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1200&q=80",
    caption: "Sunrise di Bukit Punthuk Setumbu",
  },
  {
    url: "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=1200&q=80",
    caption: "Suasana hangat Malioboro malam hari",
  },
  {
    url: "https://images.unsplash.com/photo-1601000938259-9e92002320b2?auto=format&fit=crop&w=1200&q=80",
    caption: "Komunitas seru di Pantai Sepanjang",
  },
  {
    url: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80",
    caption: "Tarian tradisional Jawa Tengah",
  },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const [liked, setLiked] = useState<Set<number>>(new Set());

  const toggleLike = (i: number) => {
    setLiked((prev) => {
      const n = new Set(prev);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  };

  const next = () => setActive((a) => (a === null ? null : (a + 1) % PHOTOS.length));
  const prev = () =>
    setActive((a) => (a === null ? null : (a - 1 + PHOTOS.length) % PHOTOS.length));

  return (
    <section id="gallery" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gold-foreground">
            📸 Momen Berharga
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Senyum Mereka, <span className="text-gradient">Cerita Kami</span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Galeri perjalanan penuh tawa dan kenangan dari sahabat-sahabat Dua Saudara.
          </p>
        </div>

        <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 [scrollbar-width:thin]">
          <div className="flex gap-4">
            {PHOTOS.map((photo, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="glass group relative h-72 w-56 shrink-0 overflow-hidden rounded-[1.75rem] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl sm:h-96 sm:w-72"
                style={{ transform: `rotate(${i % 2 === 0 ? "-1.5deg" : "1.5deg"})` }}
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 text-left">
                  <p className="text-xs font-semibold text-white drop-shadow-md">
                    {photo.caption}
                  </p>
                </div>
                {liked.has(i) && (
                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 backdrop-blur-md">
                    <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          ← Geser untuk melihat lebih banyak →
        </p>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-sky-deep/40 backdrop-blur-xl"
            onClick={() => setActive(null)}
          />
          <div className="glass-strong relative z-10 w-full max-w-3xl overflow-hidden rounded-[2rem]">
            <div className="relative">
              <img
                src={PHOTOS[active].url}
                alt={PHOTOS[active].caption}
                className="h-[60vh] w-full object-cover"
              />
              <button
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 shadow-lg backdrop-blur-md transition-transform hover:scale-110"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow-lg backdrop-blur-md transition-transform hover:scale-110"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow-lg backdrop-blur-md transition-transform hover:scale-110"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-4 p-5">
              <p className="text-sm font-semibold text-foreground">
                {PHOTOS[active].caption}
              </p>
              <button
                onClick={() => toggleLike(active)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  liked.has(active)
                    ? "bg-red-500/15 text-red-600"
                    : "bg-white/60 text-foreground hover:bg-white"
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${liked.has(active) ? "fill-red-500 text-red-500" : ""}`}
                />
                {liked.has(active) ? "Loved" : "Love"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
