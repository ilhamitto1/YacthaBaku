"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, CheckCircle, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  EVENT_TYPES,
  TIME_SLOTS,
  buildWhatsAppLink,
  formatBookingWhatsApp,
  getPriceForDuration,
} from "@/lib/constants";
import type { Booking, Duration, EventType } from "@/lib/types";
import { AvailabilityCalendar } from "./AvailabilityCalendar";

export function BookingForm() {
  const searchParams = useSearchParams();
  const { addBooking, data, isSlotAvailable } = useApp();
  const [submitted, setSubmitted] = useState<Booking | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    date: searchParams.get("date") || "",
    time: searchParams.get("time") || "12:00",
    duration: Number(searchParams.get("duration") || 2) as Duration,
    guests: Number(searchParams.get("guests") || 10),
    eventType: (searchParams.get("eventType") || "Sadə gəzinti") as EventType,
    wantsMenu: false,
    wantsDecoration: false,
    wantsMusic: true,
    note: "",
  });

  useEffect(() => {
    const date = searchParams.get("date");
    const time = searchParams.get("time");
    const duration = searchParams.get("duration");
    const guests = searchParams.get("guests");
    const eventType = searchParams.get("eventType");
    if (date || time || duration || guests || eventType) {
      setForm((prev) => ({
        ...prev,
        ...(date && { date }),
        ...(time && { time }),
        ...(duration && { duration: Number(duration) as Duration }),
        ...(guests && { guests: Number(guests) }),
        ...(eventType && { eventType: eventType as EventType }),
      }));
    }
  }, [searchParams]);

  const totalPrice = getPriceForDuration(form.duration, data.pricing);
  const slotOk = !form.date || !form.time || isSlotAvailable(form.date, form.time);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slotOk) return;
    const booking = addBooking(form);
    setSubmitted(booking);
  };

  const update = (key: string, value: string | number | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-white/80">Ad və soyad</label>
            <input
              required
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              placeholder="Adınızı daxil edin"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-white/80">Telefon</label>
            <input
              required
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+994 XX XXX XX XX"
            />
          </div>
        </div>

        <AvailabilityCalendar
          selectedDate={form.date}
          selectedTime={form.time}
          onDateSelect={(d) => update("date", d)}
          onTimeSelect={(t) => update("time", t)}
        />

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium text-white/80">Müddət</label>
            <select
              value={form.duration}
              onChange={(e) => update("duration", Number(e.target.value))}
            >
              <option value={1}>1 saat — {data.pricing.hour1} AZN</option>
              <option value={2}>2 saat — {data.pricing.hour2} AZN</option>
              <option value={3}>3 saat — {data.pricing.hour3} AZN</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-white/80">Qonaq sayı</label>
            <input
              type="number"
              min={1}
              max={30}
              value={form.guests}
              onChange={(e) => update("guests", Number(e.target.value))}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-white/80">Tədbir növü</label>
            <select
              value={form.eventType}
              onChange={(e) => update("eventType", e.target.value)}
            >
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <YesNoField
            label="Menyu istəyirsiniz?"
            value={form.wantsMenu}
            onChange={(v) => update("wantsMenu", v)}
          />
          <YesNoField
            label="Dekorasiya istəyirsiniz?"
            value={form.wantsDecoration}
            onChange={(v) => update("wantsDecoration", v)}
          />
          <YesNoField
            label="Musiqi istəyirsiniz?"
            value={form.wantsMusic}
            onChange={(v) => update("wantsMusic", v)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white/80">Qeyd</label>
          <textarea
            rows={3}
            value={form.note}
            onChange={(e) => update("note", e.target.value)}
            placeholder="Əlavə istəkləriniz..."
          />
        </div>

        <div className="rounded-2xl border border-gold/20 bg-gold/5 p-4">
          <p className="text-lg font-semibold">
            Ümumi qiymət: <span className="text-gold">{totalPrice} AZN</span>
          </p>
          <p className="mt-1 text-sm text-white/60">{data.pricing.discountNote}</p>
        </div>

        {!slotOk && form.date && (
          <p className="text-sm text-red-400">Seçilmiş tarix/saat mövcud deyil. Başqa vaxt seçin.</p>
        )}

        <button type="submit" disabled={!slotOk} className="btn-primary w-full !py-4 text-lg">
          Rezervasiya Göndər
        </button>
      </form>

      <ConfirmationModal booking={submitted} onClose={() => setSubmitted(null)} />
    </>
  );
}

function YesNoField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-white/80">{label}</label>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`flex-1 rounded-xl py-3 text-sm font-semibold transition-colors ${
            value ? "bg-orange text-white" : "bg-white/10 text-white/60"
          }`}
        >
          Bəli
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`flex-1 rounded-xl py-3 text-sm font-semibold transition-colors ${
            !value ? "bg-orange text-white" : "bg-white/10 text-white/60"
          }`}
        >
          Xeyr
        </button>
      </div>
    </div>
  );
}

function ConfirmationModal({
  booking,
  onClose,
}: {
  booking: Booking | null;
  onClose: () => void;
}) {
  const { data } = useApp();
  if (!booking) return null;

  const waLink = buildWhatsAppLink(
    data.content.whatsappNumber,
    formatBookingWhatsApp(booking)
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative max-w-md rounded-3xl border border-white/10 bg-navy-light p-8 text-center"
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-white/60 hover:text-white">
            <X className="h-5 w-5" />
          </button>
          <CheckCircle className="mx-auto h-16 w-16 text-green-400" />
          <h3 className="mt-4 font-display text-2xl font-bold">Rezervasiya Qəbul Edildi!</h3>
          <p className="mt-2 text-white/70">Rezervasiyanız uğurla qeydə alındı.</p>

          <div className="mt-6 space-y-2 rounded-xl bg-white/5 p-4 text-left text-sm">
            <p><strong>Ad:</strong> {booking.fullName}</p>
            <p><strong>Tarix:</strong> {booking.date} — {booking.time}</p>
            <p><strong>Müddət:</strong> {booking.duration} saat</p>
            <p><strong>Tədbir:</strong> {booking.eventType}</p>
            <p><strong>Qiymət:</strong> {booking.totalPrice} AZN</p>
            <p><strong>Status:</strong> Gözləmədə</p>
          </div>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-semibold text-white"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp ilə Təsdiqlə
          </a>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
