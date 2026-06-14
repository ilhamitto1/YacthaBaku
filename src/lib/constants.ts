import type { AppData, EventType, GalleryItem } from "./types";

export const STORAGE_KEY = "yaxta-baku-data";
export const ADMIN_PASSWORD = "1234";

// WhatsApp nömrəsini burada dəyişin: 994XXXXXXXXX formatında
export const DEFAULT_WHATSAPP = "994XXXXXXXXX";

export const EVENT_TYPES: EventType[] = [
  "Ad günü",
  "Party",
  "Fotosessiya",
  "Romantik",
  "Korporativ",
  "Sadə gəzinti",
];

export const TIME_SLOTS = [
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
];

export const ASSETS = {
  logo: "/assets/Yachtalogo.jpeg",
  video1: "/assets/video1.mp4",
  video2: "/assets/video2.mp4",
  photos: [
    "/assets/yachtaphoto1.jpeg",
    "/assets/yachtaphoto2.jpeg",
    "/assets/yachtaphoto3.jpeg",
    "/assets/yachtaphoto4.jpeg",
    "/assets/yachtaphoto5.jpeg",
    "/assets/yachtaphoto6.jpeg",
  ],
};

export const DEFAULT_GALLERY: GalleryItem[] = [
  { id: "g1", url: ASSETS.photos[0], type: "image", category: "Yaxta", featured: true },
  { id: "g2", url: ASSETS.photos[1], type: "image", category: "Tədbirlər", featured: true },
  { id: "g3", url: ASSETS.photos[2], type: "image", category: "Fotosessiya", featured: false },
  { id: "g4", url: ASSETS.photos[3], type: "image", category: "Party", featured: true },
  { id: "g5", url: ASSETS.photos[4], type: "image", category: "Bakı mənzərəsi", featured: false },
  { id: "g6", url: ASSETS.photos[5], type: "image", category: "Yaxta", featured: false },
  { id: "v1", url: ASSETS.video1, type: "video", category: "Yaxta", featured: true },
  { id: "v2", url: ASSETS.video2, type: "video", category: "Tədbirlər", featured: true },
];

export const INCLUDED_SERVICES = [
  { icon: "PartyPopper", title: "Hər cür tədbir", desc: "Ad günü, party, korporativ" },
  { icon: "Armchair", title: "Masa və oturacaqlar", desc: "Rahat premium oturma" },
  { icon: "UtensilsCrossed", title: "Qab-qacaq", desc: "Tam təchizat daxildir" },
  { icon: "Music", title: "Musiqi", desc: "Səs sistemi hazırdır" },
  { icon: "Coffee", title: "Çay süfrəsi", desc: "Qonaqlar üçün çay xidməti" },
  { icon: "Sparkles", title: "Dekorasiya", desc: "İstəyə uyğun bəzək" },
  { icon: "Camera", title: "Foto/Video", desc: "Çəkiliş üçün ideal məkan" },
  { icon: "ChefHat", title: "Menyu", desc: "Əlavə ödənişlə menyu" },
];

