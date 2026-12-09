import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useContent } from "@/context/ContentContext";

export function ContactSection() {
  const { extra, settings } = useContent();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Bridal Makeup",
    date: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;
    if (web3Key) {
      try {
        const payload = new FormData();
        payload.append("access_key", web3Key);
        payload.append("name", formData.name);
        payload.append("email", formData.email);
        payload.append("service", formData.service);
        payload.append("date", formData.date);
        payload.append("message", formData.message);

        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: payload,
        });
        const data = await res.json();
        if (data.success) {
          setSubmitted(true);
        }
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
      }, 700);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-ink/10 bg-sand/30 py-20 sm:py-28 lg:py-32">
      <div className="container-luxe max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 lg:items-start">
          {/* Left: Title + description */}
          <Reveal>
            <p className="eyebrow text-ink/45">{extra.contactEyebrow}</p>
            <h2
              className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,4.5rem)] font-light leading-[0.9] tracking-[-0.03em] text-ink"
              style={{ fontFamily: "Aquilaf, serif" }}
            >
              {extra.contactHeadingPrefix}<em className="italic">{extra.contactHeadingItalic}</em>
            </h2>
            <p className="mt-6 text-xs sm:text-sm text-muted max-w-sm leading-relaxed">
              {extra.contactDescription}
            </p>
          </Reveal>

          {/* Right: Form — no border/rectangle wrapper */}
          <Reveal delay={100}>
            {submitted ? (
              <div className="py-12 text-center animate-page-in">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ink/5 text-ink">
                  <CheckCircle2 className="h-6 w-6 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-2xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Message Received
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted max-w-sm mx-auto leading-relaxed">
                  Thank you, {formData.name}. We have received your inquiry and will be in touch shortly with availability and details.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", service: "Bridal Makeup", date: "", message: "" });
                  }}
                  className="mt-6 text-[10px] uppercase tracking-wide text-ink underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wide text-ink/60 font-medium">
                      Your Name <span className="text-ink/30">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sofia Rahimi"
                      className="w-full border-b border-ink/20 bg-transparent py-2.5 text-sm text-ink placeholder:text-ink/25 focus:border-ink focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wide text-ink/60 font-medium">
                      Email Address <span className="text-ink/30">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sofia@example.com"
                      className="w-full border-b border-ink/20 bg-transparent py-2.5 text-sm text-ink placeholder:text-ink/25 focus:border-ink focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Service Selection */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wide text-ink/60 font-medium">
                      Service of Interest
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full border-b border-ink/20 bg-transparent py-2.5 text-sm text-ink focus:border-ink focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Bridal Makeup">Bridal Makeup</option>
                      <option value="Traditional Habesha Makeup">Traditional Habesha Makeup</option>
                      <option value="Special Occasion Makeup">Special Occasion Makeup</option>
                      <option value="Photoshoot & Editorial Makeup">Photoshoot & Editorial Makeup</option>
                      <option value="Hair Styling">Hair Styling</option>
                      <option value="Brow & Lash Services">Brow & Lash Services</option>
                      <option value="Henna Art">Henna Art</option>
                      <option value="Makeup Training & Consultation">Makeup Training & Consultation</option>
                    </select>
                  </div>

                  {/* Event Date */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wide text-ink/60 font-medium">
                      Estimated Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full border-b border-ink/20 bg-transparent py-2 text-sm text-ink focus:border-ink focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-[10px] uppercase tracking-wide text-ink/60 font-medium">
                    Your Message / Wedding Details
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your event, location, bridal party count, or styling vision..."
                    className="w-full resize-none border-b border-ink/20 bg-transparent py-2 text-sm text-ink placeholder:text-ink/25 focus:border-ink focus:outline-none transition-colors"
                  />
                </div>

                {/* Footer Controls */}
                <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-ink/10">
                  <p className="text-[11px] text-muted">
                    Prefer direct Instagram DM?{" "}
                    <a
                      href={settings.instagramDm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline underline-offset-4 hover:opacity-70 transition-opacity"
                    >
                      Chat with Abel
                    </a>
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="border border-ink bg-ink text-paper px-8 py-3.5 text-[0.65rem] uppercase tracking-[0.2em] transition-all duration-300 hover:bg-transparent hover:text-ink disabled:opacity-50"
                  >
                    {isSubmitting ? "Sending Note..." : "Send Message"}
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
export default ContactSection;

