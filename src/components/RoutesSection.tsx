"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Sun, Camera, Building2, Anchor } from "lucide-react";
import { ROUTES } from "@/lib/constants";

const ROUTE_ICONS = [Anchor, Navigation, Sun, Building2, Camera];

export function RoutesSection() {
  return (
    <section className="section-padding gradient-ocean overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm tracking-widest text-cyan-soft uppercase">Marşrutlar</p>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            Dəniz <span className="text-gradient-gold">Marşrutları</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="relative min-h-[400px] overflow-hidden rounded-3xl border border-white/10 bg-navy/60">
            <svg viewBox="0 0 400 400" className="h-full w-full p-8">
              <defs>
                <linearGradient id="seaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1a4a7a" />
                  <stop offset="100%" stopColor="#0a1628" />
                </linearGradient>
              </defs>
              <rect width="400" height="400" fill="url(#seaGrad)" rx="20" />
              <path
                d="M0 280 Q100 260 200 270 T400 280 L400 400 L0 400 Z"
                fill="#2d6a9f"
                opacity="0.5"
              />
              <circle cx="200" cy="200" r="8" fill="#f97316" className="animate-pulse" />
              <circle cx="200" cy="200" r="20" fill="none" stroke="#f97316" strokeWidth="1" opacity="0.5" />
              <path
                d="M200 200 Q120 150 80 100"
                stroke="#22d3ee"
                strokeWidth="2"
                fill="none"
                strokeDasharray="6 4"
              />
              <path
                d="M200 200 Q280 120 320 80"
                stroke="#d4a853"
                strokeWidth="2"
                fill="none"
                strokeDasharray="6 4"
              />
              <path
                d="M200 200 Q160 280 100 320"
                stroke="#7dd3fc"
                strokeWidth="2"
                fill="none"
                strokeDasharray="6 4"
              />
              <text x="200" y="220" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                Bakı Buxtası
              </text>
              <text x="70" y="90" fill="#22d3ee" fontSize="10">Nargin</text>
              <text x="310" y="75" fill="#d4a853" fontSize="10">Sunset</text>
              <text x="90" y="340" fill="#7dd3fc" fontSize="10">Şəhər</text>
            </svg>
            <div className="absolute bottom-4 left-4 rounded-xl bg-navy/80 px-4 py-2 text-sm">
              <MapPin className="mr-1 inline h-4 w-4 text-orange" />
              Premium marşrut xəritəsi
            </div>
          </div>

          <div className="space-y-4">
            {ROUTES.map((route, i) => {
              const Icon = ROUTE_ICONS[i] || Anchor;
              return (
                <motion.div
                  key={route.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card-premium flex items-start gap-4"
                >
                  <div className="rounded-xl bg-ocean/50 p-3">
                    <Icon className="h-6 w-6 text-cyan-soft" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold">{route.title}</h3>
                    <p className="mt-1 text-sm text-white/60">{route.description}</p>
                    <span className="mt-2 inline-block rounded-full bg-orange/20 px-3 py-1 text-xs font-semibold text-orange">
                      {route.duration}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
