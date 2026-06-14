import { Suspense } from "react";
import { BookingForm } from "@/components/BookingForm";

export default function BookingPage() {
  return (
    <div className="pt-28">
      <div className="section-padding">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <h1 className="font-display text-4xl font-bold md:text-5xl">
              Onlayn <span className="text-gradient-gold">Rezervasiya</span>
            </h1>
            <p className="mt-4 text-white/70">
              Formu doldurun, boş tarixi seçin və rezervasiyanızı təsdiqləyin.
            </p>
          </div>
          <Suspense fallback={<div className="text-center text-white/60">Yüklənir...</div>}>
            <BookingForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
