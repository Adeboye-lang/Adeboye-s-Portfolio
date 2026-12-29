import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IMPACT_METRICS, STACK_GROUPS } from "../../constants";

const GLIDE = [0.22, 1, 0.36, 1];

export default function StackImpact() {
  const [groupIndex, setGroupIndex] = useState(0);
  const active = STACK_GROUPS[groupIndex];

  return (
    <section id="stack" aria-label="Stack and impact" className="gutter py-20 md:py-32">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <h2 className="type-heading max-w-[18ch] text-ink">
          Built for real traffic, real payments, and real edge cases.
        </h2>
        <p className="type-lead max-w-[38rem] text-muted">
          From React and Flutter interfaces to Node.js APIs, PostgreSQL schemas, AWS infrastructure, and LLM-powered workflows.
        </p>
      </div>

      {/* Metrics row */}
      <div className="mt-12 grid grid-cols-1 gap-8 border-y border-hairline py-8 sm:grid-cols-3 md:mt-16">
        {IMPACT_METRICS.map((metric) => (
          <div key={metric.label}>
            <p className="type-heading tabular-nums text-ink">{metric.value}</p>
            <p className="mt-1.5 text-[0.95rem] text-muted">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Interactive pill toggles */}
      <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Technology layers">
        {STACK_GROUPS.map((group, idx) => {
          const isActive = idx === groupIndex;
          return (
            <button
              key={group.label}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setGroupIndex(idx)}
              className={`inline-flex min-h-[44px] items-center rounded-full px-5 text-[0.9375rem] font-medium transition-all duration-300 ease-glide active:scale-[0.98] ${
                isActive
                  ? "bg-pop text-ink shadow-soft"
                  : "bg-surface text-muted shadow-soft hover:text-ink"
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      {/* Elevated floating token chips */}
      <div
        className="mt-8 rounded-[2rem] bg-surface p-7 shadow-card md:p-10"
        aria-live="polite"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: GLIDE }}
          >
            <p className="max-w-[44rem] text-[1.05rem] leading-relaxed text-muted">
              {active.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {active.items.map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28, delay: i * 0.03, ease: GLIDE }}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-paper px-4 py-2.5 text-[0.98rem] font-medium tracking-[-0.01em] text-ink shadow-soft"
                >
                  <span className="h-2 w-2 rounded-full bg-pop" aria-hidden="true" />
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
