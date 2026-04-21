import { Sparkles, Gift, Clock } from "lucide-react";

const PROMOS = [
  {
    title: "Ngabuburit Hemat",
    discount: "30%",
    desc: "Promo Ramadan untuk paket tour sore + buka puasa bersama.",
    expire: "Hingga 30 Maret",
    color: "from-orange-400 to-red-500",
  },
  {
    title: "Family Combo",
    discount: "Buy 4 Get 1",
    desc: "Bawa keluargamu — anggota ke-5 gratis untuk semua paket.",
    expire: "Setiap Weekend",
    color: "from-primary to-sky-deep",
  },
  {
    title: "Komunitas Seru",
    discount: "Free Doc",
    desc: "Booking minimal 20 orang dapat dokumentasi profesional gratis.",
    expire: "Sepanjang Tahun",
    color: "from-emerald-400 to-teal-600",
  },
];

export function Promo() {
  return (
    <section id="promo" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gold-foreground">
            <Sparkles className="h-3 w-3" /> Promo Aktif
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Penawaran <span className="text-gradient">Spesial Hari Ini</span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {PROMOS.map((p) => (
            <div
              key={p.title}
              className="glass-strong group relative overflow-hidden rounded-[2rem] p-6 transition-all hover:-translate-y-2 hover:shadow-2xl"
            >
              <div
                className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${p.color} opacity-30 blur-2xl transition-opacity group-hover:opacity-50`}
              />
              <Gift className="mb-4 h-8 w-8 text-primary" />
              <div
                className={`mb-3 inline-block bg-gradient-to-r ${p.color} bg-clip-text font-display text-4xl font-extrabold text-transparent`}
              >
                {p.discount}
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.desc}
              </p>
              <div className="mt-5 flex items-center gap-2 border-t border-border/60 pt-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                <Clock className="h-3 w-3" /> {p.expire}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
