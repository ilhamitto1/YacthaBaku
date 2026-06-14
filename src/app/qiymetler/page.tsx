import { PricingSection } from "@/components/PricingSection";
import Link from "next/link";

export default function PricesPage() {
  return (
    <div className="pt-28">
      <div className="section-padding pb-0 text-center">
        <h1 className="font-display text-4xl font-bold md:text-5xl">
          Qiymət <span className="text-gradient-gold">Cədvəli</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          Şəffaf və aydın qiymətlər. Heç bir gizli ödəniş yoxdur.
        </p>
      </div>
      <PricingSection showAll />
      <section className="section-padding text-center">
        <Link href="/rezervasiya" className="btn-primary inline-flex">
          Rezervasiya Et
        </Link>
      </section>
    </div>
  );
}
