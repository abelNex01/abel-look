import type { ReactNode } from "react";
import { Link } from "wouter";

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
};

export function PageIntro({ eyebrow, title, description, aside }: PageIntroProps) {
  return (
    <section className="container-luxe pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pt-16">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="text-[8px] uppercase tracking-wide text-ink/40 transition-colors hover:text-ink"
        >
          Home
        </Link>
        <span className="h-px w-5 bg-ink/20" />
        <span className="text-[8px] uppercase tracking-wide text-ink/60">{eyebrow}</span>
      </div>

      <div className="mt-10 grid gap-8 border-b border-ink/10 pb-12 sm:mt-14 sm:pb-16 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-8">
          <h1 className="max-w-5xl font-serif text-[clamp(3.1rem,7.6vw,7.4rem)] font-light leading-[0.84] tracking-[-0.035em] text-ink">
            {title}
          </h1>
        </div>

        <div className="lg:col-span-4 lg:pl-2">
          {description && (
            <div className="max-w-md text-[12px] leading-[1.85] text-muted sm:text-[13px]">{description}</div>
          )}
          {aside && <div className="mt-7">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
