import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, Loader2, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { askGemini, type ChatMessage } from "@/lib/geminiService";
import { useBooking } from "@/context/BookingContext";
import { FormattedMessage } from "./FormattedMessage";

export function StudioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const { openBooking } = useBooking();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Welcome to Abel Look Atelier. I am your concierge. How may I assist you with our bridal packages, Habesha cultural artistry, or skincare essentials today?",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  useEffect(() => {
    const handleOpenChat = (e: Event) => {
      const customEvent = e as CustomEvent<{ prompt?: string }>;
      setIsOpen(true);
      if (customEvent.detail?.prompt) {
        handleSend(customEvent.detail.prompt);
      }
    };

    window.addEventListener("open-atelier-chat", handleOpenChat as EventListener);
    return () => {
      window.removeEventListener("open-atelier-chat", handleOpenChat as EventListener);
    };
  }, [messages]);

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input.trim();
    if (!textToSend || loading) return;

    const userMsg: ChatMessage = { role: "user", text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInput("");
    setLoading(true);

    try {
      const reply = await askGemini(messages, textToSend);
      setMessages((prev) => [...prev, { role: "model", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "I am having trouble reaching our Assistant service right now. Please DM us directly on Instagram @abel_look.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button - Positioned bottom right with BackToTop circular size & design */}
      <div className="fixed bottom-6 right-6 z-50 transition-all duration-300">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close atelier concierge" : "Open atelier concierge"}
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-paper/90 border border-stone text-ink shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-ink hover:bg-ink hover:text-paper hover:shadow-[0_12px_36px_rgb(0,0,0,0.12)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
        >
          {/* Online green indicator badge */}
          <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3 z-20">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
          </span>

          {isOpen ? (
            <X
              strokeWidth={1.5}
              className="h-4 w-4 relative z-10 transition-transform duration-300 ease-editorial group-hover:rotate-90"
            />
          ) : (
            <MessageSquare
              strokeWidth={1.5}
              className="h-4 w-4 relative z-10 transition-transform duration-300 ease-editorial group-hover:scale-110"
            />
          )}
        </button>
      </div>

      {/* Floating Chat Modal / Drawer - Centered on mobile screens, anchored to bottom-right on larger screens */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center p-4 sm:items-end sm:justify-end sm:p-6 sm:bottom-20">
            {/* Soft Backdrop overlay without blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-ink/30 pointer-events-auto"
            />

            {/* Chatbot Popup Card - No blur, clean luxury aesthetic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="relative w-full max-w-[420px] max-h-[85vh] sm:max-h-[600px] flex flex-col overflow-hidden rounded-2xl border border-ink/15 bg-paper shadow-[0_28px_80px_rgba(17,17,16,0.32)] pointer-events-auto overscroll-contain"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-ink/10 bg-sand/40 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-semibold tracking-tight text-ink">
                      Atelier Concierge
                    </h3>
                    <p className="font-sans text-[10px] uppercase tracking-wider text-muted">
                      Abel Look Assistant
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full p-1.5 text-muted hover:bg-ink/5 hover:text-ink transition-colors"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Messages Scroll Area */}
              <div
                data-lenis-prevent
                onWheel={(e) => e.stopPropagation()}
                onTouchMove={(e) => e.stopPropagation()}
                className="flex h-[380px] sm:h-[420px] flex-col gap-3.5 overflow-y-auto overscroll-contain p-4"
              >
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex flex-col ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                        msg.role === "user"
                          ? "bg-ink text-paper rounded-br-xs whitespace-pre-wrap"
                          : "border border-ink/10 bg-sand/50 text-ink/90 rounded-bl-xs"
                      }`}
                    >
                      {msg.role === "user" ? (
                        msg.text
                      ) : (
                        <FormattedMessage content={msg.text} />
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-center gap-2 rounded-2xl border border-ink/10 bg-sand/50 px-4 py-2 text-xs text-muted w-max">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>One moment, please...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Footer with Reservation Callout & Input Box */}
              <div className="border-t border-ink/10 bg-sand/30 p-3">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-[10px] text-muted">Ready to reserve a date?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      openBooking();
                    }}
                    className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-ink hover:underline"
                  >
                    Book Trial <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-2 rounded-full border border-ink/20 bg-white px-3 py-1.5 shadow-xs focus-within:border-ink transition-colors"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about bridal looks, pricing, gallery..."
                    className="flex-1 bg-transparent text-xs text-ink placeholder:text-muted/60 focus:outline-hidden"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-paper transition-opacity disabled:opacity-30 hover:opacity-90"
                    aria-label="Send message"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
