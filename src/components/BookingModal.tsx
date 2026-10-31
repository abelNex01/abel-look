import { useEffect, useState, type FormEvent } from "react";
import { X, CheckCircle2, ArrowUpRight, Sparkles, Calendar, MapPin, User, Mail, Phone } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { INSTAGRAM, INSTAGRAM_HANDLE } from "@/data/site";

const servicesList = [
  "Bridal Makeup",
  "Traditional Habesha Makeup",
  "Special Occasion Makeup",
  "Photoshoot & Editorial Makeup",
  "Hair Styling",
  "Brow & Lash Services",
  "Henna Art",
  "Makeup Training & Consultation",
];

export function BookingModal() {
  const { isOpen, selectedService, closeBooking } = useBooking();

  const [service, setService] = useState(selectedService || servicesList[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [city, setCity] = useState("Calgary, Canada");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (selectedService) {
      const match = servicesList.find((s) =>
        s.toLowerCase().includes(selectedService.toLowerCase())
      );
      if (match) setService(match);
      else setService(selectedService);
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setPhone("");
    setDate("");
    setNotes("");
    closeBooking();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 md:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/75 backdrop-blur-md transition-opacity duration-300"
        onClick={closeBooking}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="animate-modal-in relative z-10 w-full max-w-2xl overflow-hidden border border-ink/15 bg-paper shadow-[0_35px_90px_rgba(0,0,0,0.35)]">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-ink/10 bg-sand/60 px-6 py-5 sm:px-8">
          <div>
            <p className="eyebrow text-ink/50">Private Atelier Inquiries</p>
            <h2 className="mt-1 font-serif text-2xl font-light tracking-tight text-ink sm:text-3xl">
              Reserve Your Date
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            className="group -mr-2 rounded-full p-2.5 text-ink/50 transition-colors hover:bg-ink/5 hover:text-ink"
            aria-label="Close modal"
          >
            <X className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="max-h-[80vh] overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          {submitted ? (
            <div className="py-8 text-center sm:py-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-serif text-3xl font-light text-ink">
                Inquiry Received
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                Thank you, <span className="font-semibold text-ink">{name}</span>. Your date request for <span className="font-semibold text-ink">{date || "your celebration"}</span> has been safely delivered. We review every booking personally and reply within 24–48 hours.
              </p>
              <div className="mt-8 flex justify-center gap-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full bg-ink px-8 py-3.5 text-xs font-medium uppercase tracking-micro text-paper transition-colors hover:bg-ink/85"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-medium uppercase tracking-micro text-ink/70">
                  Select Service
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {servicesList.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setService(item)}
                      className={`flex items-center justify-between border px-4 py-3 text-left text-xs uppercase tracking-micro transition-all ${
                        service === item
                          ? "border-ink bg-ink text-paper font-semibold shadow-sm"
                          : "border-ink/15 bg-white text-ink/75 hover:border-ink/40"
                      }`}
                    >
                      <span className="truncate">{item}</span>
                      {service === item && <Sparkles className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-medium uppercase tracking-micro text-ink/70">
                    Your Name *
                  </label>
                  <div className="relative mt-1.5">
                    <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
                    <input
                      id="modal-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full border border-ink/15 bg-white py-3 pl-10 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-ink"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-email" className="block text-xs font-medium uppercase tracking-micro text-ink/70">
                    Email Address *
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
                    <input
                      id="modal-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full border border-ink/15 bg-white py-3 pl-10 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-ink"
                    />
                  </div>
                </div>
              </div>

              {/* Phone & Date */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-medium uppercase tracking-micro text-ink/70">
                    Phone / Mobile
                  </label>
                  <div className="relative mt-1.5">
                    <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
                    <input
                      id="modal-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(403) 000-0000"
                      className="w-full border border-ink/15 bg-white py-3 pl-10 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-ink"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-date" className="block text-xs font-medium uppercase tracking-micro text-ink/70">
                    Desired Date *
                  </label>
                  <div className="relative mt-1.5">
                    <Calendar className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
                    <input
                      id="modal-date"
                      required
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full border border-ink/15 bg-white py-3 pl-10 pr-4 text-sm text-ink outline-none transition-colors focus:border-ink"
                    />
                  </div>
                </div>
              </div>

              {/* Location (Calgary & Canada focus) */}
              <div>
                <label htmlFor="modal-city" className="block text-xs font-medium uppercase tracking-micro text-ink/70">
                  Location (Canada)
                </label>
                <div className="relative mt-1.5">
                  <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
                  <input
                    id="modal-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Calgary, Banff, Canmore, Toronto, etc."
                    className="w-full border border-ink/15 bg-white py-3 pl-10 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-ink"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="modal-notes" className="block text-xs font-medium uppercase tracking-micro text-ink/70">
                  Notes / Timeline / Party Size
                </label>
                <textarea
                  id="modal-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share details about your day, number of guests needing hair/makeup, or specific timing requirements..."
                  className="mt-1.5 w-full border border-ink/15 bg-white p-3.5 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-ink"
                />
              </div>

              {/* Submit */}
              <div className="flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-5 sm:flex-row">
                <p className="text-xs text-muted">
                  Replies sent within 24–48 hours · Calgary, Canada
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-3.5 text-xs font-medium uppercase tracking-micro text-paper transition-all hover:bg-ink/85 disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? "Submitting..." : "Send Request"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

