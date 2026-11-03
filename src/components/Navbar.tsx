import { useEffect, useState, useRef, type MouseEvent } from "react";
import { ArrowUpRight, Menu, Search, X, ShoppingBag, Instagram } from "lucide-react";
import { Link, useLocation } from "wouter";
import { INSTAGRAM, INSTAGRAM_DM, INSTAGRAM_HANDLE, navLinks } from "@/data/site";
import { useBooking } from "@/context/BookingContext";
import { useCart } from "@/context/CartContext";
import { usePreloader } from "@/context/PreloaderContext";
import { cn } from "@/lib/utils";
import { SearchDialog } from "./SearchDialog";
import logoSvg from "@/assets/logo.svg";

export function Navbar() {
  const [location, navigate] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const { openBooking } = useBooking();
  const { totalItems, openCart } = useCart();
  const { preloaderDone, isMoving } = usePreloader();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY || document.documentElement.scrollTop;

          // Always show navbar near top of the page
          if (currentScrollY < 60) {
            setVisible(true);
          } else if (currentScrollY > lastScrollY.current + 8) {
            // Scrolling down -> hide navbar
            setVisible(false);
          } else if (currentScrollY < lastScrollY.current - 8) {
            // Scrolling up -> show navbar
            setVisible(true);
          }

          lastScrollY.current = Math.max(0, currentScrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const goToHash = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const hash = href.slice(1);
    setMobileOpen(false);

    const scrollToTarget = () => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    };

    if (location === "/") {
      scrollToTarget();
      return;
    }

    navigate("/");
    window.setTimeout(scrollToTarget, 180);
  };

  const goHome = (event: MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (location === "/") {
      event.preventDefault();
      window.history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  const isActive = (href: string) => {
    if (href === "/pricing") return location === "/pricing";
    return false;
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-xl transition-transform duration-300 ease-out will-change-transform",
          !visible && "-translate-y-full"
        )}
      >
        <div className="container-luxe relative flex h-[72px] items-center justify-between lg:h-[88px]">
          {/* Desktop navigation */}
          <nav
            className={cn(
              "hidden items-center gap-8 lg:flex xl:gap-10 transition-opacity duration-700 ease-out",
              !isMoving && !preloaderDone ? "opacity-0" : "opacity-100"
            )}
            aria-label="Primary navigation"
          >
            <Link
              href="/shop"
              className={cn(
                "link-underline text-xs uppercase tracking-micro text-ink/75 transition-colors hover:text-ink",
                location === "/shop" && "font-semibold text-ink",
              )}
            >
              Shop
            </Link>
            <Link
              href="/pricing"
              className={cn(
                "link-underline text-xs uppercase tracking-micro text-ink/75 transition-colors hover:text-ink",
                location === "/pricing" && "font-semibold text-ink",
              )}
            >
              Pricing
            </Link>
            <Link
              href="/faq"
              className={cn(
                "link-underline text-xs uppercase tracking-micro text-ink/75 transition-colors hover:text-ink",
                location === "/faq" && "font-semibold text-ink",
              )}
            >
              FAQ
            </Link>
          </nav>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={cn(
              "-ml-2 inline-flex items-center gap-2 p-2 text-ink lg:hidden transition-opacity duration-700 ease-out",
              !isMoving && !preloaderDone ? "opacity-0" : "opacity-100"
            )}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" strokeWidth={1.25} />
            <span className="hidden text-[9px] uppercase tracking-micro text-ink/60 sm:inline">Menu</span>
          </button>

          {/* Centered wordmark / logo */}
          <Link
            href="/"
            onClick={goHome}
            className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center py-1"
            aria-label="Abel Look home"
          >
            <img
              id="navbar-logo"
              src={logoSvg}
              alt="Abel Look"
              className={cn(
                "h-12 w-auto object-contain lg:h-16 transition-opacity duration-300",
                !preloaderDone ? "opacity-0" : "opacity-100"
              )}
            />
          </Link>

          {/* Utility navigation */}
          <div
            className={cn(
              "flex items-center gap-3 sm:gap-6 transition-opacity duration-700 ease-out",
              !isMoving && !preloaderDone ? "opacity-0" : "opacity-100"
            )}
          >
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-2 p-2 text-ink/75 transition-colors hover:text-ink sm:inline-flex"
              aria-label="Search the studio"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden text-xs uppercase tracking-micro xl:inline">Search</span>
            </button>

            <span className="hidden text-[10px] uppercase tracking-widest text-ink/50 xl:inline">
              Calgary · Canada
            </span>

            {/* Instagram link (desktop/tablet only) */}
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex p-2 text-ink/75 transition-colors hover:text-ink items-center"
              aria-label="Instagram profile"
            >
              <Instagram className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.5} />
            </a>

            {/* Shopping Bag Button before Booking (desktop/tablet only) */}
            <button
              type="button"
              onClick={openCart}
              className="hidden lg:inline-flex relative p-2 text-ink/80 transition-colors hover:text-ink items-center"
              aria-label="View shopping bag"
            >
              <ShoppingBag className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[9px] font-mono font-medium text-paper">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => openBooking()}
              className="hidden items-center gap-1.5 border-l border-ink/15 pl-6 text-xs uppercase tracking-micro text-ink transition-opacity hover:opacity-70 sm:inline-flex"
            >
              Booking <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-[10px] uppercase tracking-micro text-ink transition-colors hover:bg-ink hover:text-paper sm:hidden"
            >
              Book
            </button>
          </div>
        </div>
      </header>

      {/* Mobile editorial menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-paper lg:hidden">
          <div className="container-luxe flex h-[72px] shrink-0 items-center justify-between border-b border-ink/10">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="-ml-2 inline-flex items-center gap-2 p-2 text-ink"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" strokeWidth={1.25} />
              <span className="text-[9px] uppercase tracking-micro text-ink/60">Close</span>
            </button>
            <Link
              href="/"
              onClick={goHome}
              className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
              aria-label="Abel Look home"
            >
              <img
                src={logoSvg}
                alt="Abel Look"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCart();
                }}
                className="relative p-2 text-ink"
                aria-label="View shopping bag"
              >
                <ShoppingBag className="h-5 w-5" strokeWidth={1.25} />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[9px] font-mono font-medium text-paper">
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                className="p-2 text-ink"
                aria-label="Search the studio"
              >
                <Search className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>
          </div>

          <div className="container-luxe flex flex-1 flex-col justify-between overflow-y-auto py-10">
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {[{ label: "Home", href: "/" }, ...navLinks].map((link, index) => (
                <div key={link.label} className="border-b border-ink/10">
                  <Link
                    href={link.href.startsWith("/#") ? "/" : link.href}
                    onClick={(event) => {
                      if (link.href.startsWith("/#")) {
                        goToHash(event, link.href);
                      } else if (link.href === "/") {
                        goHome(event);
                      } else {
                        setMobileOpen(false);
                      }
                    }}
                    className="flex items-baseline justify-between py-5 text-ink"
                  >
                    <span className="font-serif text-[2.8rem] leading-none tracking-[-0.02em] sm:text-6xl">
                      {link.label}
                    </span>
                    <span className="text-[8px] uppercase tracking-wide text-ink/35">0{index + 1}</span>
                  </Link>
                </div>
              ))}
            </nav>

            <div className="mt-10 space-y-7">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBooking();
                }}
                className="flex w-full items-center justify-between rounded-full bg-ink px-6 py-4 text-xs font-medium uppercase tracking-micro text-paper"
              >
                Reserve your date <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <div className="flex items-end justify-between gap-6">
                <div>
                  <p className="eyebrow-xs text-ink/40">The studio</p>
                  <p className="mt-2 font-serif text-2xl leading-tight">Calgary, Alberta, Canada</p>
                  <p className="mt-1 text-[11px] uppercase tracking-micro text-ink/60">Services within Canada</p>
                </div>
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs uppercase tracking-micro text-ink underline decoration-ink/25 underline-offset-4"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </div>

              <div className="flex items-center justify-between border-t border-ink/10 pt-5 text-xs uppercase tracking-wide text-ink/50">
                <a href={INSTAGRAM_DM} target="_blank" rel="noreferrer" className="hover:text-ink">
                  DM for the fastest reply
                </a>
                <span>Booking 2026 / 2027</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
