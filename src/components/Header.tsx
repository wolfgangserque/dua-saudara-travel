import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT US", href: "#about" },
  { label: "SERVICE", href: "#service" },
  { label: "PROMO", href: "#promo" },
  { label: "PRICELIST", href: "#pricelist" },
  { label: "CONTACT US", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="glass-strong mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
        <a href="#home" className="flex items-center gap-2.5">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-sky-deep shadow-lg">
            <Heart className="h-5 w-5 fill-white text-white" />
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-gold shadow-sm" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-base font-bold tracking-tight text-foreground sm:text-lg">
              DUA SAUDARA
            </div>
            <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-primary">
              Tour & Travel
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-3 py-2 text-xs font-semibold tracking-wide text-foreground/80 transition-all hover:bg-white/60 hover:text-primary hover:shadow-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-gradient-to-r from-primary to-sky-deep px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105 lg:inline-flex"
        >
          BOOK NOW
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/60 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="glass-strong mx-auto mt-2 max-w-7xl rounded-2xl p-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground/80 transition-colors hover:bg-white/60 hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-xl bg-gradient-to-r from-primary to-sky-deep px-4 py-3 text-center text-sm font-bold text-primary-foreground shadow-lg"
            >
              BOOK NOW
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
