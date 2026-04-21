import { MessageCircle, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="glass-strong relative overflow-hidden rounded-[2.5rem] p-6 sm:p-12">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-gold/10" />

          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
                💬 Contact Us
              </div>
              <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
                Tanya-tanya <br />
                <span className="text-gradient">dulu yuk!</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Konsultasikan rencana perjalananmu dengan tim kami. Gratis, ramah,
                dan tanpa tekanan. Kami siap bantu wujudkan trip impianmu.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  { icon: MapPin, text: "Yogyakarta & Central Java" },
                  { icon: Phone, text: "+62 812-3456-7890" },
                  { icon: Mail, text: "halo@duasaudara.id" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.text} className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/70 text-primary backdrop-blur-md">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-semibold text-foreground/80">
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex gap-2">
                {[Instagram, Facebook].map((I, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/70 text-foreground/70 backdrop-blur-md transition-all hover:scale-110 hover:text-primary"
                  >
                    <I className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass rounded-[2rem] p-6 sm:p-8">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                ● Online Sekarang
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-foreground">
                Konsultasi via WhatsApp
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Klik tombol di bawah dan tim kami akan langsung merespon. Cepat,
                ramah, dan langsung dari hati.
              </p>

              <a
                href="https://wa.me/6281234567890?text=Halo%20Dua%20Saudara%2C%20saya%20mau%20tanya-tanya%20dulu"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-4 font-display text-sm font-extrabold uppercase tracking-wider text-white shadow-xl shadow-emerald-500/30 transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-5 w-5" />
                Chat WhatsApp Sekarang
              </a>

              <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                <div className="rounded-xl bg-white/50 p-3">
                  <div className="font-display text-lg font-bold text-foreground">
                    &lt; 5 min
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Response
                  </div>
                </div>
                <div className="rounded-xl bg-white/50 p-3">
                  <div className="font-display text-lg font-bold text-foreground">
                    24/7
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Available
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-4 pb-8 sm:px-6">
      <div className="glass mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 rounded-2xl px-6 py-5 sm:flex-row">
        <div className="text-xs text-muted-foreground">
          © 2025 <span className="font-bold text-foreground">Dua Saudara Tour & Travel</span> — Made with 💙 in Yogyakarta
        </div>
        <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Tour & Travel · Sewa Armada · Custom Trip
        </div>
      </div>
    </footer>
  );
}

export function FloatingWA() {
  return (
    <a
      href="https://wa.me/6281234567890?text=Halo%20Dua%20Saudara"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs font-bold text-white shadow-2xl shadow-emerald-500/40 transition-transform hover:scale-110 sm:bottom-6 sm:right-6"
      style={{ animation: "heartbeat 2s ease-in-out infinite" }}
      aria-label="Chat WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Tanya-tanya dulu yuk</span>
    </a>
  );
}
