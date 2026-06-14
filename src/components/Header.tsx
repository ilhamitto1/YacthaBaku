"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Anchor } from "lucide-react";
import { ASSETS } from "@/lib/constants";

const NAV_LINKS = [
  { href: "/", label: "Ana Səhifə" },
  { href: "/qiymetler", label: "Qiymətlər" },
  { href: "/tedbirler", label: "Tədbirlər" },
  { href: "/qalereya", label: "Qalereya" },
  { href: "/rezervasiya", label: "Rezervasiya" },
  { href: "/elaqe", label: "Əlaqə" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) return null;

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      <div className="glass-dark mx-4 mt-4 rounded-2xl px-4 py-3 md:mx-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={ASSETS.logo}
              alt="Yaxta Baku"
              width={48}
              height={48}
              className="rounded-full object-cover"
            />
            <span className="font-display hidden text-lg font-bold tracking-wide sm:block">
              Yaxta <span className="text-orange">Baku</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-orange/20 text-orange"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/rezervasiya" className="btn-primary ml-2 !py-2 !text-sm">
              <Anchor className="h-4 w-4" />
              Rezerv Et
            </Link>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-xl p-2 text-white lg:hidden"
            aria-label="Menyu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-dark mx-4 mt-2 rounded-2xl p-4 lg:hidden"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-medium ${
                  pathname === link.href
                    ? "bg-orange/20 text-orange"
                    : "text-white/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/rezervasiya"
              onClick={() => setOpen(false)}
              className="btn-primary mt-3 w-full !text-sm"
            >
              Rezerv Et
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
