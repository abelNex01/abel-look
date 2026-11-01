import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { Link } from "wouter";
import { ArrowUpRight, Instagram } from "lucide-react";
import { INSTAGRAM, INSTAGRAM_DM, INSTAGRAM_HANDLE } from "@/data/site";
import { useBooking } from "@/context/BookingContext";
import { ContactSection } from "@/components/ContactSection";

export function Terms() {
  const { openBooking } = useBooking();

  return (
    <div className="animate-page-in bg-[#FAF9F6] text-[#111110]">
      <PageIntro
        eyebrow="Agreements & Standards"
        title={
          <>
            Terms of
            <br />
            <em className="italic">Service &amp; Booking.</em>
          </>
        }
        description={
          <>
            Clear agreements cultivate calm, unforgettable wedding mornings. These standards govern bridal reservations, Habesha traditional celebrations, editorial photoshoots, trial sessions, and travel policies for Abel Look (<a href={INSTAGRAM} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:opacity-75">{INSTAGRAM_HANDLE}</a>).
          </>
        }
        aside={
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-micro text-ink/40">Studio Location</span>
            <span className="text-[12px] font-medium text-ink">Calgary, AB · Nationwide Travel</span>
          </div>
        }
      />

      <section className="container-luxe pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Navigation sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6 border border-ink/10 bg-white/70 p-6 backdrop-blur-sm">
              <p className="text-[9px] uppercase tracking-wide text-ink/50 font-medium">Terms Index</p>
              <nav className="flex flex-col space-y-3 text-[13px] text-muted">
                <a href="#reservations" className="hover:text-ink transition-colors">1. Bookings &amp; Retainers</a>
                <a href="#trials" className="hover:text-ink transition-colors">2. Bridal Trials &amp; Previews</a>
                <a href="#habesha-bridal" className="hover:text-ink transition-colors">3. Habesha &amp; Multi-Ceremony Services</a>
                <a href="#payments" className="hover:text-ink transition-colors">4. Payment Schedules &amp; Additions</a>
                <a href="#cancellations" className="hover:text-ink transition-colors">5. Cancellations &amp; Date Changes</a>
                <a href="#travel" className="hover:text-ink transition-colors">6. Travel, Banff/Canmore &amp; Flights</a>
                <a href="#hygiene" className="hover:text-ink transition-colors">7. Studio Standards &amp; Sanitation</a>
              </nav>

              <div className="border-t border-ink/10 pt-6">
                <p className="text-[11px] text-muted leading-relaxed">
                  Have questions regarding your celebration timeline or package?
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide uppercase text-ink hover:opacity-70 transition-opacity"
                  >
                    Open Reservation <ArrowUpRight className="h-3 w-3" />
                  </button>
                  <a
                    href={INSTAGRAM_DM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide uppercase text-ink/70 hover:text-ink transition-colors"
                  >
                    <Instagram className="h-3 w-3" /> DM @abel_look
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="lg:col-span-8 space-y-12">
            <Reveal>
              <div id="reservations" className="scroll-mt-32 space-y-4">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 01</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Bookings &amp; Retainers
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    Because Abel Look dedicates full attention to one wedding party per date to ensure calm, meticulous artistry, dates cannot be tentatively reserved or placed on hold without formal confirmation.
                  </p>
                  <p>
                    A reservation is fully secured only upon receipt of an approved service agreement and a non-refundable retainer deposit. The retainer is credited directly towards your total balance.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="trials" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 02</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Bridal Trials &amp; Previews
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    Bridal trials take place at our Calgary studio atelier and are ideally booked 2 to 4 months prior to your wedding day.
                  </p>
                  <p>
                    During the trial, we conduct an in-depth facial architecture assessment, trial skin prep protocols, document lighting and high-definition camera responsiveness, and test veil or headpiece placement. Trials are billed separately unless bundled inside our all-inclusive couture tiers.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="habesha-bridal" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 03</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Traditional Habesha &amp; Multi-Ceremony Services
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    As featured on our Instagram (<a href={INSTAGRAM} target="_blank" rel="noreferrer" className="text-ink underline underline-offset-4">@abel_look</a>), we specialize in traditional Ethiopian &amp; Eritrean wedding celebrations, including Kemis styling, Kebero ceremonies, and Melse receptions.
                  </p>
                  <p>
                    For multi-ceremony weddings requiring look changes, traditional hairstyle adjustments (Sheruba/Albaso coordination), or on-site touch-ups between the white wedding and Melse, custom coverage schedules are agreed upon in advance.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="payments" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 04</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Payment Schedules &amp; Additions
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    The remaining balance for all bridal and group services is due fourteen (14) days prior to the event date. We accept Interac e-Transfer, major credit cards, and verified wire transfers.
                  </p>
                  <p>
                    Any requested morning additions (e.g., additional bridal party makeup, lash extensions, or extended touch-up hours) require lead artist confirmation and must be settled prior to departure.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="cancellations" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 05</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Cancellations &amp; Date Changes
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    Retainers are non-refundable and non-transferable, as prospective clients for your specific date are turned away once reserved.
                  </p>
                  <p>
                    If cancellation occurs within 30 days of the booked date, 50% of the remaining balance is due; cancellations within 14 days require payment of 100% of the contracted total. Date reschedules depend on atelier availability and may require an updated agreement.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="travel" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 06</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Travel, Banff/Canmore &amp; Destination Weddings
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    Travel within the Calgary metropolitan area is included in curated packages. For Rocky Mountain destinations (Banff, Canmore, Lake Louise, Emerald Lake, Kananaskis), Edmonton, or destination weddings across Canada and internationally, travel quotes include mileage, flights, and accommodations where required.
                  </p>
                  <p>
                    Venue parking or hotel valet charges incurred on-site are billed to the final client master invoice.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div id="hygiene" className="scroll-mt-32 space-y-4 pt-6 border-t border-ink/10">
                <span className="text-[9px] uppercase tracking-widest text-ink/40">Section 07</span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink" style={{ fontFamily: "Aquilaf, serif" }}>
                  Studio Standards &amp; Sanitation
                </h2>
                <div className="text-[13px] sm:text-[14px] leading-relaxed text-muted space-y-3">
                  <p>
                    Abel Look upholds hospital-grade sanitation protocols, using disposable palettes, sterilized brushes, and sealed disposables for each client.
                  </p>
                  <p>
                    Clients must disclose all skin sensitivities, allergies, or contagious conditions beforehand. Stylists hold full discretion to withhold application over open wounds or infections to maintain strict health safeguards.
                  </p>
                  <p className="pt-2">
                    Please refer to our{" "}
                    <Link href="/privacy" className="text-ink underline underline-offset-4 hover:opacity-70">
                      Privacy &amp; Discretion Policy
                    </Link>{" "}
                    for information on image usage and data security.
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

export default Terms;