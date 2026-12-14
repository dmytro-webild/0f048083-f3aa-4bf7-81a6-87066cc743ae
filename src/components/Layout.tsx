import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Maler- & Trockenbaubetrieb Kulla"
          navItems={[
            {
              name: "Start",
              href: "/"
            },
            {
              name: "Malerarbeiten",
              href: "/malerarbeiten"
            },
            {
              name: "Trockenbau",
              href: "/trockenbau"
            },
            {
              name: "Kontakt",
              href: "/kontakt"
            }
          ]}
          primaryButton={{
            text: "Anfrage senden",
            href: "/kontakt"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="Ihr zuverlässiger Maler- und Trockenbaubetrieb für das Unterallgäu. Wir bieten professionelle Leistungen aus einer Hand."
          primaryButton={{
            text: "Jetzt anrufen: 0174 8960080",
            href: "tel:0174 8960080"
          }}
          columns={[
            {
              title: "Leistungen",
              links: [
                {
                  text: "Malerarbeiten",
                  href: "/malerarbeiten"
                },
                {
                  text: "Trockenbau",
                  href: "/trockenbau"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  text: "0174 8960080",
                  href: "tel:0174 8960080"
                },
                {
                  text: "info@maler-kulla.de",
                  href: "mailto:info@maler-kulla.de"
                },
                {
                  text: "Anfrage senden",
                  href: "/kontakt"
                }
              ]
            },
            {
              title: "Rechtliches",
              links: [
                {
                  text: "Impressum",
                  href: "/impressum"
                },
                {
                  text: "Datenschutz",
                  href: "/datenschutz"
                }
              ]
            }
          ]}
          wordmark="Maler- & Trockenbaubetrieb Kulla"
          city="Unterallgäu"
          timeZone="Europe/Berlin"
          copyright="© 2026 Maler- & Trockenbaubetrieb Kulla"
        />
      </footer>
    </div>
  );
}
