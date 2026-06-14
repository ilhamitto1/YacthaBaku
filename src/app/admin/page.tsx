"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  CalendarDays,
  DollarSign,
  ImageIcon,
  FileText,
  Users,
  LogOut,
  Anchor,
  Trash2,
  Check,
  X,
  Clock,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getBookingStats } from "@/lib/storage";
import { ADMIN_PASSWORD, ASSETS, TIME_SLOTS } from "@/lib/constants";
import type { BookingStatus, LeadStatus, AvailabilityStatus } from "@/lib/types";

type Tab = "dashboard" | "bookings" | "calendar" | "pricing" | "gallery" | "content" | "leads";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("dashboard");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      setError("");
    } else {
      setError("Yanlış şifrə");
    }
  };

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy px-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm rounded-3xl border border-white/10 bg-navy-light p-8">
          <div className="mb-6 text-center">
            <Image src={ASSETS.logo} alt="Logo" width={64} height={64} className="mx-auto rounded-full" />
            <h1 className="mt-4 font-display text-2xl font-bold">Admin Panel</h1>
            <p className="text-sm text-white/60">Yaxta Baku idarəetmə sistemi</p>
          </div>
          <input
            type="password"
            placeholder="Şifrə"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-4"
          />
          {error && <p className="mb-3 text-sm text-red-400">{error}</p>}
          <button type="submit" className="btn-primary w-full">Daxil Ol</button>
          <Link href="/" className="mt-4 block text-center text-sm text-white/50 hover:text-white">
            Ana səhifəyə qayıt
          </Link>
        </form>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "dashboard", label: "Panel", icon: LayoutDashboard },
    { id: "bookings", label: "Rezervasiyalar", icon: CalendarDays },
    { id: "calendar", label: "Təqvim", icon: Clock },
    { id: "pricing", label: "Qiymətlər", icon: DollarSign },
    { id: "gallery", label: "Qalereya", icon: ImageIcon },
    { id: "content", label: "Məzmun", icon: FileText },
    { id: "leads", label: "Sorğular", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-navy">
      <header className="border-b border-white/10 bg-navy-light px-4 py-4 md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <Anchor className="h-6 w-6 text-orange" />
            <h1 className="font-display text-xl font-bold">Yaxta Baku Admin</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-white/60 hover:text-white">Sayt</Link>
            <button onClick={() => setAuthed(false)} className="flex items-center gap-1 text-sm text-red-400">
              <LogOut className="h-4 w-4" /> Çıxış
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 p-4 md:flex-row md:p-8">
        <nav className="flex gap-2 overflow-x-auto md:w-56 md:flex-col">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                tab === t.id ? "bg-orange text-white" : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </nav>

        <main className="flex-1 rounded-2xl border border-white/10 bg-navy-light p-6">
          {tab === "dashboard" && <DashboardTab />}
          {tab === "bookings" && <BookingsTab />}
          {tab === "calendar" && <CalendarTab />}
          {tab === "pricing" && <PricingTab />}
          {tab === "gallery" && <GalleryTab />}
          {tab === "content" && <ContentTab />}
          {tab === "leads" && <LeadsTab />}
        </main>
      </div>
    </div>
  );
}

