"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EVENT_PACKAGES, ASSETS } from "@/lib/constants";
import { BackgroundVideo } from "@/components/BackgroundVideo";

export function EventPackagesSection() {
  return (
    <section className="section-padding bg-navy-light">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm tracking-widest text-cyan-soft uppercase">
            Tədbir Paketləri
          </p>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            Xüsusi <span className="text-gradient-gold">Tədbir Paketləri</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {EVENT_PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-navy/80"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold">{pkg.title}</h3>
                <p className="mt-2 text-sm text-white/60 line-clamp-2">{pkg.description}</p>
                <p className="mt-3 font-semibold text-gold">{pkg.price}</p>
                <Link
                  href={`/rezervasiya?eventType=${encodeURIComponent(pkg.eventType)}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange hover:gap-2 transition-all"
                >
                  Rezerv Et <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <EventShowcase />
      </div>
    </section>
  );
}

function EventShowcase() {
  return (
    <div className="relative mt-16 min-h-[320px] overflow-hidden rounded-3xl md:min-h-[400px]">
      <BackgroundVideo
        src={ASSETS.video2}
        poster={ASSETS.photos[1]}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-navy/70" />
      <div className="relative z-10 flex min-h-[320px] flex-col items-center justify-center p-8 text-center md:min-h-[400px]">
        <p className="mb-2 text-sm tracking-widest text-cyan-soft uppercase">
          Premium Atmosfer
        </p>
        <h3 className="font-display text-3xl font-bold md:text-4xl">
          Yaxtada Tədbir Atmosferi
        </h3>
        <p className="mt-4 max-w-lg text-white/80">
          Ad günü, party, fotosessiya və özəl tədbirlər üçün fərqli atmosfer.
        </p>
        <Link href="/tedbirler" className="btn-primary mt-8">
          Bütün Tədbirlərə Bax
        </Link>
      </div>
    </div>
  );
}

export { EventShowcase };
