import { AffiliatePromoSection } from "@/components/AffiliatePromoSection";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Products } from "@/components/Products";
import { Reviews } from "@/components/Reviews";
import { USPs } from "@/components/USPs";

export default function Home() {
  return (
    <>
      <Header />
      <Marquee />
      <main>
        <Hero />
        <AffiliatePromoSection />
        <USPs />
        <Products />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
