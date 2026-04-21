import { MapPin, Bus, Heart, Phone } from "lucide-react";
import diorama from "@/assets/diorama.png";

const FLEET = [
  { name: "Hiace", desc: "Nyaman & Privat", capacity: "14 Seat" },
  { name: "Elf Long", desc: "Hemat untuk Grup", capacity: "19 Seat" },
  { name: "Medium Bus", desc: "Liburan Keluarga Besar", capacity: "31 Seat" },
  { name: "Big Bus", desc: "Tour Komunitas", capacity: "59 Seat" },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28 sm:pt-32">
      {/* Gradient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-6">
          {/* Main glass panel */}
          <div className="glass-strong relative overflow-hidden rounded-[2rem] p-6 sm:rounded-[2.5rem] sm:p-10">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gold/30 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-primary/30 blur-3xl" />

            <div className="relative">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary backdrop-blur-md">
                <Heart className="h-3 w-3 fill-primary" /> Ramadan Edition 2025
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                NGABUBURIT
                <span className="block text-gradient text-stroke-sky">
                  Go to YOGYAKARTA
                </span>
                <span className="block text-2xl font-semibold text-foreground/80 sm:text-3xl lg:text-4xl">
                  & Central Java
                </span>
              </h1>

              <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Tujuan Wisata
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {["Pantai Sepanjang", "Malioboro", "Candi Prambanan"].map((d) => (
                      <li
                        key={d}
                        className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-foreground"
                      >
                        <MapPin className="h-3 w-3 text-primary" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <img
                  src={diorama}
                  alt="Miniatur diorama bus & candi"
                  className="hidden h-32 w-32 animate-float object-contain drop-shadow-[0_15px_25px_rgba(59,130,246,0.3)] sm:block"
                  width={768}
                  height={768}
                />
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="glass-tint inline-flex items-center gap-3 rounded-2xl px-4 py-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Harga Start From
                  </span>
                  <span className="font-display text-2xl font-extrabold text-gradient">
                    100K
                  </span>
                </div>

                <a
                  href="https://wa.me/6281234567890?text=Halo%20Dua%20Saudara%2C%20saya%20ingin%20booking%20tour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-sky-deep px-6 py-4 font-display text-sm font-extrabold uppercase tracking-wider text-primary-foreground shadow-xl animate-heartbeat"
                  style={{ animation: "heartbeat 1.8s ease-in-out infinite" }}
                >
                  <Phone className="h-4 w-4" />
                  BOOK NOW / Custom Trip
                </a>
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                💬 <span className="font-semibold text-primary">Tanya-tanya dulu yuk</span> — konsultasi gratis via WhatsApp
              </p>
            </div>
          </div>

          {/* Fleet visualization */}
          <div className="glass relative overflow-hidden rounded-[2rem] p-5 sm:rounded-[2.5rem] sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Sewa Armada Pariwisata
                </div>
                <div className="font-display text-lg font-bold text-foreground">
                  Pilih Armadamu
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                ● Ready
              </span>
            </div>

            <div className="space-y-3">
              {FLEET.map((v, i) => (
                <div
                  key={v.name}
                  className="glass-tint flex items-center gap-3 rounded-2xl p-3 transition-transform hover:translate-x-1"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/80 to-sky-deep text-white shadow-md"
                    style={{ transform: `scale(${0.85 + i * 0.06})` }}
                  >
                    <Bus className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-sm font-bold text-foreground">
                      {v.name}
                    </div>
                    <div className="text-[11px] text-muted-foreground">{v.desc}</div>
                  </div>
                  <div className="rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-bold text-primary">
                    {v.capacity}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
