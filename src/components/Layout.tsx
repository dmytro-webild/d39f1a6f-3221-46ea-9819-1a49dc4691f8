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
              name: "Start",
              href: "#home"
            },
            {
              name: "Brother MFC-L8730CDW",
              href: "#brother-mfc"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Angebot anfragen",
              href: "#contact-dark-form-card"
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
              title: "Brother MFC-L8730CDW",
              links: [
                {
                  text: "Highlights & Spezifikation",
                  href: "#brother-mfc"
                },
                {
                  text: "4-in-1 Farblaser Multifunktion",
                  href: "#brother-mfc"
                },
                {
                  text: "Häufige Fragen & Antworten",
                  href: "#faq"
                }
              ]
            },
            {
              title: "BZG Fachpartner Gera",
              links: [
                {
                  text: "Vor-Ort Service in Gera",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Managed Print Services",
                  href: "#brother-mfc"
                },
                {
                  text: "Angebot anfordern",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Kontakt & Anfahrt",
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
