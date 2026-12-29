import { useEffect, useState } from "react";
import { CONTACT, SOCIALS } from "../../constants";

function formatAbujaTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export default function Footer() {
  const [time, setTime] = useState(formatAbujaTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatAbujaTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const github = SOCIALS.find((s) => s.name === "github");
  const linkedin = SOCIALS.find((s) => s.name === "linkedin");

  return (
    <footer className="gutter flex flex-col justify-between gap-4 border-t border-hairline bg-paper py-6 text-[0.95rem] text-muted sm:flex-row sm:items-center">
      <p className="tabular-nums text-ink">
        Adeboye Bello, Abuja{time ? `, ${time}` : ""}
      </p>

      <div className="flex flex-wrap items-center gap-6">
        {github && (
          <a
            href={github.url}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors duration-200 hover:text-ink"
          >
            GitHub
          </a>
        )}
        {linkedin && (
          <a
            href={linkedin.url}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors duration-200 hover:text-ink"
          >
            LinkedIn
          </a>
        )}
        <a
          href={`mailto:${CONTACT.email}`}
          className="text-muted transition-colors duration-200 hover:text-ink"
        >
          Email
        </a>
      </div>
    </footer>
  );
}
