"use client";

import { useApp } from "@/context/AppContext";
import { TIME_SLOTS } from "@/lib/constants";

interface Props {
  selectedDate: string;
  selectedTime: string;
  onDateSelect: (date: string) => void;
  onTimeSelect: (time: string) => void;
}

export function AvailabilityCalendar({
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
}: Props) {
  const { data, isSlotAvailable } = useApp();
  const today = new Date();
  const days = data.calendar.slice(0, 30);

  const getStatusColor = (status: string) => {
    if (status === "available") return "bg-green-500/20 border-green-500/40 text-green-400";
    if (status === "booked") return "bg-red-500/20 border-red-500/40 text-red-400";
    return "bg-yellow-500/20 border-yellow-500/40 text-yellow-400";
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <h3 className="mb-4 font-display text-lg font-bold">Mövcudluq Təqvimi</h3>

      <div className="mb-4 flex flex-wrap gap-3 text-xs">
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full bg-green-500/40" /> Boş</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full bg-red-500/40" /> Rezerv olunub</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full bg-yellow-500/40" /> Gözləmədə</span>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {["B.e","Ç.a","Ç","C.a","C","Ş","B"].map((d) => (
          <div key={d} className="text-center text-xs text-white/40 py-1">{d}</div>
        ))}
        {days.map((day) => {
          const d = new Date(day.date);
          const isPast = d < new Date(today.toISOString().split("T")[0]);
          const isSelected = selectedDate === day.date;
          const selectable = day.status === "available" && !isPast;

          return (
            <button
              key={day.date}
              type="button"
              disabled={!selectable}
              onClick={() => selectable && onDateSelect(day.date)}
              className={`rounded-lg border p-1.5 text-xs transition-all sm:p-2 sm:text-sm ${
                getStatusColor(day.status)
              } ${isSelected ? "ring-2 ring-orange" : ""} ${
                !selectable ? "cursor-not-allowed opacity-40" : "hover:scale-105"
              }`}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>

      {selectedDate && (
        <div className="mt-6">
          <label className="mb-2 block text-sm font-medium text-white/80">
            Saat seç — {selectedDate}
          </label>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {TIME_SLOTS.map((time) => {
              const available = isSlotAvailable(selectedDate, time);
              return (
                <button
                  key={time}
                  type="button"
                  disabled={!available}
                  onClick={() => available && onTimeSelect(time)}
                  className={`rounded-lg py-2 text-sm font-medium transition-all ${
                    selectedTime === time
                      ? "bg-orange text-white"
                      : available
                      ? "bg-white/10 hover:bg-white/20"
                      : "bg-red-500/10 text-red-400/50 cursor-not-allowed line-through"
                  }`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
