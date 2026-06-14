import Link from "next/link";
import Image from "next/image";
import { EVENT_PACKAGES } from "@/lib/constants";
import { EventShowcase } from "@/components/EventPackagesSection";

export default function EventsPage() {
  return (
    <div className="pt-28">
      <div className="section-padding pb-0 text-center">
        <h1 className="font-display text-4xl font-bold md:text-5xl">
          Tədbir <span className="text-gradient-gold">Paketləri</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          Ad günündən korporativ tədbirə qədər — hər anınızı xüsusi edin.
        </p>
      </div>

      <section className="section-padding">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          {EVENT_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-navy-light"
            >
              <div className="relative h-64">
                <Image src={pkg.image} alt={pkg.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-light via-navy-light/30 to-transparent" />
              </div>
              <div className="p-8">
                <h2 className="font-display text-2xl font-bold">{pkg.title}</h2>
                <p className="mt-3 text-white/70">{pkg.description}</p>
                <p className="mt-4 text-xl font-semibold text-gold">{pkg.price}</p>
                <Link
                  href={`/rezervasiya?eventType=${encodeURIComponent(pkg.eventType)}`}
                  className="btn-primary mt-6 inline-flex"
                >
                  Rezerv Et
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="mx-auto max-w-7xl">
          <EventShowcase />
        </div>
      </section>
    </div>
  );
}
