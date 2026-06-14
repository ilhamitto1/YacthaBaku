export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";
export type LeadStatus = "Yeni" | "Əlaqə saxlanıldı" | "Rezerv edildi" | "Ləğv edildi";
export type AvailabilityStatus = "available" | "booked" | "pending";
export type EventType =
  | "Ad günü"
  | "Party"
  | "Fotosessiya"
  | "Romantik"
  | "Korporativ"
  | "Sadə gəzinti"
  | "Evlilik təklifi"
  | "Ailəvi gəzinti";

export type Duration = 1 | 2 | 3;

export interface Booking {
  id: string;
  fullName: string;
  phone: string;
  date: string;
  time: string;
  duration: Duration;
  guests: number;
  eventType: EventType;
  wantsMenu: boolean;
  wantsDecoration: boolean;
  wantsMusic: boolean;
  note: string;
  status: BookingStatus;
  createdAt: string;
  totalPrice: number;
}

export interface Lead {
  id: string;
  fullName: string;
  phone: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
}

export interface CalendarDay {
  date: string;
  status: AvailabilityStatus;
  blockedSlots: string[];
}

export interface PricingConfig {
  hour1: number;
  hour2: number;
  hour3: number;
  discountNote: string;
  packages: Record<string, number | string>;
}

export interface GalleryItem {
  id: string;
  url: string;
  type: "image" | "video";
  category: "Yaxta" | "Tədbirlər" | "Fotosessiya" | "Party" | "Bakı mənzərəsi";
  featured: boolean;
}

export interface SiteContent {
  heroHeadline: string;
  heroSubheadline: string;
  aboutText: string;
  whatsappNumber: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
}

export interface AppData {
  bookings: Booking[];
  leads: Lead[];
  calendar: CalendarDay[];
  pricing: PricingConfig;
  gallery: GalleryItem[];
  content: SiteContent;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  date: string;
  time: string;
  duration: Duration;
  guests: number;
  eventType: EventType;
  wantsMenu: boolean;
  wantsDecoration: boolean;
  wantsMusic: boolean;
  note: string;
}

export interface QuickBookingData {
  date: string;
  time: string;
  duration: Duration;
  guests: number;
  eventType: EventType;
}
