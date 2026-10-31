import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { Signup } from "@/components/Signup";
import { useBooking } from "@/context/BookingContext";
import cardbg from "@/assets/footerbg.jpg";

const socialLinks = [
  {
    href: "https://www.instagram.com/abel_look/",
    label: "Instagram",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 2 .2 2.5.4.6.2 1 .5 1.5 1 .5.5.8.9 1 1.5.2.5.3 1.3.4 2.5.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 2-.4 2.5-.2.6-.5 1-1 1.5-.5.5-.9.8-1.5 1-.5.2-1.3.3-2.5.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-2-.2-2.5-.4-.6-.2-1-.5-1.5-1-.5-.5-.8-.9-1-1.5-.2-.5-.3-1.3-.4-2.5C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-2 .4-2.5.2-.6.5-1 1-1.5.5-.5.9-.8 1.5-1 .5-.2 1.3-.3 2.5-.4C8.4 2.2 8.8 2.2 12 2.2m0-2.2C8.7 0 8.3 0 7 0 5.6 0 4.6.1 3.8.3c-.9.2-1.7.5-2.5 1.3C.5 2.4.2 3.2 0 4.1-.2 4.9 0 5.9 0 7.3 0 8.6 0 9 0 12s0 3.4.1 4.7c.1 1.4.3 2.4.5 3.2.2.9.5 1.7 1.3 2.5.8.8 1.6 1.1 2.5 1.3.9.2 1.9.4 3.2.5 1.3.1 1.7.1 4.7.1s3.4 0 4.7-.1c1.4-.1 2.4-.3 3.2-.5.9-.2 1.7-.5 2.5-1.3.8-.8 1.1-1.6 1.3-2.5.2-.9.4-1.9.5-3.2.1-1.3.1-1.7.1-4.7s0-3.4-.1-4.7c-.1-1.4-.3-2.4-.5-3.2-.2-.9-.5-1.7-1.3-2.5-.8-.8-1.6-1.1-2.5-1.3-.9-.2-1.9-.4-3.2-.5C15.6.1 15.2 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.6a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
      </svg>
    ),
  },
  {
    href: "https://www.tiktok.com/@abel_look",
    label: "TikTok",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.75 2h3.5a5.75 5.75 0 0 0 5.75 5.75v3a8.75 8.75 0 0 1-6-2.25v8.5a6.75 6.75 0 1 1-6.75-6.75v3a3.75 3.75 0 1 0 3.75 3.75V2z" />
      </svg>
    ),
  },
  {
    href: "https://youtube.com/@abel_look",
    label: "YouTube",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.5 6.2s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.4-1C17.4 2.5 12 2.5 12 2.5h0s-5.4 0-8.2.4c-.5.1-1.5.1-2.4 1-.7.7-.9 2.3-.9 2.3S0 8.1 0 9.9v1.8c0 1.8.2 3.7.2 3.7s.2 1.6.9 2.3c.9.9 2.1.9 2.6 1 1.9.2 8 .4 8 .4s5.4 0 8.2-.4c.5-.1 1.5-.1 2.4-1 .7.7.9-2.3.9-2.3s.2-1.9.2-3.7V9.9c0-1.8-.2-3.7-.2-3.7zM9.5 15.1V8.8l6.3 3.2-6.3 3.1z" />
      </svg>
    ),
  },
  {
    href: "https://facebook.com/abel_look",
    label: "Facebook",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-2.9h2.4V9.8c0-2.4 1.4-3.7 3.5-3.7 1 0 2 .2 2 .2v2.3h-1.1c-1.1 0-1.5.7-1.5 1.5v1.8H17l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" />
      </svg>
    ),
  },
];

