import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AI_PROJECTS, AI_RESEARCH, AI_PIPELINE_STAGES } from "../../constants";

const GLIDE = [0.22, 1, 0.36, 1];

export default function AIProjects() {
  const [stageIndex, setStageIndex] = useState(0);
  const activeStage = AI_PIPELINE_STAGES[stageIndex];

  return (
    <section
      id="ai"
      aria-label="AI research and projects"
      className="gutter py-20 md:py-32"
    >
      {/* MSc Research split header */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <div>
          <p className="text-[0.82rem] font-medium uppercase tracking-[0.05em] text-muted">
            MSc Dissertation · PRISM
          </p>
          <h2 className="type-heading mt-2 max-w-[18ch] text-ink">
            AI systems grounded in research and real code.
          </h2>
        </div>
        <div>
          <p className="type-lead max-w-[40rem] text-muted">
            {AI_RESEARCH.summary}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9rem] text-muted">
            <span>{AI_RESEARCH.meta}</span>
            {AI_RESEARCH.thesisPdf && (
              <a
                href={AI_RESEARCH.thesisPdf}
                download
                className="btn-pill bg-ink px-5 py-2.5 text-[0.875rem] text-paper hover:bg-ink/90"
              >
                {AI_RESEARCH.thesisLabel || "Download thesis"} ↓
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Research metrics strip */}
      <div className="mt-10 grid grid-cols-2 gap-6 border-y border-hairline py-7 lg:grid-cols-4 lg:gap-8">
        {AI_RESEARCH.stats.map((stat) => (
          <div key={stat.label}>
            <p className="type-heading tabular-nums text-ink">{stat.value}</p>
            <p className="mt-1 text-[0.9rem] text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Interactive Hybrid Code-Review Pipeline */}
      <div className="mt-10 rounded-[2rem] bg-surface p-6 shadow-card md:p-10">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Hybrid review pipeline stages">
          {AI_PIPELINE_STAGES.map((stage, idx) => {
            const active = idx === stageIndex;
            return (
              <button
                key={stage.label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageIndex(idx)}
                className={`inline-flex min-h-[42px] items-center rounded-full px-4 text-[0.9rem] font-medium transition-all duration-300 ease-glide active:scale-[0.98] ${
                  active
                    ? "bg-pop text-ink shadow-soft"
                    : "bg-paper text-muted hover:text-ink"
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: GLIDE }}
            className="mt-7 grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10"
            aria-live="polite"
          >
            <div>
              <p className="text-[0.8rem] font-medium uppercase tracking-[0.04em] text-muted tabular-nums">
                Stage 0{stageIndex + 1} · {activeStage.tag}
              </p>
              <h3 className="mt-2 text-[1.4rem] font-medium tracking-[-0.025em] text-ink md:text-[1.6rem]">
                {activeStage.heading}
              </h3>
              <p className="mt-2 max-w-[38rem] text-[1rem] leading-relaxed text-muted">
                {activeStage.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 rounded-[1.5rem] bg-paper p-5 md:p-6">
              {activeStage.chips.map((chip, i) => (
                <span
                  key={chip}
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-[0.9rem] font-medium shadow-soft ${
                    i === 0 ? "bg-pop text-ink" : "bg-surface text-ink"
                  }`}
                >
                  {chip}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Two AI Projects I've Built — BIG crisp full-width editorial showcases */}
      <div className="mt-20 md:mt-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h3 className="type-heading text-ink">Two AI projects I’ve built.</h3>
          <p className="text-[0.95rem] text-muted">
            Applied ML, risk routing &amp; grounded RAG systems.
          </p>
        </div>

        <div className="mt-12 space-y-20 md:space-y-28">
          {AI_PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.7, ease: GLIDE }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] lg:gap-14"
              >
                {/* Huge, crystal-clear product mockup */}
                <div
                  className={`overflow-hidden rounded-[1.75rem] bg-surface shadow-lift md:rounded-[2.25rem] ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={`${project.title}: ${project.subtitle}`}
                      className="h-auto w-full object-contain"
                    />
                  )}
                </div>

                {/* Crisp copy & flow */}
                <div className={reversed ? "lg:order-1" : "lg:order-2"}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center rounded-full bg-pop px-3.5 py-1 text-[0.78rem] font-medium text-ink">
                      {project.badge}
                    </span>
                    <span className="text-[0.85rem] text-muted tabular-nums">
                      {project.meta}
                    </span>
                  </div>

                  <h4 className="mt-5 text-[clamp(1.75rem,2.6vw,2.35rem)] font-medium leading-tight tracking-[-0.03em] text-ink">
                    {project.title}
                  </h4>
                  <p className="mt-1 text-[1rem] font-medium text-ink/70">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">
                    {project.description}
                  </p>

                  {/* Architecture flow */}
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {project.flow.map((node, i) => (
                      <div key={node} className="flex items-center gap-2">
                        <span className="rounded-xl bg-surface px-3 py-1.5 text-[0.82rem] font-medium text-ink shadow-soft">
                          {node}
                        </span>
                        {i < project.flow.length - 1 && (
                          <span className="text-muted" aria-hidden="true">→</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-surface px-3 py-1 text-[0.8rem] text-muted shadow-soft"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
