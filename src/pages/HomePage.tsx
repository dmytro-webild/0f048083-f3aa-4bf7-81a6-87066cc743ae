import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="Maler- & Trockenbaubetrieb Kulla"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Maler- und Trockenbau aus einer Hand"
          description="Qualität, Präzision und Zuverlässigkeit für Ihr Zuhause. Von der Planung bis zur perfekten Ausführung."
          primaryButton={{
            text: "Anfrage senden",
            href: "#contact"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1797258184568-jskj9rqd.png"
          imageAlt="Maler- und Trockenbau aus einer Hand"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Unsere Qualität"
          title="Wir stehen für saubere Malerarbeiten und fachgerechten Trockenbau im Unterallgäu – verlässlich, präzise und alles aus einer Hand."
          button={{
            text: "Mehr erfahren",
            href: "/malerarbeiten"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1797258184632-rangrc53.png"
          imageAlt="Wir stehen für saubere Malerarbeiten und fachgerechten Trockenbau im Unterallgäu – verlässlich, präzise und alles aus einer Hand."
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="So läuft Ihr Auftrag ab"
          linkText="Mehr erfahren"
          items={[
            {
              title: "1. Anfrage",
              description: "Sie kontaktieren uns via Telefon oder Formular.",
              facts: [
                "Schnelle Erstberatung",
                "Unverbindlicher Kontakt"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1797258185702-ov8a21ll.png",
              imageAlt: "1. Anfrage",
              href: "#contact"
            },
            {
              title: "2. Besichtigung",
              description: "Wir schauen uns Ihr Projekt direkt vor Ort an.",
              facts: [
                "Genaue Bestandsaufnahme",
                "Termin nach Absprache"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1797258184890-bu4z3ma8.png",
              imageAlt: "2. Besichtigung",
              href: "#contact"
            },
            {
              title: "3. Angebot",
              description: "Sie erhalten ein faires, transparentes Angebot.",
              facts: [
                "Faire Festpreise",
                "Detaillierte Aufstellung"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1797258184635-8w3wlrqf.png",
              imageAlt: "3. Angebot",
              href: "#contact"
            },
            {
              title: "4. Ausführung",
              description: "Wir setzen Ihr Vorhaben fachgerecht und sauber um.",
              facts: [
                "Saubere Handwerksarbeit",
                "Pünktliche Fertigstellung"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/worker-walking-stairs-carrying-paint_23-2148384566.jpg",
              imageAlt: "Worker walking on stairs carrying paint",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="Trockenbau"
          title="Sauberer Trockenbau für Ihre Räume"
          description="Wir schaffen neue Raumkonzepte durch Trennwände, Deckensysteme und fachgerechte Verkleidungen aus einer Hand."
          button={{
            text: "Anfrage senden",
            href: "/kontakt"
          }}
          items={[
            {
              title: "Passgenaue Trennwände",
              description: "Neue Räume durch passgenaue Trennwände. Wir gestalten flexible Grundrisse für Wohnungen und Büros."
            },
            {
              title: "Abgehängte Decken",
              description: "Moderne Deckensysteme und verbesserte Akustik. Wir integrieren Beleuchtung und verkleiden Installationen sauber."
            },
            {
              title: "Ausbau im Dachgeschoss",
              description: "Mehr Wohnraum unter dem Dach. Wir verkleiden Dachschrägen und schaffen behagliche Wohnbereiche."
            },
            {
              title: "Vorsatzschalen & Verkleidungen",
              description: "Professionelle Vorsatzschalen für Wand und Decke. Ideal für Isolierung, Kabelführung und ebene Flächen."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Sprechen Sie uns an"
          submitText="Anfrage senden"
          successText="Vielen Dank. Wir melden uns umgehend bei Ihnen."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/view-interior-design-space-with-color-year-furnishings-decorations_23-2151397351.jpg",
              imageAlt: "View of interior design space with color of the year furnishings and decorations"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/human-hands-working-it-yourself-project_23-2151509475.jpg",
              imageAlt: "Human hands working on a do it yourself project"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/tiler-working-renovation-apartment_23-2149278582.jpg",
              imageAlt: "Tiler working on renovation of apartment"
            }
          ]}
          sendingText="Wird gesendet..."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
          labels={{
            name: "Name *",
            company: "Ort des Objekts",
            email: "E-Mail-Adresse",
            message: "Ihre Nachricht *"
          }}
        />
      </div>
    </>
  );
}
