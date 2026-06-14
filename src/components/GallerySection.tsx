"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { GalleryItem } from "@/lib/types";

const CATEGORIES = ["Hamısı", "Yaxta", "Tədbirlər", "Fotosessiya", "Party", "Bakı mənzərəsi"] as const;

export function GallerySection({ limit }: { limit?: number }) {
  const { data } = useApp();
  const [category, setCategory] = useState<string>("Hamısı");
  const [lightbox, setLightbox] = useState<number | null>(null);

  let items = data.gallery;
  if (category !== "Hamısı") {
    items = items.filter((g) => g.category === category);
  }
  if (limit) items = items.slice(0, limit);

  const openLightbox = (index: number) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);

  const navigate = useCallback(
    (dir: -1 | 1) => {
      if (lightbox === null) return;
      const next = (lightbox + dir + items.length) % items.length;
      setLightbox(next);
    },
    [lightbox, items.length]
  );

  return (
    <section className="section-padding bg-navy">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm tracking-widest text-cyan-soft uppercase">Qalereya</p>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            Yaxta <span className="text-gradient-gold">Qalereyası</span>
          </h2>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                category === cat
                  ? "bg-orange text-white"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="masonry-grid">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="masonry-item group relative cursor-pointer overflow-hidden rounded-xl"
              onClick={() => openLightbox(i)}
            >
              {item.type === "video" ? (
                <div className="relative aspect-video bg-navy-light">
                  <video src={item.url} className="h-full w-full object-cover" muted />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="h-12 w-12 text-white" />
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[4/5]">
                  <Image
                    src={item.url}
                    alt={item.category}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 rounded-full bg-orange/80 px-3 py-1 text-xs font-semibold">
                {item.category}
              </span>
            </motion.div>
          ))}
        </div>

        <LightboxModal
          items={items}
          index={lightbox}
          onClose={closeLightbox}
          onNavigate={navigate}
        />
      </div>
    </section>
  );
}

function LightboxModal({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (dir: -1 | 1) => void;
}) {
  if (index === null || !items[index]) return null;
  const item = items[index];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 hover:bg-white/20"
        >
          <X className="h-6 w-6" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onNavigate(-1); }}
          className="absolute left-2 z-10 rounded-full bg-white/10 p-3 hover:bg-white/20 md:left-4"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onNavigate(1); }}
          className="absolute right-2 z-10 rounded-full bg-white/10 p-3 hover:bg-white/20 md:right-4"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
        <div
          className="relative max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {item.type === "video" ? (
            <video src={item.url} controls autoPlay className="max-h-[85vh] w-full" />
          ) : (
            <Image
              src={item.url}
              alt={item.category}
              width={1200}
              height={800}
              className="max-h-[85vh] w-auto object-contain"
            />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
