import { motion } from "framer-motion";
import { EDITORIAL_SPOTLIGHTS } from "../../constants";

const GLIDE = [0.22, 1, 0.36, 1];

export default function EditorialSpotlights() {
  return (
    <section
      aria-label="Featured website spotlights"
      className="gutter space-y-24 py-16 md:space-y-36 md:py-24"
    >
      {EDITORIAL_SPOTLIGHTS.map((item, idx) => {
        const reversed = idx % 2 === 1;

        return (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: GLIDE }}
            className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] lg:gap-16"
          >
            {/* Desktop + overlapping mobile preview (exact Wow Candice framing) */}
            <div
              className={`relative pb-10 sm:pb-12 ${
                reversed ? "lg:order-2" : "lg:order-1"
              }`}
            >
              {/* Desktop frame */}
              <div className="overflow-hidden rounded-[1.25rem] bg-surface shadow-lift md:rounded-[1.6rem]">
                {item.desktopFit === "contain" ? (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#101216] p-10 text-center">
                    <img
                      src={item.desktopImage}
                      alt={item.title}
                      className="max-h-32 w-auto object-contain"
                    />
                    <p className="mt-5 text-[0.95rem] font-medium tracking-[-0.01em] text-white/75">
                      {item.domain}
                    </p>
                  </div>
                ) : (
                  <img
                    src={item.desktopImage}
                    alt={`${item.title} desktop website`}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                )}
              </div>

              {/* Overlapping white-bezel phone frame */}
              <div
                className={`absolute bottom-0 w-[132px] overflow-hidden rounded-[1.75rem] border-[4px] border-white bg-white shadow-lift sm:w-[168px] sm:rounded-[2.1rem] sm:border-[5px] md:w-[195px] ${
                  reversed
                    ? "left-[6%] sm:left-[8%]"
                    : "right-[6%] sm:right-[10%]"
                }`}
              >
                <div className="overflow-hidden rounded-[1.45rem] bg-paper sm:rounded-[1.75rem]">
                  {item.mobileImage ? (
                    <img
                      src={item.mobileImage}
                      alt={`${item.title} mobile view`}
                      className="aspect-[9/17] w-full object-cover object-top"
                    />
                  ) : (
                    <div
                      className="flex aspect-[9/17] w-full flex-col justify-between p-4 text-left"
                      style={{ background: item.mobileBg || "#0c0d10" }}
                    >
                      <span className="text-[0.62rem] font-medium uppercase tracking-[0.08em] text-white/60">
                        {item.mobileEyebrow}
                      </span>
                      <div className="flex flex-1 items-center justify-center py-3">
                        <img
                          src={item.desktopImage}
                          alt=""
                          className="max-h-14 w-auto object-contain"
                        />
                      </div>
                      <div>
                        <p className="text-[0.78rem] font-medium leading-tight text-white">
                          {item.mobileCaption}
                        </p>
                        <div className="mt-2 rounded-full bg-pop px-2.5 py-1 text-center text-[0.62rem] font-medium text-ink">
                          {item.mobileCta}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right editorial copy */}
            <div className={reversed ? "lg:order-1" : "lg:order-2"}>
              <p className="text-[0.95rem] font-medium tracking-[-0.01em] text-ink">
                {item.eyebrow}
              </p>
              <h3 className="type-heading mt-3 max-w-[14ch] text-ink">
                {item.headline}
              </h3>
              <p className="type-lead mt-4 max-w-[30rem] text-muted">
                {item.description}
              </p>
              {item.link && (
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline"
                  >
                    Visit {item.eyebrow}
                  </a>
                  {item.secondaryLink && (
                    <a
                      href={item.secondaryLink}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline"
                    >
                      {item.secondaryLabel || "Open app"} ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
