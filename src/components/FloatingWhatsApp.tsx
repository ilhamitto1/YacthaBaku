"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { buildWhatsAppLink } from "@/lib/constants";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const { data } = useApp();

  if (pathname.startsWith("/admin")) return null;

  const link = buildWhatsAppLink(
    data.content.whatsappNumber,
    "Salam! Yaxta Baku haqqında məlumat almaq istəyirəm."
  );

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-20 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-110 md:bottom-6 md:h-16 md:w-16"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
