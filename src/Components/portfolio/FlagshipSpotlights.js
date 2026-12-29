import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  URA_VIEWS,
  MAISON_STEPS,
  ABUJA_AREAS,
  PROJECTS,
} from "../../constants";

const GLIDE = [0.22, 1, 0.36, 1];

export default function FlagshipSpotlights() {
  const [uraView, setUraView] = useState(0);
  const [maisonStep, setMaisonStep] = useState(0);
  const [areaIndex, setAreaIndex] = useState(0);

  const uraProject = PROJECTS.find((p) => p.id === "ura");
  const maisonProject = PROJECTS.find((p) => p.id === "maison-aiym");
  const abujaProject = PROJECTS.find((p) => p.id === "abuja-rent-hub");

  const activeUra = URA_VIEWS[uraView];
  const activeArea = ABUJA_AREAS[areaIndex];

  return (
    <div id="work" className="space-y-24 py-12 md:space-y-36 md:py-20">
      {/* 1. URA (Web Marketplace + Mobile App) */}
      <section aria-label="URA Web Marketplace and Mobile App" className="gutter">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 className="type-heading max-w-[16ch] text-ink">
            URA is a Nigerian marketplace built on web and mobile.
          </h2>
          <div>
            <p className="type-lead max-w-[38rem] text-muted">
              Verified vendors, escrow-protected payments via Payluk, real-time Socket.IO chat, Fez delivery, and AI-powered visual and text search running on AWS.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-6">
              {uraProject?.link && (
                <a
                  href={uraProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  Visit URA ↗
                </a>
              )}
              <a
                href="https://joinura.netlify.app/"
                target="_blank"
                rel="noreferrer"
                className="link-underline"
              >
                Open Join URA ↗
              </a>
            </div>
          </div>
        </div>

        {/* Interactive switcher */}
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="URA views">
          {URA_VIEWS.map((view, idx) => {
            const active = idx === uraView;
            return (
              <button
                key={view.label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setUraView(idx)}
                className={`inline-flex min-h-[44px] items-center rounded-full px-5 text-[0.9375rem] font-medium transition-all duration-300 ease-glide active:scale-[0.98] ${
                  active
                    ? "bg-pop text-ink shadow-soft"
                    : "bg-surface text-muted shadow-soft hover:text-ink"
                }`}
              >
                {view.label}
              </button>
            );
          })}
        </div>

        {/* Desktop + Phone showcase canvas */}
        <div className="mt-8 rounded-[2rem] bg-surface p-6 shadow-card md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeUra.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: GLIDE }}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12"
            >
              {/* Visual frame */}
              <div className="flex items-center justify-center rounded-[1.5rem] bg-paper p-6 md:p-10">
                {activeUra.id === "mobile" ? (
                  <div className="relative mx-auto w-[230px] rounded-[2.6rem] bg-ink p-2.5 shadow-lift sm:w-[250px]">
                    <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-white/20" />
                    <div className="overflow-hidden rounded-[2rem] bg-surface p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[0.8rem] font-semibold tracking-[-0.02em] text-ink">
                          URA App
                        </span>
                        <span className="rounded-full bg-pop px-2.5 py-0.5 text-[0.7rem] font-medium text-ink">
                          Escrow
                        </span>
                      </div>
                      <div className="mt-4 flex h-28 items-center justify-center rounded-2xl bg-paper p-4">
                        <img
                          src={uraProject?.logo || uraProject?.image}
                          alt="URA Mobile App brand mark"
                          className="h-16 w-auto object-contain"
                        />
                      </div>
                      <div className="mt-4 space-y-2.5">
                        <div className="rounded-xl bg-paper px-3 py-2.5 text-[0.78rem] text-ink">
                          AI image & text search
                        </div>
                        <div className="rounded-xl bg-paper px-3 py-2.5 text-[0.78rem] text-ink">
                          Real-time Socket.IO chat
                        </div>
                        <div className="rounded-xl bg-ink px-3 py-2.5 text-center text-[0.78rem] font-medium text-paper">
                          Payluk Escrow Protected
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeUra.id === "escrow" ? (
                  <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
                    {activeUra.points.map((pt, i) => (
                      <div
                        key={pt.title}
                        className={`rounded-2xl p-5 shadow-soft ${
                          i === 1 ? "bg-pop text-ink" : "bg-surface text-ink"
                        }`}
                      >
                        <p className="text-[0.75rem] font-medium opacity-70 tabular-nums">
                          0{i + 1}
                        </p>
                        <p className="mt-3 text-[1.05rem] font-medium leading-snug tracking-[-0.02em]">
                          {pt.title}
                        </p>
                        <p className="mt-2 text-[0.875rem] leading-relaxed opacity-80">
                          {pt.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid w-full grid-cols-1 items-center gap-6 sm:grid-cols-[minmax(0,1fr)_170px]">
                    <div className="overflow-hidden rounded-[1.25rem] bg-surface shadow-soft">
                      <img
                        src={uraProject?.image}
                        alt="URA Marketplace"
                        className="aspect-[16/10] w-full object-cover object-top"
                      />
                    </div>
                    <div className="mx-auto hidden w-[160px] overflow-hidden rounded-[2rem] bg-ink p-2 shadow-card sm:block">
                      <div className="overflow-hidden rounded-[1.5rem] bg-surface">
                        <img
                          src={uraProject?.mobileImage || uraProject?.image}
                          alt="URA mobile preview"
                          className="aspect-[9/16] w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div aria-live="polite">
                <span className="inline-block rounded-full bg-paper px-3.5 py-1 text-[0.8rem] font-medium text-ink">
                  {activeUra.tag}
                </span>
                <h3 className="mt-4 text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-tight tracking-[-0.03em] text-ink">
                  {activeUra.heading}
                </h3>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">
                  {activeUra.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {activeUra.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-paper px-3 py-1 text-[0.82rem] text-ink/80"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 2. Maison AIYM (Fanned interactive deck) */}
      <section aria-label="Maison AIYM e-commerce platform" className="gutter">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 className="type-heading max-w-[16ch] text-ink">
            Maison AIYM runs a luxury storefront end to end.
          </h2>
          <div>
            <p className="type-lead max-w-[38rem] text-muted">
              A custom Next.js + TypeScript storefront for a UK beauty brand, paired with Stripe Checkout webhooks, PostgreSQL accounts, Resend emails, and a dedicated admin portal.
            </p>
            <div className="mt-5">
              {maisonProject?.link && (
                <a
                  href={maisonProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  Visit maisonaiym.com ↗
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          {/* Step selector */}
          <div className="divide-y divide-hairline border-y border-hairline">
            {MAISON_STEPS.map((step, idx) => {
              const active = idx === maisonStep;
              return (
                <button
                  key={step.title}
                  type="button"
                  onMouseEnter={() => setMaisonStep(idx)}
                  onFocus={() => setMaisonStep(idx)}
                  onClick={() => setMaisonStep(idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-300 ${
                        active ? "bg-pop" : "bg-ink/15"
                      }`}
                    />
                    <span
                      className={`text-[1.15rem] tracking-[-0.02em] transition-colors duration-300 ${
                        active ? "font-medium text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  <span className="text-[0.82rem] text-muted tabular-nums">
                    {step.layer}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Fanned card deck */}
          <div className="relative mx-auto flex min-h-[340px] w-full max-w-[34rem] items-center justify-center py-6">
            {MAISON_STEPS.map((step, idx) => {
              const offset = (idx - maisonStep + MAISON_STEPS.length) % MAISON_STEPS.length;
              const isTop = offset === 0;
              const translateY = offset * 14;
              const translateX = offset * 12;
              const rotate = offset * 2.4;
              const scale = 1 - offset * 0.045;
              const zIndex = MAISON_STEPS.length - offset;

              return (
                <motion.div
                  key={step.title}
                  animate={{
                    y: translateY,
                    x: translateX,
                    rotate,
                    scale,
                    opacity: offset > 3 ? 0 : 1,
                  }}
                  transition={{ duration: 0.45, ease: GLIDE }}
                  style={{ zIndex }}
                  onClick={() => setMaisonStep(idx)}
                  className={`absolute inset-x-0 cursor-pointer rounded-[2rem] p-7 shadow-card transition-colors duration-300 md:p-9 ${
                    isTop ? "bg-pop text-ink" : "bg-surface text-ink"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[0.8rem] font-medium uppercase tracking-[0.04em] opacity-75">
                      {step.layer}
                    </span>
                    <span className="text-[0.8rem] font-medium opacity-70 tabular-nums">
                      0{idx + 1} / 0{MAISON_STEPS.length}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[1.5rem] font-medium leading-tight tracking-[-0.03em] md:text-[1.75rem]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed opacity-85">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Abuja Rent Hub (Interactive neighborhood selector) */}
      <section aria-label="Abuja Rent Hub property marketplace" className="gutter">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 className="type-heading max-w-[17ch] text-ink">
            Abuja Rent Hub connects verified landlords and tenants.
          </h2>
          <div>
            <p className="type-lead max-w-[38rem] text-muted">
              Browse listings across Abuja neighbourhoods with NIN-based identity verification, direct inspection booking, and Better Auth with Google and Microsoft sign-in.
            </p>
            <div className="mt-5">
              {abujaProject?.link && (
                <a
                  href={abujaProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  Visit abujarenthub.ng ↗
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 rounded-[2rem] bg-surface p-6 shadow-card md:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12">
          {/* Neighborhood buttons */}
          <div className="flex flex-col items-start gap-2">
            {ABUJA_AREAS.map((area, idx) => {
              const active = idx === areaIndex;
              return (
                <button
                  key={area.name}
                  type="button"
                  onClick={() => setAreaIndex(idx)}
                  className={`w-full rounded-2xl px-4 py-3 text-left text-[clamp(1.75rem,3vw,2.6rem)] font-normal leading-tight tracking-[-0.04em] transition-all duration-300 ease-glide ${
                    active
                      ? "bg-pop font-medium text-ink shadow-soft"
                      : "text-ink/35 hover:bg-paper hover:text-ink"
                  }`}
                >
                  {area.name}
                </button>
              );
            })}
          </div>

          {/* Preview area */}
          <div className="flex flex-col justify-between gap-6 rounded-[1.5rem] bg-paper p-6 md:p-8" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={abujaProject?.image}
                  alt="Abuja Rent Hub logo"
                  className="h-11 w-11 rounded-xl object-cover shadow-soft"
                />
                <div>
                  <p className="text-[1rem] font-medium text-ink">{activeArea.name}, Abuja</p>
                  <p className="text-[0.85rem] text-muted">{activeArea.type}</p>
                </div>
              </div>
              <span className="rounded-full bg-surface px-3.5 py-1 text-[0.8rem] font-medium text-ink shadow-soft">
                NIN Verified
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeArea.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: GLIDE }}
                className="text-[1.08rem] leading-relaxed text-ink/85"
              >
                {activeArea.note}
              </motion.p>
            </AnimatePresence>

            <div className="flex flex-wrap gap-2">
              {["Better Auth", "Google & Microsoft OAuth", "Inspection booking", "SEO"].map(
                (feature) => (
                  <span
                    key={feature}
                    className="rounded-full bg-surface px-3 py-1 text-[0.82rem] text-muted shadow-soft"
                  >
                    {feature}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
