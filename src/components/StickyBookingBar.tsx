"use client";

import { usePathname } from "next/navigation";

export function StickyBookingBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-white/10 bg-navy/95 p-3 backdrop-blur-lg md:hidden">
      <a href="/rezervasiya" className="btn-primary flex w-full items-center justify-center !py-3.5">
        Rezerv Et — Onlayn Rezervasiya
      </a>
    </div>
  );
}
