import { useEffect, useState } from "react";
import { X, Sparkles } from "lucide-react";
import promoFamily from "@/assets/promo-family.jpg";

export function PromoPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("ds_promo_seen");
    if (!seen) {
      const t = setTimeout(() => setOpen(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  const close = () => {
    sessionStorage.setItem("ds_promo_seen", "1");
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-sky-deep/30 backdrop-blur-md"
        onClick={close}
        aria-hidden
      />
      <div
        className="glass-strong relative z-10 w-full max-w-md animate-fade-up overflow-hidden rounded-[2rem] sm:rounded-[3rem]"
        style={{ animation: "fade-up 0.5s ease-out" }}
      >
        <button
          onClick={close}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-foreground shadow-md backdrop-blur-md transition-transform hover:scale-110"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative">
          <div className="overflow-hidden rounded-b-[2rem]">
            <img
              src={promoFamily}
              alt="Keluarga bahagia berfoto di Candi Prambanan saat ngabuburit"
              className="h-56 w-full object-cover sm:h-64"
              width={1024}
              height={1024}
            />
            <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-transparent via-transparent to-white/40 sm:h-64" />
          </div>

          <div className="absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-gold to-orange-400 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gold-foreground shadow-lg">
            ✨ Spesial Ramadan
          </div>
        </div>

        <div className="px-6 pb-7 pt-5 text-center sm:px-8">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
            <Sparkles className="h-3 w-3" /> Promo Terbatas
          </div>
          <h3 className="font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
            <span className="text-gradient">NGABUBURIT HEMAT!</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Promo Ramadan Spesial untuk perjalanan keluarga & komunitasmu di
            Yogyakarta. Cek detailnya di tab Promo.
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
            <button
              onClick={close}
              className="flex-1 rounded-full border border-border bg-white/60 px-5 py-3 text-sm font-semibold text-foreground/80 backdrop-blur-md transition-colors hover:bg-white"
            >
              Nanti saja
            </button>
            <a
              href="#promo"
              onClick={close}
              className="flex-1 rounded-full bg-gradient-to-r from-primary to-sky-deep px-5 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105"
            >
              Check Now →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
