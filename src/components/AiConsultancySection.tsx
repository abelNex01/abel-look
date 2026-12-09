import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useContent } from "@/context/ContentContext";

const QUICK_TOPICS = [
  {
    label: "Skin Prep",
    prompt: "How many months prior should I begin skin prep before my wedding date?",
  },
  {
    label: "Habesha Timing",
    prompt: "What is the best timeline for Melse and traditional Habesha bridal makeup?",
  },
  {
    label: "Veil & Hair",
    prompt: "How do I choose between an intricate updo versus soft waves with a long cathedral veil?",
  },
];

export function AiConsultancySection() {
  const { extra } = useContent();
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
    <section className="border-t border-ink/10 bg-[#F5F4F0] py-20 sm:py-28">
      <div className="container-luxe max-w-2xl text-center">
        <Reveal direction="up">
          <p className="eyebrow text-ink/45">{extra.aiEyebrow}</p>
          <h2
            className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,4.2rem)] font-light leading-[0.95] tracking-[-0.03em] text-ink"
            style={{ fontFamily: "Aquilaf, serif" }}
          >
            {extra.aiHeadingPrefix}<em className="italic">{extra.aiHeadingItalic}</em>
          </h2>
        </Reveal>

        <Reveal direction="up" delay={100} className="mt-10 sm:mt-12">
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 border-b border-ink/25 pb-3 transition-colors focus-within:border-ink"
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={extra.aiPlaceholder}
              className="w-full bg-transparent text-sm sm:text-base font-light text-ink placeholder:text-muted/50 outline-none"
            />
            <button
              type="submit"
              aria-label="Ask Atelier"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-ink hover:opacity-65 transition-opacity shrink-0 cursor-pointer"
            >
              <span>Ask</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic.label}
                type="button"
                onClick={() => triggerChat(topic.prompt)}
                className="text-[11px] uppercase tracking-[0.18em] text-ink/50 hover:text-ink transition-colors cursor-pointer"
              >
                {topic.label}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AiConsultancySection;
