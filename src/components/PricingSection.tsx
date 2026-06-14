"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Clock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PRICING_FEATURES } from "@/lib/constants";

export function PricingSection({ showAll = false }: { showAll?: boolean }) {
  const { data } = useApp();
  const { pricing } = data;

  const plans = [
    { duration: 1, price: pricing.hour1, label: "1 saat" },
    { duration: 2, price: pricing.hour2, label: "2 saat", popular: true },
    { duration: 3, price: pricing.hour3, label: "3 saat" },
  ];

  return (
    <section id="qiymetler" className="section-padding gradient-ocean">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm tracking-widest text-cyan-soft uppercase">
            Şəffaf Qiymətlər
          </p>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            Premium <span className="text-gradient-gold">Kirayə Qiymətləri</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            {pricing.discountNote}. Əlavə ödənişlə menyu təklif edilə bilər.
            Müştəri öz içki və qidasını gətirə bilər.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.duration}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`card-premium relative flex flex-col ${
                plan.popular ? "border-orange/40 ring-2 ring-orange/20" : ""
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-orange px-4 py-1 text-xs font-bold">
                  Ən Populyar
                </span>
              )}
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-ocean/50 p-3">
                  <Clock className="h-6 w-6 text-cyan-soft" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold">{plan.label}</h3>
                  <p className="text-sm text-white/60">Yaxta kirayəsi</p>
                </div>
              </div>
              <div className="mb-6">
                <span className="font-display text-4xl font-bold text-gold">
                  {plan.price}
                </span>
                <span className="text-white/60"> AZN</span>
              </div>
              <ul className="mb-8 flex-1 space-y-3">
                {PRICING_FEATURES[plan.duration]?.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-white/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={`/rezervasiya?duration=${plan.duration}`}
                className={plan.popular ? "btn-primary w-full text-center" : "btn-secondary w-full text-center"}
              >
                Rezerv Et
              </Link>
            </motion.div>
          ))}
        </div>

        {showAll && (
          <div className="mt-10 rounded-2xl border border-gold/20 bg-gold/5 p-6 text-center">
            <p className="text-white/80">
              <strong className="text-gold">Qeyd:</strong> {pricing.discountNote}
            </p>
            <p className="mt-2 text-sm text-white/60">
              Əlavə ödənişlə menyu təklif edilə bilər • Öz içki və qidanızı gətirə bilərsiniz
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