export const EVENT_PACKAGES = [
  {
    id: "birthday",
    title: "Ad günü paketi",
    description: "Dekorasiya, musiqi və unudulmaz ad günü atmosferi dənizdə.",
    price: "1000 AZN-dən",
    image: ASSETS.photos[1],
    eventType: "Ad günü" as EventType,
  },
  {
    id: "romantic",
    title: "Romantik görüş",
    description: "Xüsusi cütlər üçün romantik dəniz gəzintisi və atmosfer.",
    price: "1000 AZN-dən",
    image: ASSETS.photos[2],
    eventType: "Romantik" as EventType,
  },
  {
    id: "proposal",
    title: "Evlilik təklifi",
    description: "Həyatınızın ən vacib anı üçün xüsusi hazırlıq və dekorasiya.",
    price: "Fərdi qiymət",
    image: ASSETS.photos[3],
    eventType: "Romantik" as EventType,
  },
  {
    id: "party",
    title: "Party time",
    description: "Musiqi, işıqlandırma və əyləncə dolu party atmosferi.",
    price: "1400 AZN-dən",
    image: ASSETS.photos[4],
    eventType: "Party" as EventType,
  },
  {
    id: "photo",
    title: "Fotosessiya / video çəkiliş",
    description: "Professional çəkilişlər üçün ideal yaxta və Bakı mənzərəsi.",
    price: "600 AZN-dən",
    image: ASSETS.photos[5],
    eventType: "Fotosessiya" as EventType,
  },
  {
    id: "corporate",
    title: "Korporativ tədbir",
    description: "Komanda toplantıları, mükafatlandırma və biznes tədbirləri.",
    price: "Fərdi qiymət",
    image: ASSETS.photos[0],
    eventType: "Korporativ" as EventType,
  },
  {
    id: "family",
    title: "Ailəvi dəniz gəzintisi",
    description: "Ailəniz və yaxınlarınızla sakit və xoş dəniz günü.",
    price: "600 AZN-dən",
    image: ASSETS.photos[5],
    eventType: "Sadə gəzinti" as EventType,
  },
];

export const ROUTES = [
  {
    id: "baku-bay",
    title: "Bakı buxtası",
    description: "Şəhərin ürəyində premium dəniz gəzintisi.",
    duration: "1-3 saat",
  },
  {
    id: "nargin",
    title: "Nargin adası istiqaməti",
    description: "Məşhur Nargin adasına doğru unudulmaz marşrut.",
    duration: "2-3 saat",
  },
  {
    id: "sunset",
    title: "Sunset tur",
    description: "Gün batımının sehrli mənzərəsi ilə romantik tur.",
    duration: "2 saat",
  },
  {
    id: "city-view",
    title: "Şəhər mənzərəsi turu",
    description: "Bakının möhtəşəm siluetini dənizdən izləyin.",
    duration: "1-2 saat",
  },
  {
    id: "photo-route",
    title: "Fotosessiya marşrutu",
    description: "Ən gözəl foto nöqtələri ilə xüsusi marşrut.",
    duration: "1-3 saat",
  },
];

export const PRICING_FEATURES: Record<number, string[]> = {
  1: [
    "Premium yaxta kirayəsi",
    "Masa və oturacaqlar",
    "Qab-qacaq və çay",
    "Musiqi sistemi",
    "Foto çəkiliş imkanı",
  ],
  2: [
    "Premium yaxta kirayəsi",
    "Tam tədbir infrastrukturu",
    "Dekorasiya imkanı",
    "Musiqi və işıqlandırma",
    "Geniş oturma sahəsi",
    "Foto/video çəkiliş",
  ],
  3: [
    "Tam gün tədbir paketi",
    "Geniş marşrut imkanı",
    "Nargin istiqaməti",
    "Tam dekorasiya dəstəyi",
    "Party və tədbir üçün ideal",
    "Premium xidmət",
  ],
};

