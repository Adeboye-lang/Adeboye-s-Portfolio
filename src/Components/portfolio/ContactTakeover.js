import { useMemo, useState } from "react";
import { CONTACT } from "../../constants";

const ROLES = [
  "a business owner",
  "a founder",
  "a hiring manager",
  "a product lead",
];

const NEEDS = [
  "a website",
  "a web app",
  "a mobile app",
  "an e-commerce store",
  "a full-stack engineer",
];

export default function ContactTakeover() {
  const [role, setRole] = useState(ROLES[0]);
  const [need, setNeed] = useState(NEEDS[0]);
  const [copied, setCopied] = useState(false);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`Project inquiry: ${need}`);
    const body = encodeURIComponent(
      `Hi Adeboye,\n\nI’m ${role} and I need ${need}.\n\nHere’s a bit about what I have in mind:\n\n`
    );
    return `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  }, [role, need]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement("input");
      input.value = CONTACT.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="gutter w-full bg-pop py-24 text-ink transition-colors duration-500 ease-glide md:py-36"
    >
      <div className="max-w-[78rem]">
        <p className="text-[1.05rem] font-medium tracking-[-0.015em] text-ink/75">
          Tell me what you have in mind
        </p>

        {/* Mad-libs interactive sentence */}
        <div className="mt-8 text-[clamp(2rem,4.6vw,4.5rem)] font-normal leading-[1.12] tracking-[-0.04em] text-ink">
          <span>Hi Adeboye, I’m </span>
          <label className="relative inline-block">
            <span className="sr-only">Your role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="cursor-pointer appearance-none rounded-none border-b-[3px] border-ink/80 bg-transparent pb-0.5 pr-8 font-medium text-ink transition-colors duration-200 hover:border-ink focus-visible:outline-offset-4"
            >
              {ROLES.map((item) => (
                <option key={item} value={item} className="bg-surface text-ink">
                  {item}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[0.55em]"
            >
              ▾
            </span>
          </label>
          <span> and I need </span>
          <label className="relative inline-block">
            <span className="sr-only">What you need</span>
            <select
              value={need}
              onChange={(e) => setNeed(e.target.value)}
              className="cursor-pointer appearance-none rounded-none border-b-[3px] border-ink/80 bg-transparent pb-0.5 pr-8 font-medium text-ink transition-colors duration-200 hover:border-ink focus-visible:outline-offset-4"
            >
              {NEEDS.map((item) => (
                <option key={item} value={item} className="bg-surface text-ink">
                  {item}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[0.55em]"
            >
              ▾
            </span>
          </label>
          <span>.</span>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3.5 md:mt-16">
          <a
            href={mailtoHref}
            className="btn-pill bg-ink text-paper hover:bg-ink/90"
          >
            Write the email
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="btn-pill bg-surface text-ink shadow-card hover:bg-surface/95"
          >
            {copied ? "Address copied" : "Copy my address"}
          </button>
        </div>

        <p className="mt-5 text-[0.95rem] text-ink/75" aria-live="polite">
          {copied
            ? `${CONTACT.email} is now on your clipboard.`
            : "This opens a draft in your email app. Nothing is sent until you send it."}
        </p>
      </div>
    </section>
  );
}
