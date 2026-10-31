import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { INSTAGRAM_DM } from "@/data/site";

export function Privacy() {
  return (
    <div className="animate-page-in">
      <PageIntro
        eyebrow="Legal & Trust"
        title={
          <>
            Privacy
            <br />
            <em className="italic">Policy.</em>
          </>
        }
        description={
          <>
            We value your intimacy and trust. This policy describes how Abel Look collects, safeguards, and handles your personal information across our website, consultations, and editorial services.
          </>
        }
        aside={
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-micro text-ink/40">Last Updated</span>
            <span className="text-[12px] font-medium text-ink">October 2026</span>
          </div>
        }
      />

      <section className="container-luxe pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Navigation sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6 rounded-2xl border border-stone bg-sand/40 p-6 backdrop-blur-sm">
              <p className="text-[9px] uppercase tracking-wide text-ink/50 font-medium">Policy Index</p>
              <nav className="flex flex-col space-y-3 text-[13px] text-muted">
                <a href="#collection" className="hover:text-ink transition-colors">1. Information We Collect</a>
                <a href="#usage" className="hover:text-ink transition-colors">2. How We Use Information</a>
                <a href="#photos" className="hover:text-ink transition-colors">3. Client Imagery & Editorial Rights</a>
                <a href="#sharing" className="hover:text-ink transition-colors">4. Third-Party Disclosures</a>
                <a href="#security" className="hover:text-ink transition-colors">5. Security & Data Retention</a>
                <a href="#rights" className="hover:text-ink transition-colors">6. Your Rights & Inquiries</a>
              </nav>

              <div className="border-t border-stone pt-6">
                <p className="text-[11px] text-muted leading-relaxed">
                  Have questions about our privacy practices?
                </p>
                <a
                  href={INSTAGRAM_DM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide uppercase text-ink hover:opacity-70 transition-opacity"
                >
                  Contact Studio <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="lg:col-span-8 space-y-12">
            <Reveal>
              <div id="collection" className="scroll-mt-32 space-y-4">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 01</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Information We Collect</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    When you contact Abel Look Atelier, book consultations, or schedule bridal hair & makeup appointments, we collect relevant personal details to facilitate your experience:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong className="text-ink">Contact Details:</strong> Full name, phone number, email address, and event venue or location.</li>
                    <li><strong className="text-ink">Booking Details:</strong> Wedding date, preparation start time, bridal party count, and specific service preferences.</li>
                    <li><strong className="text-ink">Styling & Aesthetic References:</strong> Hair textures, skin sensitivities or allergies, and moodboards/inspirational photographs shared with our stylists.</li>
                    <li><strong className="text-ink">Payment Records:</strong> Retainer receipts and transaction confirmations (we do not store raw credit card numbers; payment processing is handled by compliant PCI-certified processors).</li>
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="usage" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 02</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">How We Use Information</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>We utilize the gathered information exclusively for lawful business operations, including:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Coordinating customized bridal styling timelines, travel itineraries, and team scheduling.</li>
                    <li>Providing accurate cost estimates, contracts, invoices, and service updates.</li>
                    <li>Tailoring cosmetics, skin prep, and hair techniques safely to your individual specifications.</li>
                    <li>Responding promptly to direct inquiries, trial consultations, and client care requests.</li>
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="photos" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 03</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Client Imagery & Editorial Rights</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    Artistry and transparency are fundamental to our craft. During trials and wedding mornings, photography or video clips may be captured for portfolio, editorial, or social media features.
                  </p>
                  <p>
                    We honor personal preferences. If you or members of your bridal party prefer not to have imagery featured publicly on our platforms or portfolio, simply let us know in writing prior to your event day, and we will strictly abide by your wishes.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="sharing" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 04</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Third-Party Disclosures</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    We never sell, rent, or trade your personal information to third-party marketers. Information is only disclosed to trusted associates directly involved in providing your service (such as contracted assistant stylists assisting on your wedding morning) or when required by legal mandate.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="security" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 05</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Security & Data Retention</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    We maintain reasonable administrative, technical, and physical safeguards designed to protect personal information from accidental destruction, loss, unauthorized modification, or disclosure. Client profiles and communications are retained as required to fulfill services, maintain accounting records, and resolve potential disputes.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="rights" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 06</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Your Rights & Inquiries</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    You have the right to request access to the personal data we hold about you, request corrections, or request deletion where permissible by law.
                  </p>
                  <p>
                    For privacy inquiries or to review your information, reach out to us directly or visit our{" "}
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
    </div>
  );
}
export default Privacy;

