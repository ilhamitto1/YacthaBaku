import { Hero } from "@/components/Hero";
import { PricingSection } from "@/components/PricingSection";
import { ServicesSection } from "@/components/ServicesSection";
import { EventPackagesSection } from "@/components/EventPackagesSection";
import { GallerySection } from "@/components/GallerySection";
import { RoutesSection } from "@/components/RoutesSection";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PricingSection />
      <ServicesSection />
      <EventPackagesSection />
      <GallerySection limit={6} />
      <RoutesSection />
      <section className="section-padding bg-navy text-center">
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          Hazırsınız? <span className="text-gradient-gold">Rezervasiya Edin</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-white/70">
          Onlayn rezervasiya sistemi ilə bir neçə dəqiqəyə yaxtanızı bron edin.
        </p>
        <Link href="/rezervasiya" className="btn-primary mt-8 inline-flex">
          İndi Rezerv Et
        </Link>
      </section>
    </>
  );
}
