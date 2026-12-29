import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "AI & Research", href: "#ai" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
];

const GLIDE = [0.22, 1, 0.36, 1];

export default function FloatingNav({ accent, onCycleAccent }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (menuOpen) {
        setHidden(false);
        lastY.current = y;
        return;
      }
      if (y < 80) {
        setHidden(false);
      } else if (y > lastY.current + 12) {
        setHidden(true);
      } else if (y < lastY.current - 8) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-3 z-[100] flex justify-center px-3 transition-transform duration-700 ease-glide focus-within:translate-y-0 md:top-5 md:px-6 ${
        hidden ? "-translate-y-[140%]" : "translate-y-0"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="w-full max-w-[46rem] rounded-nav bg-surface/85 p-1.5 shadow-card backdrop-blur-xl transition-all duration-500 ease-glide md:w-auto md:max-w-none"
      >
        <div className="flex items-center justify-between gap-2 md:gap-4">
          {/* Logo mark + Name */}
          <a
            href="#top"
            onClick={handleNavClick}
            className="flex min-h-[44px] items-center gap-2.5 rounded-full pl-2 pr-3 text-[0.9375rem] font-medium tracking-[-0.015em] text-ink transition-colors duration-300 ease-glide hover:bg-mist"
          >
            <span className="relative flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.5 19.5 L11 4.5 L17.5 19.5 M6.8 14.8 H15.2"
                  stroke="#0c0d10"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="19.5" cy="5.5" r="3.2" fill="var(--color-pop)" />
              </svg>
            </span>
            <span className="whitespace-nowrap">Adeboye Bello</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center rounded-full px-3.5 text-[0.9375rem] font-normal text-ink/90 transition-colors duration-300 ease-glide hover:bg-mist hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onCycleAccent}
              title={`Change accent colour (current: ${accent.name})`}
              aria-label={`Change the accent colour. Current accent is ${accent.name}.`}
              className="group inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full transition-colors duration-300 ease-glide hover:bg-mist active:scale-[0.95]"
            >
              <span
                className="h-5 w-5 rounded-full bg-pop shadow-[inset_0_0_0_1px_rgba(12,13,16,0.12)] transition-transform duration-300 ease-glide group-hover:scale-110"
              />
            </button>

            <a
              href="#contact"
              className="hidden min-h-[44px] items-center rounded-full bg-pop px-5 text-[0.9375rem] font-medium text-ink transition-all duration-500 ease-glide hover:-translate-y-0.5 hover:bg-ink hover:text-paper hover:shadow-lift active:scale-[0.98] md:inline-flex"
            >
              Contact
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex min-h-[44px] items-center rounded-full bg-mist px-4 text-[0.9375rem] font-medium text-ink transition-colors duration-300 ease-glide hover:bg-ink/10 md:hidden"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* Mobile expanding drawer inside the pill */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.38, ease: GLIDE }}
              className="overflow-hidden md:hidden"
            >
              <div className="flex flex-col gap-1 border-t border-hairline px-2 pb-2 pt-3 mt-1.5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className="rounded-2xl px-3 py-3 text-[1.5rem] font-normal leading-tight tracking-[-0.03em] text-ink transition-colors duration-200 hover:bg-mist"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={handleNavClick}
                  className="mt-1 rounded-2xl bg-pop px-4 py-3 text-[1.5rem] font-medium leading-tight tracking-[-0.03em] text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
                >
                  Contact
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
