import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="BZG - Büro Zentrum Gera GmbH"
          logoSrc="https://www.buerozentrum-gera.de/wp-content/uploads/2023/02/LOGO_Buerozentrum_85x33mm-980x381.jpg"
          navItems={[
            {
              name: "Sortiment",
              href: "#gallery-tilt-cards"
            },
            {
              name: "Über uns",
              href: "#about"
            },
            {
              name: "Leistungen",
              href: "#services"
            },
            {
              name: "Referenzen",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Kontakt aufnehmen",
            href: "#contact-dark-form-card"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="BZG - Büro Zentrum Gera GmbH"
          logoSrc="https://www.buerozentrum-gera.de/wp-content/uploads/2023/02/LOGO_Buerozentrum_85x33mm-980x381.jpg"
          wordmark="BZG Büro Zentrum Gera"
          columns={[
            {
              title: "Produkte & Möbel",
              links: [
                {
                  text: "Büroausstattung",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "Ergonomische Bürostühle",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "Höhenverstellbare Tische",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "Stauraum & Schränke",
                  href: "#gallery-tilt-cards"
                }
              ]
            },
            {
              title: "Unternehmen",
              links: [
                {
                  text: "Über uns",
                  href: "#about"
                },
                {
                  text: "Service & Beratung",
                  href: "#services"
                },
                {
                  text: "Kundenstimmen",
                  href: "#customers"
                },
                {
                  text: "Häufige Fragen",
                  href: "#faq-tray-accordion-1"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  text: "Altenburger Str. 90, 07546 Gera",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "0365 28700",
                  href: "tel:036528700"
                },
                {
                  text: "info@buerozentrum-gera.de",
                  href: "mailto:info@buerozentrum-gera.de"
                }
              ]
            },
            {
              title: "Rechtliches",
              links: [
                {
                  text: "Impressum",
                  href: "#"
                },
                {
                  text: "Datenschutz",
                  href: "#"
                },
                {
                  text: "AGB",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 BZG - Büro Zentrum Gera GmbH. Alle Rechte vorbehalten."
          topText="Nach oben"
        />
      </footer>
    </div>
  );
}
