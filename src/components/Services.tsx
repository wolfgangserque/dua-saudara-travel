import { Bus, Mountain, Users, Briefcase, Sparkles, Calendar } from "lucide-react";

const SERVICES = [
  { icon: Bus, title: "Sewa Armada", desc: "Hiace, Elf, Medium Bus, Big Bus — semua siap jalan." },
  { icon: Mountain, title: "Paket Adventure", desc: "Pendakian, camping, dan trip alam terbaik Jateng." },
  { icon: Users, title: "Tour Komunitas", desc: "Gathering kantor, sekolah, dan komunitas." },
  { icon: Briefcase, title: "Corporate Trip", desc: "Outing perusahaan dengan layanan profesional." },
  { icon: Sparkles, title: "Honeymoon Package", desc: "Bulan madu romantis di destinasi tersembunyi." },
  { icon: Calendar, title: "Custom Itinerary", desc: "Atur sendiri rute dan jadwal sesuai keinginan." },
];

export function Services() {
  return (
    <section id="service" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
            ⭐ Layanan Kami
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Solusi <span className="text-gradient">Perjalananmu</span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Dari armada nyaman hingga itinerary custom — kami bantu wujudkan
            liburan impianmu di Jawa Tengah & Yogyakarta.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="glass group relative overflow-hidden rounded-[1.75rem] p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-all group-hover:bg-primary/20" />
                <div className="relative">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-sky-deep text-white shadow-lg shadow-primary/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
