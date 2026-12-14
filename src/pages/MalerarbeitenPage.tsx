import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";

const wipe = [0.65, 0, 0.35, 1] as const;

const services = [
  {
    title: "Innenanstrich von Wänden & Decken",
    description: "Saubere Anstriche für frischen Wind in Ihren Wohn- und Arbeitsräumen. Wir verwenden hochwertige, emissionsarme Farben für ein perfektes Raumklima.",
  },
  {
    title: "Tapezierarbeiten",
    description: "Fachgerechtes Anbringen von Tapeten aller Art – von schlichten Raufasertapeten bis hin zu modernen Vliestapeten und Mustertapeten.",
  },
  {
    title: "Spachtelarbeiten",
    description: "Glattes Finish für ebenmäßige Wände. Wir übernehmen die Untergrundvorbereitung und Spachtelarbeiten bis zu hohen Oberflächengüten.",
  },
  {
    title: "Lackierarbeiten",
    description: "Professionelle Lackierung von Türen, Fenstern, Heizkörpern und Holzbauteilen für langlebigen Schutz und saubere Optik.",
  },
  {
    title: "Fassadenanstrich",
    description: "Schutz und Ästhetik für Ihr Gebäude von außen. Witterungsbeständige Fassadenanstriche, die Ihr Gebäude langfristig schützen.",
  },
];

export default function MalerarbeitenPage() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <div className="pt-[6rem] pb-[var(--section-space)] bg-background text-foreground">
      <div className="mx-auto w-[var(--container)] flex flex-col gap-12">
        <div className="flex flex-col items-start gap-4 max-w-3xl">
          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: kit.fast, ease: wipe }}
            className="origin-left bg-[#2E3338] px-[0.5rem] py-[0.25rem] text-white"
          >
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: kit.fast, delay: kit.fast }}
              className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-white"
            >
              Unsere Leistungen
            </motion.p>
          </motion.div>

          <MaskedLineReveal
            tag="h1"
            text="Malerarbeiten"
            stagger={0.06}
            duration={kit.base}
            ease={kit.ease}
            className="text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] font-[family-name:var(--font-heading)] font-[weight:var(--heading-weight)] text-[#2E3338]"
          />

          <p className="text-[length:var(--text-body-lg)] text-[#4A5056] leading-relaxed">
            Wir bieten professionelle Malerarbeiten für Innen- und Außenbereiche im Unterallgäu. Präzise, sauber und verlässlich.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <HydraArrowPill text="Anfrage senden" href="/kontakt" tone="lime" />
            <HydraArrowPill text="Jetzt anrufen: 0174 8960080" href="tel:+491748960080" tone="deep" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {services.map((item, idx) => (
            <motion.div
              key={idx}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: idx * 0.08 }}
              className="rounded-[var(--radius-card)] border border-[#DADDE0] bg-white p-6 md:p-8 shadow-xs transition-shadow hover:shadow-md flex flex-col gap-3"
            >
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold text-[#2E3338]">
                {item.title}
              </h3>
              <p className="text-[length:var(--text-body)] text-[#4A5056] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
