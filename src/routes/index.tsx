import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { PromoPopup } from "@/components/PromoPopup";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Promo } from "@/components/Promo";
import { Pricelist } from "@/components/Pricelist";
import { Gallery } from "@/components/Gallery";
import { Contact, Footer, FloatingWA } from "@/components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dua Saudara Tour & Travel — Wisata Yogyakarta & Central Java" },
      {
        name: "description",
        content:
          "Sewa armada pariwisata, paket ngabuburit, pendakian, dan custom trip di Yogyakarta & Jawa Tengah. Mulai 100K, armada lengkap, ramah keluarga & komunitas.",
      },
      { name: "keywords", content: "tour travel Yogyakarta, sewa bus pariwisata, paket ngabuburit, custom trip Jawa Tengah, Dua Saudara" },
      { property: "og:title", content: "Dua Saudara Tour & Travel — Wisata Hangat Yogyakarta" },
      { property: "og:description", content: "Paket wisata, sewa armada, dan custom trip di Yogyakarta & Central Java mulai 100K." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative overflow-hidden">
      <Header />
      <PromoPopup />
      <Hero />
      <About />
      <Services />
      <Promo />
      <Pricelist />
      <Gallery />
      <Contact />
      <Footer />
      <FloatingWA />
    </main>
  );
}
