import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { INSTAGRAM_DM } from "@/data/site";
import { useBooking } from "@/context/BookingContext";

export function Terms() {
  const { openBooking } = useBooking();

  return (
    <div className="animate-page-in">
      <PageIntro
        eyebrow="Agreements & Standards"
        title={
          <>
            Terms of
            <br />
            <em className="italic">Service.</em>
          </>
        }
        description={
          <>
            Clear agreements cultivate calm wedding mornings. These terms govern reservations, trial sessions, payment schedules, cancellations, and editorial commitments with Abel Look.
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
              <p className="text-[9px] uppercase tracking-wide text-ink/50 font-medium">Terms Index</p>
              <nav className="flex flex-col space-y-3 text-[13px] text-muted">
                <a href="#reservations" className="hover:text-ink transition-colors">1. Bookings & Retainers</a>
                <a href="#trials" className="hover:text-ink transition-colors">2. Bridal Trials & Consultations</a>
                <a href="#payments" className="hover:text-ink transition-colors">3. Payment Schedules</a>
                <a href="#cancellations" className="hover:text-ink transition-colors">4. Cancellations & Rescheduling</a>
                <a href="#travel" className="hover:text-ink transition-colors">5. Travel, Parking & Accommodations</a>
                <a href="#liability" className="hover:text-ink transition-colors">6. Health, Allergies & Liability</a>
              </nav>

              <div className="border-t border-stone pt-6">
                <p className="text-[11px] text-muted leading-relaxed">
                  Ready to secure your date with custom terms?
                </p>
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide uppercase text-ink hover:opacity-70 transition-opacity"
                >
                  Inquire Now <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="lg:col-span-8 space-y-12">
            <Reveal>
              <div id="reservations" className="scroll-mt-32 space-y-4">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 01</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Bookings & Retainers</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    Due to the bespoke nature of our bridal work and high demand across peak wedding seasons, dates cannot be held tentatively.
                  </p>
                  <p>
                    A booking is officially confirmed only upon receipt of a signed bridal agreement along with a non-refundable retainer deposit. Retainers are applied toward your final service total.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="trials" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 02</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Bridal Trials & Consultations</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    Trials are recommended between 2 to 4 months prior to your wedding day. Trials take place at our Calgary studio or an agreed location and include in-depth skin evaluation, hair texture analysis, veil/accessory placement, and step-by-step photography.
                  </p>
                  <p>
                    Trial session fees are billed separately unless explicitly bundled within a bespoke couture package tier.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="payments" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 03</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Payment Schedules</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    The outstanding balance for your bridal booking is due fourteen (14) days prior to the wedding date. We accept Interac e-Transfer, major credit cards, and direct bank transfers.
                  </p>
                  <p>
                    Any day-of additions (such as touch-up hours or additional bridal party hairstyles) are subject to stylist availability and must be settled prior to artist departure.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="cancellations" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 04</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Cancellations & Rescheduling</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    All retainers are strictly non-refundable and non-transferable as dates are reserved exclusively, turning away other prospective bridal parties.
                  </p>
                  <p>
                    In the event of cancellation within 30 days of the booked event, 50% of the remaining balance remains payable. Cancellations made within 14 days require payment in full. Date changes are subject to studio availability and may incur a rebooking fee.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="travel" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 05</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Travel, Parking & Accommodations</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    Travel within the Calgary city core is included in select full-day bridal packages. Travel to mountain destinations (Banff, Canmore, Lake Louise, Kananaskis), Edmonton, or international destination weddings is calculated based on mileage and logistics.
                  </p>
                  <p>
                    Hotel valet/parking fees incurred at bridal prep suites are billed directly to the client invoice. If start times require artist arrival before 6:00 AM, overnight lodging near the bridal venue may be required.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="liability" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 06</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink">Health, Allergies & Liability</h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    All clients and bridal party members must disclose known skin sensitivities, product allergies, or contagious conditions (including cold sores or conjunctivitis) prior to application.
                  </p>
                  <p>
                    Abel Look maintains hospital-grade hygiene and sanitized tooling. Stylists reserve the right to decline application on broken skin or contagious areas for client and team safety. Abel Look is not liable for allergic reactions resulting from undisclosed sensitivities.
                  </p>
                  <p className="pt-2">
                    Review our{" "}
                    <Link href="/privacy" className="text-ink underline underline-offset-4 hover:opacity-70">
                      Privacy Policy
                    </Link>{" "}
                    for details on how your booking records are stored.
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
export default Terms;

