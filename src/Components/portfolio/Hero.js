import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_CARDS, HERO_SHORT } from "../../constants";

const GLIDE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState(0);
  const rafRef = useRef(null);
  const lastRef = useRef(null);

  useEffect(() => {
    if (prefersReduced) return;

    const tick = (now) => {
      if (lastRef.current === null) lastRef.current = now;
      const dt = (now - lastRef.current) / 1000;
      lastRef.current = now;
      // Full revolution ~ 42s — calm, museum-grade continuous orbit
      setPhase((p) => (p + dt * 0.15) % (Math.PI * 2));
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      lastRef.current = null;
    };
  }, [prefersReduced]);

  const count = HERO_CARDS.length;

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-paper pt-24 md:pt-28"
    >
      {/* 3D Orbiting stage — cards pass behind & in front of the name */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden"
        style={{ perspective: "1400px" }}
      >
        {/* Monumental single-line wordmark (middle depth layer z-10) */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: GLIDE }}
          className="relative z-10 select-none px-4 text-center font-medium leading-[0.86] tracking-[-0.06em] text-ink"
          style={{
            fontSize: "clamp(3.6rem, 12.6vw, 13.5rem)",
          }}
        >
          <span className="whitespace-normal md:whitespace-nowrap">
            Adeboye Bell
            <span className="relative inline-block">
              o
              <span
                aria-hidden="true"
                className="absolute -right-[0.14em] bottom-[0.12em] h-[0.14em] w-[0.14em] rounded-[0.02em] bg-pop transition-colors duration-300"
              />
            </span>
          </span>
        </motion.h1>

        {/* Orbiting rounded cards around the name */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          {HERO_CARDS.map((card, i) => {
            const angle = phase + (i / count) * Math.PI * 2;
            // cos = horizontal position along ellipse, sin = depth (-1 back, +1 front)
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            const isFront = sin >= 0;

            // Responsive orbit radii using CSS calc/clamp via viewport percentages
            const xVw = cos * 41; // -41vw to +41vw
            const yVh = sin * 22 + Math.sin(angle * 2) * 3.5; // vertical depth arc
            const scale = 0.72 + ((sin + 1) / 2) * 0.34; // 0.72 back → 1.06 front
            const opacity = 0.38 + ((sin + 1) / 2) * 0.62; // soft misty back → crisp front
            const tiltY = -cos * 16; // gentle 3D card turn toward center
            const tiltZ = cos * 2.5;
            const zIndex = isFront ? 20 + Math.round(sin * 10) : Math.round((sin + 1) * 4);

            return (
              <div
                key={card.title}
                className="absolute w-[140px] sm:w-[175px] md:w-[215px] lg:w-[235px]"
                style={{
                  transform: `translate3d(${xVw}vw, ${yVh}vh, 0) scale(${scale}) rotateY(${tiltY}deg) rotateZ(${tiltZ}deg)`,
                  opacity,
                  zIndex,
                  willChange: "transform, opacity",
                }}
              >
                <div
                  className={`overflow-hidden rounded-[1.2rem] bg-surface p-1 md:rounded-[1.5rem] md:p-1.5 ${
                    isFront ? "shadow-lift" : "shadow-soft"
                  }`}
                >
                  {card.fit === "contain" ? (
                    <div
                      className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-2 rounded-[0.95rem] p-4 md:rounded-[1.2rem]"
                      style={{ background: card.bg || "#ffffff" }}
                    >
                      <img
                        src={card.image}
                        alt=""
                        className="max-h-[55%] max-w-[78%] object-contain"
                        loading="eager"
                      />
                      {card.badge && (
                        <span className="rounded-full bg-paper px-2.5 py-0.5 text-[0.65rem] font-medium text-ink/80">
                          {card.badge}
                        </span>
                      )}
                    </div>
                  ) : (
                    <img
                      src={card.image}
                      alt=""
                      className="aspect-[4/5] w-full rounded-[0.95rem] object-cover object-top md:rounded-[1.2rem]"
                      loading="eager"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom fade into paper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[28%] bg-gradient-to-t from-paper from-60% to-transparent"
      />

      {/* Bottom bio + twin CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.25, ease: GLIDE }}
        className="gutter relative z-30 flex flex-col items-center justify-between gap-6 pb-8 pt-4 text-center md:flex-row md:items-end md:pb-12 md:text-left"
      >
        <p className="type-lead max-w-[32rem] text-ink/90">{HERO_SHORT}</p>

        <div className="flex flex-wrap items-center justify-center gap-3 md:justify-end">
          <a href="#work" className="btn-pill bg-ink text-paper hover:bg-ink/90">
            See the work
          </a>
          <a href="#contact" className="btn-pill bg-surface text-ink shadow-card hover:bg-surface">
            Start a project
          </a>
        </div>
      </motion.div>
    </section>
  );
}