export const ASSISTANT_QA: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["qiymət", "qiymətlər", "necədir"],
    answer:
      "Qiymətlərimiz: 1 saat — 600 AZN, 2 saat — 1000 AZN, 3 saat — 1400 AZN. Tədbir dənizə çıxmadan olsa 50% endirim tətbiq olunur.",
  },
  {
    keywords: ["1 saat"],
    answer: "1 saatlıq kirayə qiyməti 600 AZN-dir. Rezervasiya formasını dolduraraq boş vaxt seçə bilərsiniz.",
  },
  {
    keywords: ["2 saat"],
    answer: "2 saatlıq kirayə qiyməti 1000 AZN-dir. Party və ad günü üçün ideal seçimdir.",
  },
  {
    keywords: ["3 saat"],
    answer: "3 saatlıq kirayə qiyməti 1400 AZN-dir. Tam gün tədbir və geniş marşrut üçün uyğundur.",
  },
  {
    keywords: ["tədbir"],
    answer:
      "Bəli! Ad günü, party, romantik görüş, korporativ tədbir və daha çoxunu yaxtada keçirə bilərsiniz. Rezervasiya səhifəsinə keçin.",
  },
  {
    keywords: ["menyu"],
    answer: "Əlavə ödənişlə menyu təklif edilir. Rezervasiya zamanı 'Menyu istəyirsiniz?' sualına Bəli cavab verin.",
  },
  {
    keywords: ["yemək", "içki", "gətir"],
    answer: "Bəli, müştəri öz içki və qidasını gətirə bilər. Bu xidmətə əlavə ödəniş tələb olunmur.",
  },
  {
    keywords: ["nargin"],
    answer: "Bəli, Nargin adası istiqamətinə marşrut təklif edirik. 2-3 saatlıq rezervasiya tövsiyə olunur.",
  },
  {
    keywords: ["fotosessiya", "foto", "video"],
    answer: "Foto və video çəkiliş üçün yaxtamız tam uyğundur. Bakı mənzərəsi ilə gözəl kadrlar əldə edə bilərsiniz.",
  },
  {
    keywords: ["boş", "tarix", "yoxla", "availability"],
    answer:
      "Boş tarixləri rezervasiya səhifəsindəki təqvimdən yoxlaya bilərsiniz. Yaşıl — boş, qırmızı — dolu, sarı — gözləmədə.",
  },
];

export function getDefaultData(): AppData {
  const today = new Date();
  const calendar = Array.from({ length: 60 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().split("T")[0];
    const day = d.getDay();
    let status: "available" | "booked" | "pending" = "available";
    if (day === 0 || day === 6) status = Math.random() > 0.5 ? "booked" : "pending";
    if (Math.random() > 0.85) status = "booked";
    return { date: dateStr, status, blockedSlots: [] };
  });

  return {
    bookings: [],
    leads: [],
    calendar,
    pricing: {
      hour1: 600,
      hour2: 1000,
      hour3: 1400,
      discountNote: "Tədbir dənizə çıxmadan olsa 50% endirim",
      packages: {
        "Ad günü paketi": 1000,
        "Romantik görüş": 1000,
        "Evlilik təklifi": "Fərdi qiymət",
        "Party time": 1400,
        "Fotosessiya / video çəkiliş": 600,
        "Korporativ tədbir": "Fərdi qiymət",
        "Ailəvi dəniz gəzintisi": 600,
      },
    },
    gallery: DEFAULT_GALLERY,
    content: {
      heroHeadline: "Dənizdə Unudulmaz Anlar",
      heroSubheadline:
        "Premium yaxta kirayəsi, tədbirlər, fotosessiyalar və özəl günlər üçün xüsusi rezervasiya sistemi.",
      aboutText:
        "Yaxta Baku — Bakının ürəyində premium yaxta kirayəsi və tədbir platforması. Ad günündən korporativ tədbirə qədər hər anınızı dənizdə xüsusi edirik.",
      whatsappNumber: DEFAULT_WHATSAPP,
      socialLinks: {
        instagram: "https://instagram.com/yaxtabaku",
        facebook: "https://facebook.com/yaxtabaku",
        tiktok: "https://tiktok.com/@yaxtabaku",
      },
    },
  };
}

export function getPriceForDuration(
  duration: 1 | 2 | 3,
  pricing: AppData["pricing"]
): number {
  if (duration === 1) return pricing.hour1;
  if (duration === 2) return pricing.hour2;
  return pricing.hour3;
}

export function buildWhatsAppLink(
  phone: string,
  message: string
): string {
  const cleanPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function formatBookingWhatsApp(booking: {
  fullName: string;
  phone: string;
  date: string;
  time: string;
  duration: number;
  guests: number;
  eventType: string;
  totalPrice: number;
}): string {
  return `Salam! Yaxta Baku rezervasiyası:
👤 Ad: ${booking.fullName}
📞 Tel: ${booking.phone}
📅 Tarix: ${booking.date}
🕐 Saat: ${booking.time}
⏱ Müddət: ${booking.duration} saat
👥 Qonaq: ${booking.guests}
🎉 Tədbir: ${booking.eventType}
💰 Qiymət: ${booking.totalPrice} AZN`;
}