export function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer style={{ backgroundColor: "#35292d" }}>
      {/* Cinematic CTA Banner */}
      <Reveal>
        <div
          className="relative w-full px-8 md:px-16 lg:px-24 py-24 md:py-32 lg:py-40 flex items-center"
          style={{
            backgroundImage: `url(${cardbg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Dark gradient overlay for readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.25) 100%)",
            }}
          />

          <div className="relative z-10 w-full max-w-3xl">
            <p
              className="uppercase text-[0.7rem] tracking-[0.25em] mb-6"
              style={{ color: "#888" }}
            >
              Ready to begin?
            </p>

            <h2
              className="text-[#f2e4d4] mb-10 leading-[1.05]"
              style={{
                fontFamily: "Aquilaf, serif",
                fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
                letterSpacing: "0.01em",
              }}
            >
              Unveil your beauty
              <br />
              Embrace your elegance
            </h2>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => openBooking()}
                className="px-8 py-3.5 border text-[0.65rem] uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white hover:text-black"
                style={{
                  borderColor: "rgba(255,255,255,0.6)",
                  color: "#fff",
                }}
              >
                Make a Reservation
              </button>

              <button
                type="button"
                onClick={() => openBooking()}
                className="px-8 py-3.5 border text-[0.65rem] uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white hover:text-black"
                style={{
                  borderColor: "rgba(255,255,255,0.25)",
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Main Footer Body */}
      <div className="px-8 md:px-16 lg:px-24 pt-20 pb-12">
        <Reveal>
          <div
            className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-16"
            style={{ borderBottom: "1px solid #2a2a2a" }}
          >
            {/* Left: Brand + Newsletter */}
            <div className="md:col-span-6 lg:col-span-5 flex flex-col max-w-sm">
              <Link href="/">
                <span
                  className="font-serif text-2xl tracking-[0.25em] text-white block mb-2 select-none"
                  style={{ fontFamily: "Aquilaf, serif" }}
                >
                  ABEL LOOK
                </span>
              </Link>
              <p
                className="text-[0.75rem] leading-relaxed mb-8"
                style={{ color: "#777" }}
              >
                Bridal &amp; editorial beauty atelier based in Calgary, Canada.
              </p>

              <p className="uppercase text-[0.65rem] tracking-[0.2em] text-white mb-2 font-medium">
                Newsletter
              </p>
              <p
                className="text-[0.8rem] leading-relaxed mb-4"
                style={{ color: "#888" }}
              >
                Stay updated with our latest bridal and editorial work.
              </p>
              <div className="w-full relative">
                <Signup dark />
              </div>
            </div>

            {/* Right: Menu & Contact Columns (Layout matching Nova Dental layout) */}
            <div className="md:col-span-6 lg:col-span-7 grid grid-cols-2 gap-8 sm:gap-12 lg:pl-16">
              {/* Menu Column */}
              <div>
                <p
                  className="text-[0.75rem] font-medium tracking-wide mb-6"
                  style={{ color: "#999" }}
                >
                  Menu
                </p>
                <div className="flex flex-col space-y-3.5">
                  {[
                    { to: "/#about", label: "About" },
                    { to: "/services", label: "Services" },
                    { to: "/shop", label: "Shop" },
                    { to: "/pricing", label: "Pricing" },
                    { to: "/faq", label: "FAQ" },
                  ].map(({ to, label }) => (
                    <Link
                      key={to}
                      href={to}
                      className="text-[0.85rem] transition-colors duration-300 hover:text-white"
                      style={{ color: "#bbb" }}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Contact Us Column */}
              <div>
                <p
                  className="text-[0.75rem] font-medium tracking-wide mb-6"
                  style={{ color: "#999" }}
                >
                  Contact Us
                </p>
                <div className="flex flex-col space-y-3.5 text-[0.85rem]">
                  <a
                    href="https://www.instagram.com/abel_look/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 hover:text-white"
                    style={{ color: "#bbb" }}
                  >
                    @abel_look
                  </a>
                  <p style={{ color: "#bbb" }}>
                    Abellook2022@gmail.com
                  </p>

                  <p style={{ color: "#bbb" }}>
                    +1 (587) 719-3435
                  </p>


                  <p style={{ color: "#bbb" }}>
                    Canada/ Calgary Downtown
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => openBooking()}
                      className="text-[0.75rem] uppercase tracking-[0.18em] transition-colors duration-300 hover:text-white"
                      style={{ color: "#888" }}
                    >
                      Make a Reservation →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* MASSIVE Brand Name - Full Width */}
        <section className="w-full overflow-hidden pb-12 pt-8">
          <div className="w-full flex flex-col items-center">
            <motion.h2
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#f2e4d4] font-normal leading-[0.85] tracking-tight select-none uppercase w-full text-center whitespace-nowrap"
              style={{
                fontFamily: "Aquilaf, serif",
                fontSize: "clamp(3rem, 12vw, 15rem)",
              }}
            >
              Abel Look
            </motion.h2>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.4 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5, ease: "linear" }}
              className="text-white/40 font-normal tracking-[0.5em] md:tracking-[1.5em] uppercase text-[10px] sm:text-[12px] md:text-[14px] lg:text-[16px] mt-2 md:translate-x-[0.75em]"
            >
              Calgary · Canada
            </motion.span>
          </div>
        </section>

        {/* Bottom Bar */}
        <Reveal delay={0.1}>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p
              className="uppercase text-[0.65rem] tracking-[0.15em] text-center sm:text-left"
              style={{ color: "#555" }}
            >
              © {new Date().getFullYear()} Abel Look. All Rights Reserved.
            </p>

            <div className="flex items-center gap-6">
              {socialLinks.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="transition-colors duration-300 hover:text-white"
                  style={{ color: "#666" }}
                >
                  {icon}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 text-[0.65rem] tracking-[0.15em] uppercase">
              <Link
                href="/privacy"
                className="transition-colors duration-300 hover:text-white"
                style={{ color: "#555" }}
              >
                Privacy
              </Link>
              <span style={{ color: "#444" }}>·</span>
              <Link
                href="/terms"
                className="transition-colors duration-300 hover:text-white"
                style={{ color: "#555" }}
              >
                Terms
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

export default Footer;
