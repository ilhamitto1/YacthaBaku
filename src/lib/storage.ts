"use client";

import { useCallback, useEffect, useState } from "react";
import { STORAGE_KEY, getDefaultData } from "./constants";
import type { AppData, Booking, BookingFormData, CalendarDay, Lead } from "./types";
import { getPriceForDuration } from "./constants";

function loadData(): AppData {
  if (typeof window === "undefined") return getDefaultData();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const defaults = getDefaultData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }
    const parsed = JSON.parse(raw) as AppData;
    return { ...getDefaultData(), ...parsed };
  } catch {
    return getDefaultData();
  }
}

function saveData(data: AppData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useAppData() {
  const [data, setData] = useState<AppData>(getDefaultData());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setData(loadData());
    setLoaded(true);
  }, []);

  const update = useCallback((updater: (prev: AppData) => AppData) => {
    setData((prev) => {
      const next = updater(prev);
      saveData(next);
      return next;
    });
  }, []);

  const addBooking = useCallback(
    (form: BookingFormData) => {
      const totalPrice = getPriceForDuration(form.duration, data.pricing);
      const booking: Booking = {
        id: `bk-${Date.now()}`,
        ...form,
        status: "pending",
        createdAt: new Date().toISOString(),
        totalPrice,
      };
      update((prev) => ({
        ...prev,
        bookings: [booking, ...prev.bookings],
        calendar: prev.calendar.map((day) =>
          day.date === form.date
            ? { ...day, status: "pending" as const }
            : day
        ),
      }));
      return booking;
    },
    [data.pricing, update]
  );

  const updateBookingStatus = useCallback(
    (id: string, status: Booking["status"]) => {
      update((prev) => ({
        ...prev,
        bookings: prev.bookings.map((b) =>
          b.id === id ? { ...b, status } : b
        ),
      }));
    },
    [update]
  );

  const deleteBooking = useCallback(
    (id: string) => {
      update((prev) => ({
        ...prev,
        bookings: prev.bookings.filter((b) => b.id !== id),
      }));
    },
    [update]
  );

  const updateCalendarDay = useCallback(
    (date: string, updates: Partial<CalendarDay>) => {
      update((prev) => ({
        ...prev,
        calendar: prev.calendar.some((d) => d.date === date)
          ? prev.calendar.map((d) =>
              d.date === date ? { ...d, ...updates } : d
            )
          : [...prev.calendar, { date, status: "available", blockedSlots: [], ...updates }],
      }));
    },
    [update]
  );

  const updatePricing = useCallback(
    (pricing: Partial<AppData["pricing"]>) => {
      update((prev) => ({
        ...prev,
        pricing: { ...prev.pricing, ...pricing },
      }));
    },
    [update]
  );

  const updateContent = useCallback(
    (content: Partial<AppData["content"]>) => {
      update((prev) => ({
        ...prev,
        content: { ...prev.content, ...content },
      }));
    },
    [update]
  );

  const addLead = useCallback(
    (lead: Omit<Lead, "id" | "createdAt" | "status">) => {
      const newLead: Lead = {
        id: `ld-${Date.now()}`,
        ...lead,
        status: "Yeni",
        createdAt: new Date().toISOString(),
      };
      update((prev) => ({ ...prev, leads: [newLead, ...prev.leads] }));
      return newLead;
    },
    [update]
  );

  const updateLeadStatus = useCallback(
    (id: string, status: Lead["status"]) => {
      update((prev) => ({
        ...prev,
        leads: prev.leads.map((l) => (l.id === id ? { ...l, status } : l)),
      }));
    },
    [update]
  );

  const updateGallery = useCallback(
    (gallery: AppData["gallery"]) => {
      update((prev) => ({ ...prev, gallery }));
    },
    [update]
  );

  const isSlotAvailable = useCallback(
    (date: string, time: string) => {
      const day = data.calendar.find((d) => d.date === date);
      if (!day) return true;
      if (day.status === "booked") return false;
      if (day.blockedSlots.includes(time)) return false;
      const bookedTimes = data.bookings
        .filter(
          (b) =>
            b.date === date &&
            (b.status === "confirmed" || b.status === "pending")
        )
        .map((b) => b.time);
      return !bookedTimes.includes(time);
    },
    [data.calendar, data.bookings]
  );

  return {
    data,
    loaded,
    update,
    addBooking,
    updateBookingStatus,
    deleteBooking,
    updateCalendarDay,
    updatePricing,
    updateContent,
    addLead,
    updateLeadStatus,
    updateGallery,
    isSlotAvailable,
  };
}

export function getBookingStats(bookings: Booking[]) {
  const now = new Date();
  const todayStr = now.toISOString().split("T")[0];
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const todayBookings = bookings.filter((b) => b.date === todayStr);
  const weekBookings = bookings.filter((b) => new Date(b.date) >= weekStart);
  const monthBookings = bookings.filter((b) => new Date(b.date) >= monthStart);
  const pending = bookings.filter((b) => b.status === "pending");
  const confirmed = bookings.filter((b) => b.status === "confirmed");
  const cancelled = bookings.filter((b) => b.status === "cancelled");
  const monthlyRevenue = monthBookings
    .filter((b) => b.status === "confirmed" || b.status === "completed")
    .reduce((sum, b) => sum + b.totalPrice, 0);

  return {
    todayBookings,
    weekBookings,
    monthBookings,
    pending,
    confirmed,
    cancelled,
    monthlyRevenue,
  };
}
