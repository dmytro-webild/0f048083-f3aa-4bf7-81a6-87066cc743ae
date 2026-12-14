import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const wipe = [0.65, 0, 0.35, 1] as const;

export default function ImpressumPage() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <div className="pt-[6rem] pb-[var(--section-space)] bg-background text-foreground">
      <div className="mx-auto w-[var(--container)] flex flex-col gap-8 max-w-3xl">
        <div className="flex flex-col items-start gap-4">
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
              Rechtliches
            </motion.p>
          </motion.div>

          <MaskedLineReveal
            tag="h1"
            text="Impressum"
            stagger={0.06}
            duration={kit.base}
            ease={kit.ease}
            className="text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] font-[family-name:var(--font-heading)] font-[weight:var(--heading-weight)] text-[#2E3338]"
          />
        </div>

        <div className="flex flex-col gap-6 text-[length:var(--text-body)] text-[#4A5056] leading-relaxed">
          <section className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[#DADDE0] bg-white p-6 shadow-xs">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold text-[#2E3338]">Angaben gemäß § 5 TMG</h2>
            <p>
              Maler- & Trockenbaubetrieb Kulla<br />
              Unterallgäu, Deutschland
            </p>
          </section>

          <section className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[#DADDE0] bg-white p-6 shadow-xs">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold text-[#2E3338]">Kontakt</h2>
            <p>
              Telefon: <a href="tel:+491748960080" className="underline hover:text-[#2E3338]">0174 8960080</a><br />
              E-Mail: Kontakt über Formular
            </p>
          </section>

          <section className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[#DADDE0] bg-white p-6 shadow-xs">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold text-[#2E3338]">Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
