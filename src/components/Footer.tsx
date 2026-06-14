"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Share2, Globe, Phone, Mail, MapPin } from "lucide-react";
import { ASSETS } from "@/lib/constants";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-white/10 bg-navy-light">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image
                src={ASSETS.logo}
                alt="Yaxta Baku"
                width={56}
                height={56}
                className="rounded-full object-cover"
              />
              <div>
                <h3 className="font-display text-xl font-bold">Yaxta Baku</h3>
                <p className="text-sm text-white/60">Premium yaxta kirayəsi</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              Bakının ürəyində premium yaxta kirayəsi, tədbirlər və unudulmaz
              dəniz təcrübəsi.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-gold">Səhifələr</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/" className="hover:text-orange">Ana Səhifə</Link></li>
              <li><Link href="/qiymetler" className="hover:text-orange">Qiymətlər</Link></li>
              <li><Link href="/tedbirler" className="hover:text-orange">Tədbirlər</Link></li>
              <li><Link href="/qalereya" className="hover:text-orange">Qalereya</Link></li>
              <li><Link href="/rezervasiya" className="hover:text-orange">Rezervasiya</Link></li>
              <li><Link href="/elaqe" className="hover:text-orange">Əlaqə</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-gold">Xidmətlər</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Saatlıq yaxta kirayəsi</li>
              <li>Ad günü və party</li>
              <li>Fotosessiya / video</li>
              <li>Romantik tədbirlər</li>
              <li>Korporativ tədbirlər</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-gold">Əlaqə</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-soft" />
                Bakı buxtası, Azərbaycan
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cyan-soft" />
                +994 XX XXX XX XX
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cyan-soft" />
                info@yaxtabaku.az
              </li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a href="https://instagram.com/yaxtabaku" target="_blank" rel="noopener" className="rounded-full bg-white/10 p-2 hover:bg-orange/20">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="https://facebook.com/yaxtabaku" target="_blank" rel="noopener" className="rounded-full bg-white/10 p-2 hover:bg-orange/20">
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/40">
          © {new Date().getFullYear()} Yaxta Baku. Bütün hüquqlar qorunur.
        </div>
      </div>
    </footer>
  );
}
