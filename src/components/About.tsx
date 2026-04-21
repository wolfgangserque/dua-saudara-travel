import { Award, HeartHandshake, MapPinned, Users } from "lucide-react";

const STATS = [
  { icon: Users, value: "10K+", label: "Tamu Bahagia" },
  { icon: MapPinned, value: "50+", label: "Destinasi" },
  { icon: Award, value: "8 Th", label: "Pengalaman" },
  { icon: HeartHandshake, value: "100%", label: "Trusted" },
];

export function About() {
  return (
    <section id="about" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="glass-strong relative overflow-hidden rounded-[2rem] p-6 sm:rounded-[2.5rem] sm:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
                💙 About Us
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                Lebih dari sekadar tour, <br />
                <span className="text-gradient">kami teman perjalananmu</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <strong className="text-foreground">Dua Saudara Tour & Travel</strong>{" "}
                adalah penyedia jasa wisata terpercaya di Jawa Tengah & Yogyakarta.
                Berakar dari semangat persaudaraan, kami percaya setiap perjalanan
                harus terasa hangat seperti pulang ke rumah.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Dengan armada lengkap, tour leader berpengalaman, dan jaringan lokal
                yang kuat, kami siap mengantarmu menjelajahi keindahan Jogja, Solo,
                Magelang, dan seluruh Central Java.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {STATS.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="glass-tint rounded-2xl p-5 text-center"
                  >
                    <Icon className="mx-auto mb-2 h-6 w-6 text-primary" />
                    <div className="font-display text-2xl font-extrabold text-gradient sm:text-3xl">
                      {s.value}
                    </div>
                    <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
