"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { buildWhatsAppLink } from "@/lib/constants";

export default function ContactPage() {
  const { addLead, data } = useApp();
  const [form, setForm] = useState({ fullName: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead(form);
    setSent(true);
    setForm({ fullName: "", phone: "", message: "" });
  };

  const waLink = buildWhatsAppLink(
    data.content.whatsappNumber,
    "Salam! Yaxta Baku haqqında məlumat almaq istəyirəm."
  );

  return (
    <div className="pt-28">
      <div className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h1 className="font-display text-4xl font-bold md:text-5xl">
              Bizimlə <span className="text-gradient-gold">Əlaqə</span>
            </h1>
            <p className="mt-4 text-white/70">
              Suallarınız var? Bizimlə əlaqə saxlayın.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="card-premium flex items-start gap-4">
                <MapPin className="h-6 w-6 text-orange" />
                <div>
                  <h3 className="font-semibold">Ünvan</h3>
                  <p className="text-white/70">Bakı buxtası, Azərbaycan</p>
                </div>
              </div>
              <div className="card-premium flex items-start gap-4">
                <Phone className="h-6 w-6 text-orange" />
                <div>
                  <h3 className="font-semibold">Telefon</h3>
                  <p className="text-white/70">+994 XX XXX XX XX</p>
                </div>
              </div>
              <div className="card-premium flex items-start gap-4">
                <Mail className="h-6 w-6 text-orange" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-white/70">info@yaxtabaku.az</p>
                </div>
              </div>
              <div className="card-premium flex items-start gap-4">
                <Clock className="h-6 w-6 text-orange" />
                <div>
                  <h3 className="font-semibold">İş saatları</h3>
                  <p className="text-white/70">Hər gün: 10:00 — 22:00</p>
                </div>
              </div>
              <a href={waLink} target="_blank" rel="noopener" className="btn-primary inline-flex w-full justify-center">
                WhatsApp ilə Yaz
              </a>
            </div>

            <form onSubmit={handleSubmit} className="card-premium space-y-4">
              <h3 className="font-display text-xl font-bold">Mesaj Göndər</h3>
              {sent && (
                <p className="rounded-xl bg-green-500/20 p-3 text-sm text-green-400">
                  Mesajınız uğurla göndərildi! Tezliklə sizinlə əlaqə saxlayacağıq.
                </p>
              )}
              <input
                required
                placeholder="Ad və soyad"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
              <input
                required
                type="tel"
                placeholder="Telefon"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <textarea
                required
                rows={4}
                placeholder="Mesajınız..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button type="submit" className="btn-primary w-full">
                <Send className="h-4 w-4" />
                Göndər
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
