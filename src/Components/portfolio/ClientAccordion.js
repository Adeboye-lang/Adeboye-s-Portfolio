import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CLIENT_PROJECTS } from "../../constants";

const GLIDE = [0.22, 1, 0.36, 1];

export default function ClientAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = CLIENT_PROJECTS[activeIndex];

  return (
    <section aria-label="Client websites and apps" className="gutter py-20 md:py-32">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <h2 className="type-heading max-w-[18ch] text-ink">
          Sites and apps for people with something to show or sell.
        </h2>
        <p className="type-lead max-w-[38rem] text-muted">
          From luxury commerce and consulting groups to editorial brands and community hubs, designed, engineered, and shipped live.
        </p>
      </div>

      {/* Desktop horizontal expanding accordion */}
      <div className="mt-12 hidden h-[430px] gap-2.5 lg:flex">
        {CLIENT_PROJECTS.map((project, idx) => {
          const isExpanded = idx === activeIndex;
          return (
            <motion.button
              key={project.id}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              animate={{ flexGrow: isExpanded ? 4.8 : 0.68 }}
              transition={{ duration: 0.5, ease: GLIDE }}
              className="group relative flex h-full min-w-[64px] flex-1 basis-0 overflow-hidden rounded-[2rem] bg-surface shadow-card text-left"
              aria-label={`Preview ${project.shortTitle}`}
              aria-pressed={isExpanded}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className={`h-full w-full object-cover transition-transform duration-700 ease-glide ${
                    isExpanded ? "scale-100" : "scale-105 opacity-90"
                  }`}
                />
              ) : (
                <div
                  className="flex h-full w-full flex-col justify-between p-7"
                  style={{ background: project.coverBg || "#0c0d10" }}
                >
                  <span
                    className={`text-[0.8rem] font-medium uppercase tracking-[0.06em] ${
                      project.coverDark ? "text-white/70" : "text-ink/70"
                    }`}
                  >
                    {project.category}
                  </span>
                  <div className={isExpanded ? "opacity-100 transition-opacity duration-300" : "opacity-0"}>
                    <p
                      className={`text-[clamp(1.75rem,2.8vw,2.6rem)] font-medium leading-[1.02] tracking-[-0.04em] ${
                        project.coverDark ? "text-white" : "text-ink"
                      }`}
                    >
                      {project.shortTitle}
                    </p>
                    <p
                      className={`mt-2 max-w-[26rem] text-[0.95rem] ${
                        project.coverDark ? "text-white/80" : "text-ink/75"
                      }`}
                    >
                      {project.tagline}
                    </p>
                  </div>
                </div>
              )}

              {/* Subtle gradient label on collapsed strips */}
              {!isExpanded && (
                <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-ink/25 pb-6 transition-opacity duration-300 group-hover:bg-ink/15">
                  <span className="[writing-mode:vertical-rl] rotate-180 text-[0.85rem] font-medium tracking-[-0.01em] text-white drop-shadow">
                    {project.shortTitle}
                  </span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Active caption bar (desktop) */}
      <div className="mt-6 hidden min-h-[4.5rem] items-center justify-between gap-8 border-b border-hairline pb-6 lg:flex" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: GLIDE }}
            className="max-w-[46rem]"
          >
            <p className="text-[1.2rem] font-medium tracking-[-0.02em] text-ink">
              {active.shortTitle}{" "}
              <span className="ml-2 text-[0.9rem] font-normal text-muted">{active.category}</span>
            </p>
            <p className="mt-1 text-[0.98rem] text-muted">{active.summary}</p>
          </motion.div>
        </AnimatePresence>

        {active.link && (
          <a
            href={active.link}
            target="_blank"
            rel="noreferrer"
            className="link-underline shrink-0"
          >
            Visit site ↗
          </a>
        )}
      </div>

      {/* Mobile / tablet card stack */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
        {CLIENT_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="flex flex-col overflow-hidden rounded-[1.75rem] bg-surface shadow-card"
          >
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="aspect-[16/10] w-full object-cover"
              />
            ) : (
              <div
                className="flex aspect-[16/10] w-full flex-col justify-between p-5"
                style={{ background: project.coverBg || "#0c0d10" }}
              >
                <span
                  className={`text-[0.75rem] font-medium uppercase tracking-[0.06em] ${
                    project.coverDark ? "text-white/70" : "text-ink/70"
                  }`}
                >
                  {project.category}
                </span>
                <p
                  className={`text-[1.5rem] font-medium leading-tight tracking-[-0.03em] ${
                    project.coverDark ? "text-white" : "text-ink"
                  }`}
                >
                  {project.shortTitle}
                </p>
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-[1.15rem] font-medium tracking-[-0.02em] text-ink">
                {project.shortTitle}
              </h3>
              <p className="mt-1.5 flex-1 text-[0.94rem] leading-relaxed text-muted">
                {project.summary}
              </p>
              {project.link && (
                <div className="mt-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline"
                  >
                    Visit site ↗
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