function DashboardTab() {
  const { data } = useApp();
  const stats = getBookingStats(data.bookings);

  const cards = [
    { label: "Bu gün", value: stats.todayBookings.length, color: "text-cyan-soft" },
    { label: "Bu həftə", value: stats.weekBookings.length, color: "text-orange" },
    { label: "Aylıq gəlir", value: `${stats.monthlyRevenue} AZN`, color: "text-gold" },
    { label: "Gözləyən", value: stats.pending.length, color: "text-yellow-400" },
    { label: "Təsdiqlənmiş", value: stats.confirmed.length, color: "text-green-400" },
    { label: "Ləğv edilmiş", value: stats.cancelled.length, color: "text-red-400" },
  ];

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-bold">İdarəetmə Paneli</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/60">{c.label}</p>
            <p className={`mt-1 text-2xl font-bold ${c.color}`}>{c.value}</p>
          </div>
        ))}
      </div>
      {stats.pending.length > 0 && (
        <div className="mt-8">
          <h3 className="mb-4 font-semibold">Son gözləyən rezervasiyalar</h3>
          {stats.pending.slice(0, 5).map((b) => (
            <div key={b.id} className="mb-2 rounded-xl bg-white/5 p-3 text-sm">
              {b.fullName} — {b.date} {b.time} — {b.eventType}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BookingsTab() {
  const { data, updateBookingStatus, deleteBooking } = useApp();
  const [dateFilter, setDateFilter] = useState("");
  const [eventFilter, setEventFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  let bookings = [...data.bookings];
  if (dateFilter) bookings = bookings.filter((b) => b.date === dateFilter);
  if (eventFilter) bookings = bookings.filter((b) => b.eventType === eventFilter);
  if (statusFilter) bookings = bookings.filter((b) => b.status === statusFilter);

  const statusLabel: Record<BookingStatus, string> = {
    pending: "Gözləmədə",
    confirmed: "Təsdiqlənib",
    cancelled: "Ləğv edilib",
    completed: "Tamamlanıb",
  };

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-bold">Rezervasiya İdarəetməsi</h2>
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} placeholder="Tarix" />
        <select value={eventFilter} onChange={(e) => setEventFilter(e.target.value)}>
          <option value="">Bütün tədbirlər</option>
          {[...new Set(data.bookings.map((b) => b.eventType))].map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Bütün statuslar</option>
          <option value="pending">Gözləmədə</option>
          <option value="confirmed">Təsdiqlənib</option>
          <option value="cancelled">Ləğv edilib</option>
          <option value="completed">Tamamlanıb</option>
        </select>
      </div>

      {bookings.length === 0 ? (
        <p className="text-white/50">Rezervasiya tapılmadı.</p>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">{b.fullName} — {b.phone}</p>
                  <p className="text-sm text-white/60">
                    {b.date} {b.time} • {b.duration} saat • {b.guests} qonaq • {b.eventType}
                  </p>
                  <p className="text-sm text-gold">{b.totalPrice} AZN • {statusLabel[b.status]}</p>
                  {b.note && <p className="mt-1 text-xs text-white/40">Qeyd: {b.note}</p>}
                </div>
                <div className="flex flex-wrap gap-1">
                  <button onClick={() => updateBookingStatus(b.id, "confirmed")} className="rounded-lg bg-green-500/20 p-2 text-green-400" title="Təsdiqlə"><Check className="h-4 w-4" /></button>
                  <button onClick={() => updateBookingStatus(b.id, "cancelled")} className="rounded-lg bg-red-500/20 p-2 text-red-400" title="Ləğv et"><X className="h-4 w-4" /></button>
                  <button onClick={() => updateBookingStatus(b.id, "completed")} className="rounded-lg bg-blue-500/20 p-2 text-blue-400 text-xs px-2">Tamamla</button>
                  <button onClick={() => deleteBooking(b.id)} className="rounded-lg bg-white/10 p-2 text-white/60" title="Sil"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CalendarTab() {
  const { data, updateCalendarDay } = useApp();
  const [selectedDate, setSelectedDate] = useState("");
  const [blockedSlot, setBlockedSlot] = useState("12:00");

  const day = data.calendar.find((d) => d.date === selectedDate);

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-bold">Təqvim İdarəetməsi</h2>
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {data.calendar.slice(0, 35).map((d) => (
          <button
            key={d.date}
            onClick={() => setSelectedDate(d.date)}
            className={`rounded-lg border p-2 text-xs ${
              d.status === "available" ? "border-green-500/40 bg-green-500/10" :
              d.status === "booked" ? "border-red-500/40 bg-red-500/10" :
              "border-yellow-500/40 bg-yellow-500/10"
            } ${selectedDate === d.date ? "ring-2 ring-orange" : ""}`}
          >
            {new Date(d.date).getDate()}
          </button>
        ))}
      </div>

      {selectedDate && (
        <div className="mt-6 space-y-4 rounded-xl bg-white/5 p-4">
          <p className="font-semibold">Seçilmiş: {selectedDate}</p>
          <div className="flex flex-wrap gap-2">
            {(["available", "booked", "pending"] as AvailabilityStatus[]).map((s) => (
              <button
                key={s}
                onClick={() => updateCalendarDay(selectedDate, { status: s })}
                className="rounded-lg bg-white/10 px-4 py-2 text-sm hover:bg-white/20"
              >
                {s === "available" ? "Boş et" : s === "booked" ? "Dolu et" : "Gözləmədə et"}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <select value={blockedSlot} onChange={(e) => setBlockedSlot(e.target.value)}>
              {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <button
              onClick={() => {
                const slots = day?.blockedSlots || [];
                if (!slots.includes(blockedSlot)) {
                  updateCalendarDay(selectedDate, { blockedSlots: [...slots, blockedSlot] });
                }
              }}
              className="btn-secondary !py-2 !text-sm"
            >
              Vaxt blokla
            </button>
          </div>
          {day?.blockedSlots && day.blockedSlots.length > 0 && (
            <div>
              <p className="text-sm text-white/60 mb-2">Bloklanmış vaxtlar:</p>
              {day.blockedSlots.map((s) => (
                <span key={s} className="mr-2 inline-block rounded bg-red-500/20 px-2 py-1 text-xs">{s}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function PricingTab() {
  const { data, updatePricing } = useApp();
  const [pricing, setPricing] = useState(data.pricing);

  const save = () => updatePricing(pricing);

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-bold">Qiymət İdarəetməsi</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm">1 saat (AZN)</label>
          <input type="number" value={pricing.hour1} onChange={(e) => setPricing({ ...pricing, hour1: Number(e.target.value) })} />
        </div>
        <div>
          <label className="mb-1 block text-sm">2 saat (AZN)</label>
          <input type="number" value={pricing.hour2} onChange={(e) => setPricing({ ...pricing, hour2: Number(e.target.value) })} />
        </div>
        <div>
          <label className="mb-1 block text-sm">3 saat (AZN)</label>
          <input type="number" value={pricing.hour3} onChange={(e) => setPricing({ ...pricing, hour3: Number(e.target.value) })} />
        </div>
      </div>
      <div className="mt-4">
        <label className="mb-1 block text-sm">Endirim qeydi</label>
        <input value={pricing.discountNote} onChange={(e) => setPricing({ ...pricing, discountNote: e.target.value })} />
      </div>
      <button onClick={save} className="btn-primary mt-6">Yadda Saxla</button>
    </div>
  );
}

function GalleryTab() {
  const { data, updateGallery } = useApp();
  const [newUrl, setNewUrl] = useState("");
  const [newCategory, setNewCategory] = useState<"Yaxta" | "Tədbirlər" | "Fotosessiya" | "Party" | "Bakı mənzərəsi">("Yaxta");

  const addImage = () => {
    if (!newUrl) return;
    updateGallery([
      ...data.gallery,
      { id: `g-${Date.now()}`, url: newUrl, type: "image", category: newCategory, featured: false },
    ]);
    setNewUrl("");
  };

  const remove = (id: string) => updateGallery(data.gallery.filter((g) => g.id !== id));

  const toggleFeatured = (id: string) =>
    updateGallery(data.gallery.map((g) => (g.id === id ? { ...g, featured: !g.featured } : g)));

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-bold">Qalereya İdarəetməsi</h2>
      <div className="mb-6 flex gap-2">
        <input placeholder="Şəkil URL" value={newUrl} onChange={(e) => setNewUrl(e.target.value)} className="flex-1" />
        <select value={newCategory} onChange={(e) => setNewCategory(e.target.value as typeof newCategory)}>
          <option value="Yaxta">Yaxta</option>
          <option value="Tədbirlər">Tədbirlər</option>
          <option value="Fotosessiya">Fotosessiya</option>
          <option value="Party">Party</option>
          <option value="Bakı mənzərəsi">Bakı mənzərəsi</option>
        </select>
        <button onClick={addImage} className="btn-primary !py-2">Əlavə et</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {data.gallery.map((g) => (
          <div key={g.id} className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-navy">
              {g.type === "image" ? (
                <img src={g.url} alt="" className="h-full w-full object-cover" />
              ) : (
                <video src={g.url} className="h-full w-full object-cover" muted />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm">{g.url}</p>
              <p className="text-xs text-white/50">{g.category} • {g.featured ? "Seçilmiş" : ""}</p>
            </div>
            <button onClick={() => toggleFeatured(g.id)} className="text-xs text-gold">{g.featured ? "★" : "☆"}</button>
            <button onClick={() => remove(g.id)} className="text-red-400"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContentTab() {
  const { data, updateContent } = useApp();
  const [content, setContent] = useState(data.content);

  const save = () => updateContent(content);

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-bold">Məzmun İdarəetməsi</h2>
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm">Hero başlıq</label>
          <input value={content.heroHeadline} onChange={(e) => setContent({ ...content, heroHeadline: e.target.value })} />
        </div>
        <div>
          <label className="mb-1 block text-sm">Hero alt başlıq</label>
          <textarea rows={2} value={content.heroSubheadline} onChange={(e) => setContent({ ...content, heroSubheadline: e.target.value })} />
        </div>
        <div>
          <label className="mb-1 block text-sm">Haqqında mətn</label>
          <textarea rows={3} value={content.aboutText} onChange={(e) => setContent({ ...content, aboutText: e.target.value })} />
        </div>
        <div>
          <label className="mb-1 block text-sm">WhatsApp nömrəsi (994XXXXXXXXX)</label>
          {/* WhatsApp nömrəsini burada dəyişin */}
          <input value={content.whatsappNumber} onChange={(e) => setContent({ ...content, whatsappNumber: e.target.value })} />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm">Instagram</label>
            <input value={content.socialLinks.instagram} onChange={(e) => setContent({ ...content, socialLinks: { ...content.socialLinks, instagram: e.target.value } })} />
          </div>
          <div>
            <label className="mb-1 block text-sm">Facebook</label>
            <input value={content.socialLinks.facebook} onChange={(e) => setContent({ ...content, socialLinks: { ...content.socialLinks, facebook: e.target.value } })} />
          </div>
          <div>
            <label className="mb-1 block text-sm">TikTok</label>
            <input value={content.socialLinks.tiktok} onChange={(e) => setContent({ ...content, socialLinks: { ...content.socialLinks, tiktok: e.target.value } })} />
          </div>
        </div>
      </div>
      <button onClick={save} className="btn-primary mt-6">Yadda Saxla</button>
    </div>
  );
}

function LeadsTab() {
  const { data, updateLeadStatus } = useApp();

  const statuses: LeadStatus[] = ["Yeni", "Əlaqə saxlanıldı", "Rezerv edildi", "Ləğv edildi"];

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-bold">Müştəri Sorğuları</h2>
      {data.leads.length === 0 ? (
        <p className="text-white/50">Sorğu yoxdur.</p>
      ) : (
        <div className="space-y-3">
          {data.leads.map((l) => (
            <div key={l.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold">{l.fullName} — {l.phone}</p>
              <p className="mt-1 text-sm text-white/70">{l.message}</p>
              <p className="mt-1 text-xs text-white/40">{new Date(l.createdAt).toLocaleString("az")}</p>
              <select
                value={l.status}
                onChange={(e) => updateLeadStatus(l.id, e.target.value as LeadStatus)}
                className="mt-3 !py-2 !text-sm"
              >
                {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
