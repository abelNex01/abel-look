import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useLocation } from "wouter";
import { searchItems } from "@/data/site";
import { useBooking } from "@/context/BookingContext";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [location, navigate] = useLocation();
  const { openBooking } = useBooking();

  useEffect(() => {
    if (!open) return;

    setQuery("");
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return searchItems;
    return searchItems.filter((item) =>
      `${item.label} ${item.category} ${item.keywords}`.toLowerCase().includes(needle),
    );
  }, [query]);

  if (!open) return null;

  const go = (href: string) => {
    onClose();

    if (href.startsWith("/#")) {
      const hash = href.slice(1);
      if (location === "/") {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        navigate("/");
        window.setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 160);
      }
      return;
    }

    navigate(href);
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center bg-ink/55 px-4 pb-8 pt-24 backdrop-blur-md sm:pt-32"
      role="dialog"
      aria-modal="true"
      aria-label="Search Abel Look"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper shadow-[0_30px_120px_rgba(0,0,0,0.35)]">
        <div className="flex items-center gap-3 border-b border-ink/10 px-5 py-4 sm:px-7">
          <Search className="h-4 w-4 shrink-0 text-ink/50" strokeWidth={1.5} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search bridal, Habesha, pricing…"
            className="h-8 w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/40"
            aria-label="Search the studio"
          />
          <span className="hidden rounded-full border border-ink/15 px-2 py-1 text-[8px] uppercase tracking-wide text-ink/45 sm:block">
            Esc
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink"
            aria-label="Close search"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto px-3 py-3 sm:px-4">
          <p className="px-3 pb-2 pt-1 text-[8px] uppercase tracking-wide text-ink/40">
            {query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Popular right now"}
          </p>

          {results.length === 0 ? (
            <div className="px-3 py-10 text-center">
              <p className="font-serif text-2xl text-ink">Nothing in the archive yet.</p>
              <p className="mt-2 text-xs text-muted">
                Try “bridal”, “Habesha”, “pricing” or send us a note directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openBooking();
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-xs uppercase tracking-micro transition-colors hover:bg-ink hover:text-paper"
              >
                Make an inquiry <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item) => (
                <li key={`${item.category}-${item.label}`}>
                  <button
                    type="button"
                    onClick={() => go(item.href)}
                    className="group flex w-full items-center justify-between gap-4 rounded-2xl px-3 py-3.5 text-left transition-colors hover:bg-sand"
                  >
                    <span className="flex min-w-0 items-baseline gap-3">
                      <span className="w-16 shrink-0 text-[8px] uppercase tracking-wide text-ink/40">
                        {item.category}
                      </span>
                      <span className="truncate font-serif text-[19px] text-ink sm:text-xl">{item.label}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-ink/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      strokeWidth={1.5}
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-ink/10 px-5 py-3 text-xs uppercase tracking-wide text-ink/50 sm:px-7">
          <span>Abel Look · Calgary, Canada</span>
          <span>Private appointments only</span>
        </div>
      </div>
    </div>
  );
}
