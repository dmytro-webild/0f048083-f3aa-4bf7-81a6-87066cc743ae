import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const wipe = [0.65, 0, 0.35, 1] as const;

export default function DatenschutzPage() {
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
            text="Datenschutzerklärung"
            stagger={0.06}
            duration={kit.base}
            ease={kit.ease}
            className="text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] font-[family-name:var(--font-heading)] font-[weight:var(--heading-weight)] text-[#2E3338]"
          />
        </div>

        <div className="flex flex-col gap-6 text-[length:var(--text-body)] text-[#4A5056] leading-relaxed">
          <section className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[#DADDE0] bg-white p-6 shadow-xs">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold text-[#2E3338]">1. Datenschutz auf einen Blick</h2>
            <p>
              Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen. Nachfolgend informieren wir Sie über die Verarbeitung personenbezogener Daten bei der Nutzung unserer Website. Ihre Angaben werden nur zur Bearbeitung Ihrer Anfrage verwendet.
            </p>
          </section>

          <section className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[#DADDE0] bg-white p-6 shadow-xs">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold text-[#2E3338]">2. Verantwortlicher</h2>
            <p>
              Maler- & Trockenbaubetrieb Kulla<br />
              Unterallgäu, Deutschland<br />
              Telefon: 0174 8960080
            </p>
          </section>

          <section className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[#DADDE0] bg-white p-6 shadow-xs">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold text-[#2E3338]">3. Erfassung von Daten bei Kontaktanfragen</h2>
            <p>
              Wenn Sie uns per Kontaktformular oder E-Mail Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
          </section>

          <section className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[#DADDE0] bg-white p-6 shadow-xs">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold text-[#2E3338]">4. Ihre Rechte</h2>
            <p>
              Sie haben jederzeit das Recht auf kostenlose Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
