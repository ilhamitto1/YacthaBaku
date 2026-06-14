"use client";

import { motion } from "framer-motion";
import {
  PartyPopper,
  Armchair,
  UtensilsCrossed,
  Music,
  Coffee,
  Sparkles,
  Camera,
  ChefHat,
} from "lucide-react";
import { INCLUDED_SERVICES } from "@/lib/constants";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  PartyPopper,
  Armchair,
  UtensilsCrossed,
  Music,
  Coffee,
  Sparkles,
  Camera,
  ChefHat,
};

export function ServicesSection() {
  return (
    <section className="section-padding bg-navy">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm tracking-widest text-cyan-soft uppercase">
            Daxil Olan Xidmətlər
          </p>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            Hər Şey <span className="text-gradient-gold">Hazırdır</span>
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INCLUDED_SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Sparkles;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-premium group text-center"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-ocean/40 transition-colors group-hover:bg-orange/20">
                  <Icon className="h-8 w-8 text-cyan-soft group-hover:text-orange" />
                </div>
                <h3 className="font-display text-lg font-bold">{service.title}</h3>
                <p className="mt-1 text-sm text-white/60">{service.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
