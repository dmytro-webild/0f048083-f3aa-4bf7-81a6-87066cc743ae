import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Industry = { title: string; description?: string; facts?: string[]; imageSrc?: string; imageAlt?: string; href?: string };

type ServicesIndustryTilesProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Industry[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const columns = (count: number) => {
  if (count <= 1) return "grid-cols-1";
  if (count === 2) return "grid-cols-1 sm:grid-cols-2";
  if (count === 3) return "grid-cols-1 md:grid-cols-3";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
};

type ProcessCardProps = { item: Industry; index: number; reduce: boolean };

const ProcessCard = ({ item, index, reduce }: ProcessCardProps) => {
  const kit = useKitMotion();
  const liRef = useRef<HTMLLIElement>(null);
  const inView = useInView(liRef, { once: true, margin: "0px 0px -10% 0px" });

  const match = item.title.match(/^(\d+\.)\s*(.*)$/);
  const numStr = match ? match[1] : null;
  const titleText = match ? match[2] : item.title;

  return (
    <motion.li
      ref={liRef}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.08 }}
      className="flex h-full flex-col"
    >
      <div className="flex flex-1 flex-col overflow-hidden rounded-[var(--radius-card)] border border-[#DADDE0] bg-white p-5 shadow-xs transition-shadow hover:shadow-md">
        {item.imageSrc && (
          <div className="relative mb-4 h-40 w-full overflow-hidden rounded-[var(--radius-image)] bg-[#F3F4F5]">
            <Media
              src={item.imageSrc}
              alt={item.imageAlt ?? item.title}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col">
          <h3 className="mb-2 flex items-baseline gap-1.5 text-[length:var(--text-body-lg)] font-bold leading-snug text-[#2E3338]">
            {numStr && <span className="font-mono text-xl font-extrabold text-[#E07A2F]">{numStr}</span>}
            <span>{titleText}</span>
          </h3>
          {item.description && (
            <p className="text-[length:var(--text-body)] leading-relaxed text-[#4A5056]">
              {item.description}
            </p>
          )}
          {item.facts && item.facts.length > 0 && (
            <ul className="mt-4 flex flex-col gap-1.5 border-t border-[#DADDE0] pt-3">
              {item.facts.map((fact, factIndex) => (
                <li key={factIndex} className="flex items-center gap-2 text-[length:var(--text-small)] text-[#4A5056]">
                  <span className="size-1.5 rounded-full bg-[#E07A2F] shrink-0" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.li>
  );
};

const ServicesIndustryTiles = ({ label, title = "So läuft Ihr Auftrag ab", description, items = [], ariaLabel, className }: ServicesIndustryTilesProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();

  return (
    <section aria-label={ariaLabel ?? title ?? "Prozess"} className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {(label || title || description) && (
          <div className="mb-8 flex flex-col items-start gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex w-full min-w-0 flex-col items-start gap-3">
              {label && (
                <div className="bg-[#2E3338] px-2 py-1 text-white">
                  <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase tracking-wider">
                    {label}
                  </p>
                </div>
              )}
              {title && (
                <MaskedLineReveal
                  tag="h2"
                  text={title}
                  stagger={0.06}
                  duration={kit.base}
                  ease={kit.ease}
                  className="max-w-[16em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] font-[family-name:var(--font-heading)] font-[weight:var(--heading-weight)] text-[#2E3338]"
                />
              )}
            </div>
            {description && (
              <p className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-[#4A5056] lg:max-w-[22rem]">
                {description}
              </p>
            )}
          </div>
        )}

        <ul className={cn("grid gap-5", columns(items.length))}>
          {items.map((item, index) => (
            <ProcessCard key={index} item={item} index={index} reduce={reduce} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServicesIndustryTiles;