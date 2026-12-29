import { motion } from "framer-motion";
import { ABOUT_SHORT, EDUCATION } from "../../constants";

const GLIDE = [0.22, 1, 0.36, 1];

export default function About() {
  return (
    <section
      id="about"
      aria-label="About and education"
      className="gutter py-24 md:py-36"
    >
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: GLIDE }}
        className="type-statement max-w-[18ch] text-ink"
      >
        I build products people use, websites people remember, and scalable systems that hold up under load.
      </motion.h2>

      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-hairline pt-10 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-start lg:gap-12">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.08, ease: GLIDE }}
          className="type-lead max-w-[34rem] text-muted"
        >
          {ABOUT_SHORT}
        </motion.p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {EDUCATION.map((item, idx) => (
            <motion.div
              key={item.institution}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.12 + idx * 0.07, ease: GLIDE }}
              className="flex flex-col justify-between rounded-2xl bg-surface p-4 shadow-card"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-soft">
                  <img
                    src={item.logo}
                    alt={`${item.institution} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="rounded-full bg-paper px-2.5 py-0.5 text-[0.7rem] font-medium text-muted tabular-nums">
                  {item.period}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-[0.98rem] font-medium leading-snug tracking-[-0.02em] text-ink">
                  {item.degree}
                </p>
                <p className="mt-0.5 text-[0.82rem] text-muted">{item.institution}</p>
                {item.note && (
                  <p className="mt-2 text-[0.75rem] leading-relaxed text-muted/90">
                    {item.note}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
