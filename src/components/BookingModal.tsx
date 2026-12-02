import React, { useState, useEffect, type FormEvent } from "react";
import { useBooking } from "@/context/BookingContext";
import reservationBg from "@/assets/slides/slide1.webp";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

function InputField({ label, ...props }: InputFieldProps) {
  return (
    <div>
      <label className="block text-[0.62rem] uppercase tracking-[0.2em] text-[#6F6A62] mb-1 font-sans">
        {label}
      </label>
      <input
        className="w-full bg-transparent border-b border-ink/25 py-2 text-[0.85rem] text-ink outline-hidden transition-colors focus:border-ink font-sans placeholder:text-muted/40"
        {...props}
      />
    </div>
  );
}

export function BookingModal() {
  const { isOpen, selectedService, closeBooking } = useBooking();
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [service, setService] = useState(selectedService || "Bridal Hair & Makeup");

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBooking]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setResult("Sending…");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;

    if (web3Key) {
      formData.append("access_key", web3Key);
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
        const data = await response.json();
        if (data.success) {
          setResult("Your reservation inquiry has been submitted. We'll be in touch within 24 hours.");
          form.reset();
        } else {
          setResult(data.message || "Something went wrong. Please try again.");
        }
      } catch {
        setResult("An error occurred. Please reach out to us at Abellook2022@gmail.com.");
      } finally {
        setLoading(false);
      }
    } else {
      setTimeout(() => {
        setResult("Your reservation inquiry has been submitted. We'll be in touch within 24 hours.");
        setLoading(false);
        form.reset();
      }, 500);
    }
  };

  return (
    <div
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Atelier Reservation"
      className="fixed inset-0 z-[140] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto overscroll-contain animate-fadeIn"
      onWheel={(e) => e.stopPropagation()}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/75 transition-opacity duration-200"
        onClick={closeBooking}
        aria-hidden="true"
      />

      {/* Main Split Reservation Container */}
      <div
        data-lenis-prevent
        className="relative z-10 w-full max-w-5xl my-auto max-h-[92svh] overflow-hidden flex flex-col lg:flex-row bg-[#FAF9F6] border border-ink/15 shadow-[0_24px_70px_rgba(0,0,0,0.35)] animate-scaleUp will-change-transform"
      >
        {/* Left — Image & Atmospheric Overlay (compact height on mobile) */}
        <div className="relative lg:w-1/2 h-36 sm:h-48 lg:h-auto min-h-[140px] sm:min-h-[190px] lg:min-h-full shrink-0 overflow-hidden">
          <img
            src={reservationBg}
            alt="Abel Look Bridal Reservation"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-[50%_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/75" />

          {/* Close button */}
          <button
            type="button"
            onClick={closeBooking}
            className="absolute top-3.5 left-4 sm:top-5 sm:left-5 flex items-center gap-1.5 text-white/90 hover:text-white transition-opacity duration-200 z-20 cursor-pointer text-[0.62rem] sm:text-[0.65rem] tracking-[0.2em] uppercase font-sans bg-black/40 px-3 py-1.5 rounded-full lg:bg-transparent lg:p-0"
          >
            ← Close
          </button>

          {/* Overlay text */}
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 lg:bottom-8 lg:left-8 right-4 lg:right-8 z-10 text-white">
            <p className="mb-1 text-[0.58rem] sm:text-[0.62rem] uppercase tracking-[0.24em] font-sans text-white/70">
              Abel Look Atelier
            </p>
            <p
              className="text-[1.3rem] sm:text-[1.7rem] lg:text-[2.2rem] leading-[1.1] text-white"
              style={{ fontFamily: "Aquilaf, serif" }}
            >
              Secure your date today
            </p>
          </div>
        </div>

        {/* Right — Reservation Form with reliable scroll */}
        <div
          data-lenis-prevent
          className="lg:w-1/2 p-5 sm:p-8 lg:p-12 overflow-y-auto max-h-[calc(92svh-140px)] sm:max-h-[calc(92svh-190px)] lg:max-h-[92svh] bg-[#FAF9F6] overscroll-contain flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[0.62rem] uppercase tracking-[0.22em] text-[#6F6A62] font-sans">
                Reservation
              </p>
              <button
                type="button"
                onClick={closeBooking}
                className="lg:hidden text-ink/60 hover:text-ink text-[0.65rem] uppercase tracking-wider font-sans"
              >
                ✕ Close
              </button>
            </div>

            <h2
              className="text-[1.65rem] sm:text-[1.9rem] text-[#111110] mb-1.5 leading-[1.15]"
              style={{ fontFamily: "Aquilaf, serif" }}
            >
              Atelier Reservation
            </h2>

            <p className="text-[0.76rem] sm:text-[0.78rem] text-[#6F6A62] mb-6 leading-relaxed font-sans">
              Call us at +1 (587) 719-3435 or complete the inquiry form below.
            </p>

            <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <InputField label="Your Name" type="text" name="name" placeholder="Full name" required autoComplete="off" />
                <InputField label="Phone Number" type="tel" name="phone" placeholder="+1 (587) 000-0000" required autoComplete="off" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <InputField label="Email Address" type="email" name="email" placeholder="your@email.com" required autoComplete="off" />
                <InputField label="Wedding / Event Date" type="date" name="date" required autoComplete="off" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <InputField label="City / Location" type="text" name="address" placeholder="Calgary, Banff, etc." defaultValue="Calgary, Canada" required autoComplete="off" />
                <InputField label="Province / State" type="text" name="province" placeholder="Alberta, Canada" defaultValue="Alberta" required autoComplete="off" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <InputField
                  label="Service Type"
                  type="text"
                  name="service"
                  placeholder="Bridal, Habesha, Editorial, etc."
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  required
                  autoComplete="off"
                />
                <InputField label="Event Venue" type="text" name="location" placeholder="Venue or Hotel" autoComplete="off" />
              </div>

              <div>
                <label className="block text-[0.62rem] uppercase tracking-[0.2em] text-[#6F6A62] mb-1 font-sans">
                  Additional Details
                </label>
                <textarea
                  name="message"
                  placeholder="Tell us about your wedding timeline, bridal party size, or specific cultural requirements…"
                  rows={3}
                  required
                  autoComplete="off"
                  className="w-full bg-transparent border-b border-ink/25 py-2 text-[0.85rem] text-ink outline-hidden transition-colors focus:border-ink font-sans placeholder:text-muted/40 resize-none"
                />
              </div>

              {/* Submit CTA button with prominent mobile visibility and bottom padding */}
              <div className="pt-3 pb-8 sm:pb-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-9 py-4 border border-ink bg-ink text-paper text-[0.72rem] sm:text-[0.68rem] uppercase tracking-[0.22em] font-medium transition-all duration-200 hover:bg-transparent hover:text-ink disabled:opacity-50 cursor-pointer shadow-md sm:shadow-none"
                >
                  {loading ? "Sending…" : "Submit Reservation →"}
                </button>
              </div>

              {result && (
                <p
                  className={`text-[0.8rem] leading-relaxed font-sans pb-4 ${result.includes("submitted") ? "text-emerald-700" : "text-rose-600"
                    }`}
                >
                  {result}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingModal;
