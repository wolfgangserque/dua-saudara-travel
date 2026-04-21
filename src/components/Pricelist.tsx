import { Bus, Soup, Camera, HeartPulse, ShieldCheck, MapPin } from "lucide-react";

type Pkg = {
  title: string;
  badge: string;
  price: string;
  unit: string;
  image: string;
  includes: { icon: typeof Bus; label: string }[];
  highlights: string[];
};

const PACKAGES: Pkg[] = [
  {
    title: "Paket Ngabuburit",
    badge: "Spesial Ramadan",
    price: "Rp 150K",
    unit: "/orang",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
    includes: [
      { icon: Bus, label: "Transport AC" },
      { icon: Soup, label: "Takjil & Buka" },
      { icon: Camera, label: "Foto Memori" },
      { icon: ShieldCheck, label: "Asuransi" },
    ],
    highlights: ["Pasar Sore Yogya", "Alun-Alun Kidul", "Tour Leader Ramah"],
  },
  {
    title: "Paket Pendakian Gunung",
    badge: "Adventure",
    price: "Rp 450K",
    unit: "/orang",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    includes: [
      { icon: Bus, label: "Antar-Jemput" },
      { icon: Soup, label: "Konsumsi" },
      { icon: HeartPulse, label: "P3K" },
      { icon: ShieldCheck, label: "Guide Bersertifikat" },
    ],
    highlights: ["Sunrise Merapi", "Camping Gear Ready", "Komunitas Hiker"],
  },
  {
    title: "Custom Trip",
    badge: "Fleksibel",
    price: "Mulai 100K",
    unit: "/orang",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80",
    includes: [
      { icon: Bus, label: "Pilih Armada" },
      { icon: MapPin, label: "Bebas Itinerary" },
      { icon: Camera, label: "Dokumentasi" },
      { icon: ShieldCheck, label: "Aman & Nyaman" },
    ],
    highlights: ["Buat Komunitas", "Family Trip", "Konsultasi Gratis"],
  },
];

export function Pricelist() {
  return (
    <section id="pricelist" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
            💎 Pricelist
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Paket Wisata <span className="text-gradient">Pilihan Hati</span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Dari ngabuburit santai sampai pendakian seru — semua dirancang dengan
            penuh cinta untuk pengalaman yang berkesan.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <article
              key={p.title}
              className="glass-strong group relative flex flex-col overflow-hidden rounded-[2rem] transition-transform duration-500 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary backdrop-blur-md">
                  {p.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-foreground">
                  {p.title}
                </h3>

                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-extrabold text-gradient">
                    {p.price}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {p.unit}
                  </span>
                </div>

                <ul className="mt-4 space-y-1.5">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-foreground/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="my-5 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

                <div className="mb-5">
                  <div className="mb-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Paket Includes
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {p.includes.map((it) => {
                      const Icon = it.icon;
                      return (
                        <div
                          key={it.label}
                          className="glass-tint flex flex-col items-center gap-1.5 rounded-xl p-2 text-center"
                          title={it.label}
                        >
                          <Icon className="h-4 w-4 text-primary" />
                          <span className="text-[9px] font-semibold leading-tight text-foreground/70">
                            {it.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto block rounded-2xl bg-gradient-to-r from-primary to-sky-deep px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02]"
                >
                  Pesan Sekarang
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
