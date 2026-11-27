import { useState, type FormEvent } from "react";
import { Sparkles, ArrowRight, CornerDownLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const CURATED_INQUIRIES = [
  {
    topic: "Bridal Skin Prep",
    prompt: "How many months prior should I begin skin prep before my wedding date?",
  },
  {
    topic: "Habesha Ceremony Timing",
    prompt: "What is the best timeline for Melse and traditional Habesha bridal makeup?",
  },
  {
    topic: "Veil & Hair Harmony",
    prompt: "How do I choose between an intricate updo versus soft waves with a long cathedral veil?",
  },
  {
    topic: "Touch-up Kits",
    prompt: "What should I have in my bridal evening touch-up kit for tear-proof glam?",
  },
];

export function AiConsultancySection() {
  const [question, setQuestion] = useState("");

  const triggerChat = (promptText: string) => {
    window.dispatchEvent(
      new CustomEvent("open-atelier-chat", {
        detail: { prompt: promptText },
      })
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!question.trim()) {
      triggerChat("Hello! I would love an editorial beauty consultation.");
    } else {
      triggerChat(question.trim());
      setQuestion("");
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#181615] text-[#F5F4F0] py-24 sm:py-32 border-t border-b border-[#2C2926]">
      {/* Subtle organic light gradient vignette */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(217,192,168,0.08)_0%,transparent_70%)]" />

      <div className="container-luxe relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header pill & badge */}
          <Reveal direction="up">
            <div className="flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D9C0A8]/20 bg-[#252220] mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D9C0A8] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D9C0A8]" />
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#D9C0A8]">
                  Private Atelier AI Concierge
                </span>
              </div>

              <h2 className="font-serif text-[clamp(2.6rem,5.5vw,5rem)] font-light leading-[0.94] tracking-[-0.03em] text-[#FAF8F5]">
                Consult the <em className="italic text-[#D9C0A8]/90 font-light">Atelier</em>
              </h2>

              <p className="mt-5 max-w-xl text-xs sm:text-sm text-[#BDB5AB] font-light leading-relaxed tracking-[0.01em]">
                An intelligent aesthetic companion trained on Abel Look&apos;s editorial standards, Habesha bridal timelines, and luxury skin rituals. Ask anything in confidence.
              </p>
            </div>
          </Reveal>

          {/* Minimalist interactive input console */}
          <Reveal direction="up" delay={150} className="mt-12 sm:mt-14">
            <form
              onSubmit={handleSubmit}
              className="group relative rounded-2xl sm:rounded-3xl border border-[#3A3632] bg-[#211E1C]/90 p-2 sm:p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 focus-within:border-[#D9C0A8]/60 focus-within:bg-[#24201D]"
            >
              <div className="flex items-center gap-3 px-3 py-1 sm:py-2">
                <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-[#D9C0A8]/70 shrink-0 transition-transform duration-300 group-focus-within:rotate-12 group-focus-within:text-[#D9C0A8]" />
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask about skin prep, veil pairing, or ceremony timing…"
                  className="w-full bg-transparent text-sm sm:text-base font-light text-[#FAF8F5] placeholder:text-[#6E6862] outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit inquiry"
                  className="inline-flex h-10 px-4 sm:px-5 items-center justify-center gap-2 rounded-full bg-[#D9C0A8] text-[#181615] text-[11px] uppercase tracking-[0.16em] font-medium transition-all duration-300 hover:bg-white hover:shadow-[0_0_24px_rgba(217,192,168,0.4)] shrink-0 cursor-pointer"
                >
                  <span className="hidden sm:inline">Ask Atelier</span>
                  <CornerDownLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </Reveal>

          {/* Curated inquiry prompt chips */}
          <Reveal direction="up" delay={250} className="mt-8">
            <div className="text-center mb-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A736B]">
                Or select a curated inquiry
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CURATED_INQUIRIES.map((item, idx) => (
                <motion.button
                  key={item.topic}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => triggerChat(item.prompt)}
                  className="group flex flex-col items-start text-left p-4 sm:p-5 rounded-xl border border-[#2F2B27] bg-[#1E1B19]/70 hover:bg-[#25221F] hover:border-[#D9C0A8]/40 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between w-full mb-1.5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#D9C0A8] font-sans">
                      0{idx + 1} — {item.topic}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#6E6862] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#D9C0A8]" />
                  </div>
                  <p className="text-xs text-[#CDC6BD] font-light leading-relaxed group-hover:text-[#FAF8F5] transition-colors">
                    &ldquo;{item.prompt}&rdquo;
                  </p>
                </motion.button>
              ))}
            </div>
          </Reveal>

          {/* Bottom subtle note */}
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => triggerChat("Tell me about your bridal packages and booking steps.")}
              className="text-[11px] text-[#8C8379] hover:text-[#D9C0A8] transition-colors tracking-[0.05em] underline underline-offset-4 cursor-pointer font-light"
            >
              Prefer a general chat? Open the Concierge directly &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AiConsultancySection;
