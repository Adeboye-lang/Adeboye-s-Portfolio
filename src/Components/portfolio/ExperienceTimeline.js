import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EXPERIENCES } from "../../constants";

const YEARS = [2022, 2023, 2024, 2025, 2026];
const START_YEAR = 2022;
const END_YEAR = 2026.9;
const SPAN = END_YEAR - START_YEAR;
const GLIDE = [0.22, 1, 0.36, 1];

export default function ExperienceTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = EXPERIENCES[activeIndex];

  return (
    <section
      id="experience"
      aria-label="Experience timeline"
      className="gutter py-20 md:py-32"
    >
      {/* Split header */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <h2 className="type-heading max-w-[18ch] text-ink">
          Building since 2022, often several things at once.
        </h2>

        <div className="min-h-[5.5rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.company}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: GLIDE }}
            >
              <p className="text-[0.9rem] font-medium text-ink">
                {active.role} · {active.company}{" "}
                <span className="font-normal text-muted tabular-nums">({active.year})</span>
              </p>
              <p className="mt-2 max-w-[44rem] text-[1.02rem] leading-relaxed text-muted">
                {active.summary}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Gantt Grid */}
      <div className="mt-12 border-t border-hairline md:mt-16">
        {/* Year header row */}
        <div className="hidden grid-cols-[minmax(0,1.15fr)_10rem_minmax(0,2fr)] items-center gap-4 border-b border-hairline py-3 text-[0.8rem] text-muted tabular-nums lg:grid">
          <span>Role</span>
          <span>Period</span>
          <div className="relative flex justify-between pr-1">
            {YEARS.map((y) => (
              <span key={y}>{y === 2026 ? "Now" : y}</span>
            ))}
          </div>
        </div>

        {/* Experience rows */}
        {EXPERIENCES.map((exp, idx) => {
          const isActive = idx === activeIndex;
          const leftPct = Math.max(0, ((exp.startYear - START_YEAR) / SPAN) * 100);
          const widthPct = Math.min(
            100 - leftPct,
            Math.max(10, ((exp.endYear - exp.startYear) / SPAN) * 100)
          );

          return (
            <button
              key={exp.company}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className={`group grid w-full grid-cols-1 gap-3 border-b border-hairline py-5 text-left transition-colors duration-300 ease-glide lg:grid-cols-[minmax(0,1.15fr)_10rem_minmax(0,2fr)] lg:items-center lg:gap-4 lg:py-6 ${
                isActive ? "bg-surface/60" : "hover:bg-surface/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-300 ${
                    isActive ? "bg-pop" : "bg-ink/15 group-hover:bg-ink/30"
                  }`}
                  aria-hidden="true"
                />
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <span
                    className={`text-[1.125rem] font-medium tracking-[-0.02em] transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-ink/75 group-hover:text-ink"
                    }`}
                  >
                    {exp.company}
                  </span>
                  <span className="text-[0.95rem] text-muted">{exp.role}</span>
                </span>
              </div>

              <span className="pl-5 text-[0.92rem] text-muted tabular-nums lg:pl-0">
                {exp.year}
              </span>

              {/* Bar track */}
              <div className="relative h-7 w-full overflow-hidden rounded-full bg-ink/[0.045]">
                <motion.span
                  layout={false}
                  initial={false}
                  animate={{
                    backgroundColor: isActive ? "var(--color-pop)" : "rgba(12, 13, 16, 0.12)",
                  }}
                  transition={{ duration: 0.35, ease: GLIDE }}
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  className="absolute inset-y-0 rounded-full"
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
