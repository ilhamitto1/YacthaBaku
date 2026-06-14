"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Clock,
  Users,
  ChevronDown,
  Waves,
  Star,
} from "lucide-react";
import { ASSETS, EVENT_TYPES } from "@/lib/constants";
import { useApp } from "@/context/AppContext";
import type { Duration, EventType } from "@/lib/types";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full scale-105 object-cover"
        poster={ASSETS.photos[0]}
      >
        <source src={ASSETS.video1} type="video/mp4" />
      </video>

      {/* Layered overlays */}
      <div className="hero-v2-overlay absolute inset-0" />
      <div className="hero-v2-grid-bg absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060c18] via-transparent to-[#060c18]/40" />

      {/* Decorative vertical line */}
      <div className="absolute top-28 bottom-0 left-6 hidden w-px bg-gradient-to-b from-orange/60 via-cyan-soft/20 to-transparent md:block lg:left-12" />

      <div className="relative z-10 flex min-h-[100dvh] flex-col justify-end px-4 pt-28 pb-28 md:px-8 md:pb-12 lg:px-16">
        <div className="mx-auto grid w-full max-w-7xl items-end gap-10 lg:grid-cols-[1fr_380px] lg:gap-16 xl:grid-cols-[1fr_420px]">
          <HeroContent />
          <QuickBookingBox />
        </div>

        {/* Bottom ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mx-auto mt-10 hidden w-full max-w-7xl items-center justify-between border-t border-white/10 pt-6 md:flex"
        >
          <div className="flex items-center gap-6 text-xs tracking-[0.2em] text-white/40 uppercase">
            <span>Bakı Buxtası</span>
            <span className="h-1 w-1 rounded-full bg-orange" />
            <span>Premium Tədbirlər</span>
            <span className="h-1 w-1 rounded-full bg-orange" />
            <span>24/7 Rezervasiya</span>
          </div>
          <a href="#qiymetler" className="flex items-center gap-2 text-xs tracking-widest text-white/50 uppercase hover:text-orange">
            Aşağı sürüşdür <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function HeroContent() {
  const { data } = useApp();
  const headline = data.content.heroHeadline;
  const words = headline.split(" ");
  const accentStart = Math.max(words.length - 2, 0);
  const line1 = words.slice(0, accentStart).join(" ");
  const line2 = words.slice(accentStart).join(" ");

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="text-left"
    >
      {/* Badge row */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-md bg-orange px-3 py-1.5 text-[11px] font-semibold tracking-[0.15em] text-white uppercase">
          <Star className="h-3 w-3 fill-white" />
          Premium Xidmət
        </span>
        <span className="text-[11px] font-light tracking-[0.25em] text-cyan-soft/80 uppercase">
          Bakı • Yaxta Kirayəsi
        </span>
      </div>

      {/* Headline — Syne, editorial stacked */}
      <h1 className="font-hero leading-[0.95] font-extrabold tracking-tight">
        <span className="block text-[clamp(2.5rem,8vw,5.5rem)] text-white">
          {line1 || headline}
        </span>
        {line2 && (
          <span className="mt-1 block text-[clamp(2.5rem,8vw,5.5rem)] text-orange">
            {line2}
          </span>
        )}
      </h1>

      {/* Accent line */}
      <div className="hero-accent-line mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-orange to-cyan-glow" />

      <p className="mt-6 max-w-lg text-base leading-relaxed font-light text-white/65 md:text-lg">
        {data.content.heroSubheadline}
      </p>

      {/* Stats strip */}
      <div className="mt-8 flex flex-wrap gap-2">
        <div className="hero-stat-pill">
          <Waves className="h-3.5 w-3.5 text-cyan-soft" />
          600 AZN / 1 saat
        </div>
        <div className="hero-stat-pill">
          <Users className="h-3.5 w-3.5 text-cyan-soft" />
          30 qonağa qədər
        </div>
        <div className="hero-stat-pill">
          <Clock className="h-3.5 w-3.5 text-cyan-soft" />
          Hər gün 10:00–22:00
        </div>
      </div>

      {/* CTAs — minimal editorial style */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Link
          href="/rezervasiya"
          className="group inline-flex items-center justify-center gap-3 bg-orange px-8 py-4 text-sm font-semibold tracking-wide text-white uppercase transition-all hover:bg-orange-dark hover:shadow-xl hover:shadow-orange/25"
        >
          Rezerv Et
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <div className="flex items-center gap-5">
          <Link
            href="/qiymetler"
            className="text-sm font-medium text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-orange"
          >
            Qiymətlərə Bax
          </Link>
          <span className="text-white/20">|</span>
          <Link
            href="/tedbirler"
            className="text-sm font-medium text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-orange"
          >
            Tədbir Paketi
          </Link>
        </div>
      </div>

      {/* Mobile logo watermark */}
      <div className="mt-10 flex items-center gap-3 lg:hidden">
        <Image
          src={ASSETS.logo}
          alt=""
          width={40}
          height={40}
          className="rounded-full ring-2 ring-orange/30"
        />
        <p className="text-xs tracking-widest text-white/40 uppercase">Yaxta Baku</p>
      </div>
    </motion.div>
  );
}

export function QuickBookingBox() {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("12:00");
  const [duration, setDuration] = useState<Duration>(2);
  const [guests, setGuests] = useState(10);
  const [eventType, setEventType] = useState<EventType>("Sadə gəzinti");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      date,
      time,
      duration: String(duration),
      guests: String(guests),
      eventType,
    });
    router.push(`/rezervasiya?${params.toString()}`);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="hero-booking-card w-full rounded-none p-6 md:rounded-sm lg:p-7"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="font-hero text-[11px] font-bold tracking-[0.2em] text-orange uppercase">
            Sürətli Rezervasiya
          </p>
          <p className="mt-1 text-sm font-light text-slate-500">
            Bir neçə kliklə yaxtanızı bron edin
          </p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-orange">
          <Calendar className="h-5 w-5" />
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Tarix
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            min={new Date().toISOString().split("T")[0]}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Saat
            </label>
            <select value={time} onChange={(e) => setTime(e.target.value)}>
              {["10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Müddət
            </label>
            <select value={duration} onChange={(e) => setDuration(Number(e.target.value) as Duration)}>
              <option value={1}>1 saat</option>
              <option value={2}>2 saat</option>
              <option value={3}>3 saat</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Qonaq
            </label>
            <input
              type="number"
              min={1}
              max={30}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Tədbir
            </label>
            <select value={eventType} onChange={(e) => setEventType(e.target.value as EventType)}>
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="group mt-6 flex w-full items-center justify-center gap-2 bg-navy py-4 text-sm font-semibold tracking-wide text-white uppercase transition-all hover:bg-ocean"
      >
        Rezervasiya Et
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>

      <p className="mt-4 text-center text-[11px] text-slate-400">
        Tədbir dənizə çıxmadan — <span className="font-semibold text-orange">50% endirim</span>
      </p>
    </motion.form>
  );
}
