import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { Link } from "wouter";
import { ArrowUpRight, Instagram } from "lucide-react";
import { INSTAGRAM, INSTAGRAM_DM, INSTAGRAM_HANDLE } from "@/data/site";
import { ContactSection } from "@/components/ContactSection";

export function Privacy() {
  return (
    <div className="animate-page-in bg-[#FAF9F6] text-[#111110]">
      <PageIntro
        eyebrow="Client Care & Discretion"
        title={
          <>
            Privacy &amp;
            <br />
            <em className="italic">Discretion Policy.</em>
          </>
        }
        description={
          <>
            At Abel Look (<a href={INSTAGRAM} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:opacity-75">{INSTAGRAM_HANDLE}</a>), client intimacy, privacy, and artistic integrity are sacred. This policy outlines how we safeguard your personal information, consultation records, and wedding imagery across all our bridal, Habesha ceremonial, editorial, and beauty services.
          </>
        }
        aside={
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-micro text-ink/40">Studio Atelier</span>
            <span className="text-[12px] font-medium text-ink">Calgary, Canada · Worldwide Travel</span>
          </div>
        }
      />

      <section className="container-luxe pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Navigation sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6 border border-ink/10 bg-white/70 p-6 backdrop-blur-sm">
              <p className="text-[9px] uppercase tracking-wide text-ink/50 font-medium">Policy Index</p>
              <nav className="flex flex-col space-y-3 text-[13px] text-muted">
                <a href="#collection" className="hover:text-ink transition-colors">1. Information We Collect</a>
                <a href="#services-data" className="hover:text-ink transition-colors">2. Bridal &amp; Service Customization</a>
                <a href="#editorial-consent" className="hover:text-ink transition-colors">3. Instagram &amp; Editorial Image Rights</a>
                <a href="#confidentiality" className="hover:text-ink transition-colors">4. Non-Disclosure &amp; VIP Discretion</a>
                <a href="#data-security" className="hover:text-ink transition-colors">5. Security, Payments &amp; Retention</a>
                <a href="#client-rights" className="hover:text-ink transition-colors">6. Your Rights &amp; Studio Inquiries</a>
              </nav>

              <div className="border-t border-ink/10 pt-6">
                <p className="text-[11px] text-muted leading-relaxed">
                  Direct client inquiries or requests regarding your bridal portraits and data:
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={INSTAGRAM_DM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide uppercase text-ink hover:opacity-70 transition-opacity"
                  >
                    <Instagram className="h-3 w-3" /> Direct Message @abel_look
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide uppercase text-ink/70 hover:text-ink transition-colors"
                  >
                    Atelier Contact Form <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="lg:col-span-8 space-y-12">
            <Reveal>
              <div id="collection" className="scroll-mt-32 space-y-4">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 01</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Information We Collect
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    When you inquire, schedule a trial, book our bridal services, or purchase from our boutique, Abel Look Atelier collects necessary information to provide an unhurried, tailor-made experience:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong className="text-ink">Contact Details:</strong> Full name, telephone number, email, and prep location/hotel venue across Calgary, Banff, Canmore, or destination cities.</li>
                    <li><strong className="text-ink">Event Logistics:</strong> Wedding date, veil/ceremony schedule, bridal party count, and specific cultural timelines (e.g., Kebero, Melse, or reception entrance).</li>
                    <li><strong className="text-ink">Artistry Specifications:</strong> Skin undertones, sensitivity/allergy notes, hair texture, Kemis color schemes, headpiece styling preferences, and visual references.</li>
                    <li><strong className="text-ink">Transaction Confirmations:</strong> Dates and verification receipts of retainers and final payments (processed through secure, PCI-compliant payment gateways; we never store raw card numbers).</li>
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="services-data" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 02</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Bridal &amp; Service Customization
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    We use your details strictly to curate your bridal experience and ensure seamless morning artistry:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Developing personalized morning timelines and allocating team artists for bridal parties.</li>
                    <li>Custom formulation and sanitation of cosmetic kits matching your skin type and wedding climate.</li>
                    <li>Coordinating travel schedules, touch-up intervals, and traditional Ethiopian Habesha bridal transitions.</li>
                    <li>Sending booking confirmations, invoices, preparation guides, and customer care follow-ups.</li>
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="editorial-consent" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 03</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Instagram &amp; Editorial Image Rights (@abel_look)
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    As showcased on our official Instagram page (<a href={INSTAGRAM} target="_blank" rel="noreferrer" className="text-ink underline underline-offset-4">@abel_look</a>), we frequently document behind-the-scenes transformations, high-definition bridal portraits, traditional Habesha bridal styling, and editorial photoshoots.
                  </p>
                  <p>
                    <strong className="text-ink">Respecting Your Privacy:</strong> We deeply respect brides and families who prefer private ceremonies. If you, your spouse, or members of your bridal party prefer not to have your images or videos published on Instagram, our website, or marketing channels, simply notify us in writing prior to your wedding day. We honor all privacy and embargo requests without hesitation.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="confidentiality" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 04</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Non-Disclosure &amp; VIP Discretion
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    We never sell, rent, monetize, or trade client information to advertisers or marketing third parties. We treat all personal details, guest lists, and event locations with strict confidentiality.
                  </p>
                  <p>
                    Information is shared only with verified members of the Abel Look team who are directly assisting on your event day, or when required by Canadian law.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="data-security" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 05</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Security, Payments &amp; Retention
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    We maintain rigorous electronic and organizational safeguards to protect your personal details against unauthorized access, loss, or misuse. Consultation notes and invoices are kept securely only as long as necessary to fulfill professional services, accounting compliance, and future touch-up references.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="client-rights" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 06</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Your Rights &amp; Studio Inquiries
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    You have the right to request access to the personal data we hold about you, request amendments, or request the removal of published media from our social media pages.
                  </p>
                  <p>
                    For inquiries, message us directly via Instagram at <a href={INSTAGRAM_DM} target="_blank" rel="noreferrer" className="text-ink font-medium underline underline-offset-4">@abel_look</a> or review our{" "}
                    <Link href="/terms" className="text-ink underline underline-offset-4 hover:opacity-70">
                      Terms of Service
                    </Link>.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}

export default Privacy;