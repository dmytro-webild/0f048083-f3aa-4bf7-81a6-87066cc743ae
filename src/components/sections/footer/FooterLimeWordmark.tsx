import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href?: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterLimeWordmarkProps = {
  description?: string;
  primaryButton?: { text: string; href?: string };
  columns?: FooterColumn[];
  wordmark?: string;
  city?: string;
  timeZone?: string;
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultColumns: FooterColumn[] = [
  { title: "Leistungen", links: [{ text: "Malerarbeiten", href: "/malerarbeiten" }, { text: "Trockenbau", href: "/trockenbau" }] },
  { title: "Kontakt", links: [{ text: "0174 8960080", href: "tel:01748960080" }, { text: "[E-MAIL]" }] },
];

const formatTime = (timeZone: string) => {
  try {
    return new Intl.DateTimeFormat("de-DE", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("de-DE", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date());
  }
};

const FooterLimeWordmark = ({
  description = "Ihr zuverlässiger Maler- und Trockenbaubetrieb für das Unterallgäu.",
  primaryButton = { text: "Jetzt anrufen: 0174 8960080", href: "tel:01748960080" },
  columns = defaultColumns,
  city = "Unterallgäu",
  timeZone = "Europe/Berlin",
  copyright = "© 2026 Maler- & Trockenbaubetrieb Kulla",
  ariaLabel,
  className,
}: FooterLimeWordmarkProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(formatTime(timeZone));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -5% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <footer aria-label={ariaLabel ?? "Footer"} className={cn("relative flex flex-col overflow-hidden bg-[#2E3338] pt-10 pb-10 text-white", className)}>
      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:gap-[var(--gap)]">
          <div className="flex max-w-[25rem] flex-col items-start gap-4">
            {description && (
              <motion.p {...rise(0)} className="text-balance text-[length:var(--text-body-lg)] font-medium leading-[1.3] text-white">
                {description}
              </motion.p>
            )}
            {primaryButton && (
              <motion.div {...rise(0.1)}>
                <a
                  href={primaryButton.href ?? "#"}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E07A2F] px-6 py-3 text-[length:var(--text-body)] font-medium text-white transition-colors hover:bg-[#c96924]"
                >
                  <span>{primaryButton.text}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                  </svg>
                </a>
              </motion.div>
            )}
          </div>
          <div className="flex flex-wrap gap-x-[clamp(3rem,5.5vw,5rem)] gap-y-6">
            {columns.map((column, index) => (
              <motion.div key={column.title} {...rise(0.1 + index * 0.08)} className="flex flex-col gap-3 lg:flex-row lg:gap-12">
                <p className="whitespace-nowrap pt-1 font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-white before:content-['↳_']">{column.title}</p>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.text}>
                      {link.href ? (
                        <a href={link.href} className="whitespace-nowrap text-[length:var(--text-body)] text-white underline-offset-4 transition-all hover:underline">
                          {link.text}
                        </a>
                      ) : (
                        <span className="whitespace-nowrap text-[length:var(--text-body)] text-white">
                          {link.text}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-white/20 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <motion.div {...rise(0.2)} className="flex flex-col gap-2 font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-white lg:flex-row lg:gap-6">
            <p className="whitespace-nowrap tabular-nums">
              {city}: {time}
            </p>
            <p className="whitespace-nowrap">{copyright}</p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default FooterLimeWordmark;