import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="BZG Büro Zentrum Gera"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Ihr Partner in Gera"
          title="BZG - Büro Zentrum Gera GmbH"
          description="Ergonomische Büromöbel, durchdachte Raumplanung und verlässlicher Lieferservice für Unternehmen in Gera."
          primaryButton={{
            text: "Sortiment ansehen",
            href: "#gallery-tilt-cards"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/interior-empty-company-office-with-furniture-nobody-it-modern-business-marketing-agency-workspace-with-contemporary-desks-desktop-computers-displaying-financial-charts_482257-38898.jpg"
          imageAlt="empty modern office workspace"
          introDelay={1.2}
          kpis={[
            {
              label: "Google Bewertung",
              value: "4,8 / 5",
              delta: "32 Rev"
            },
            {
              label: "Projekte in Gera",
              value: "3.800+",
              trend: [
                2800,
                3100,
                3400,
                3600,
                3800
              ]
            },
            {
              label: "Erfahrung",
              value: "20+ Jahre"
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          tag="Büroausstattung"
          title="Alles für Ihren Arbeitsplatz"
          description="Hochwertige Qualitätsmöbel und durchdachte Zubehörsysteme für produktive und ergonomische Arbeitswelten."
          linkLabel="Jetzt Anfrage stellen"
          ariaLabel="Übersicht der Produktkategorien von BZG"
          items={[
            {
              title: "Ergonomische Bürostühle",
              tag: "Sitzmöbel",
              description: "Gesundes Sitzen durch individuell anpassbare Stühle und Aktiv-Sitzkonzepte für den Arbeitsalltag.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-office-chair-indoors_23-2151108733.jpg",
              imageAlt: "Still life of office chair indoors"
            },
            {
              title: "Höhenverstellbare Schreibtische",
              tag: "Tischsysteme",
              description: "Elektrisch steuerbare Steh-Sitz-Tische für ein dynamisches und rückenschonendes Arbeiten.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/neat-office-with-computer-worker_482257-119323.jpg",
              imageAlt: "Neat office with computer for worker"
            },
            {
              title: "Funktionale Schranklösungen",
              tag: "Stauraum",
              description: "Aktenschränke, Regale und Rollcontainer mit durchdachter Systemaufteilung für dauerhafte Ordnung.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-workspace-arrangement_23-2148745798.jpg",
              imageAlt: "stationery and glasses on desk"
            },
            {
              title: "Professioneller Bürobedarf",
              tag: "Zubehör",
              description: "Verbrauchsmaterialien und Organisationsmittel für den täglichen reibungslosen Geschäftsbetrieb.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-copybook-with-stationary-wooden-table_23-2148179084.jpg",
              imageAlt: "Empty copybook with stationary on wooden table"
            },
            {
              title: "Blendfreie Bürobeleuchtung",
              tag: "Lichtkonzepte",
              description: "Moderne LED-Leuchten für optimale Ausleuchtung und konzentriertes Arbeiten ohne Ermüdung.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/wooden-desk-with-lamp-laptop_23-2148267481.jpg",
              imageAlt: "Wooden desk with lamp and laptop"
            },
            {
              title: "Effektive Akustikmodule",
              tag: "Raumakustik",
              description: "Schallabsorbierende Stellwände und Deckenpaneele für eine ruhige und angenehme Arbeitsatmosphäre.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/shot-empty-armchair-with-flower-pot_329181-17598.jpg",
              imageAlt: "Shot of empty armchair with flower in pot"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Wir statten Büros in Gera und der Region so aus, dass Arbeit leicht von der Hand geht – ergonomisch, durchdacht und zügig umgesetzt."
          items={[
            {
              icon: "user-check",
              title: "Ergonomische Beratung",
              description: "Passgenaue Sitz- und Tischlösungen für gesundes Arbeiten im Büro."
            },
            {
              icon: "building",
              title: "Komplette Einrichtung",
              description: "Ganzheitliche Raumkonzepte vom einzelnen Arbeitsplatz bis zur ganzen Etage."
            },
            {
              icon: "truck",
              title: "Regionale Lieferung",
              description: "Schnelle Lieferung und fachgerechte Montage vor Ort in Gera."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Unser Service"
          title="Von der Idee bis zum fertigen Büro"
          description="Wir begleiten Ihr Projekt persönlich – von der ersten Beratung bis zur professionellen Montage in Gera."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/office-desktop-with-swivel-chair_23-2148174108.jpg"
          items={[
            {
              tag: "Beratung",
              title: "Ergonomische Büromöbel",
              description: "Gesund arbeiten mit höhenverstellbaren Tischen und ergonomischen Stühlen.",
              tags: [
                "Ergonomie",
                "Schreibtische",
                "Bürostühle",
                "Beratung"
              ]
            },
            {
              title: "Zufriedene Kunden",
              description: "Vertrauen durch jahrelange Erfahrung in Gera und Umgebung.",
              value: "3.8k+",
              valueLabel: "Erfolgreiche Projekte"
            },
            {
              title: "Bedarfsanalyse vor Ort",
              description: "Wir prüfen Ihre Räume direkt vor Ort und planen die optimale Aufteilung.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-desk-with-notepad-keyboard_23-2148557253.jpg",
              imageAlt: "Top view of desk with notepad and keyboard"
            },
            {
              title: "Ablauf & Montage",
              description: "Unser eigenes Fachpersonal übernimmt die komplette Abwicklung.",
              rows: [
                {
                  label: "Erste Beratung & Aufmaß",
                  value: "Inklusive"
                },
                {
                  label: "3D-Raumplanung",
                  value: "Kostenfrei"
                },
                {
                  label: "Lieferung & Aufbau",
                  value: "Pünktlich"
                }
              ]
            },
            {
              title: "Lieferung & Fachmontage",
              description: "Ihr geschultes Team bringt Möbel direkt an den Arbeitsplatz.",
              imageSrc: "https://img.b2bpic.net/free-photo/office-desk-with-computer-screen-desk-chair_23-2148821883.jpg",
              imageAlt: "Office desk with computer screen and desk chair"
            },
            {
              title: "Top Kundenservice",
              description: "Ausgezeichneter Service für Unternehmen in der Region Gera.",
              value: "4.8",
              valueLabel: "Google Bewertung"
            }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Kundenstimmen"
          title="Erfahrungen aus der Praxis"
          items={[
            {
              company: "Medienhaus Gera",
              quote: "Die ergonomischen Bürostühle und höhenverstellbaren Tische von BZG haben den Komfort in unseren Redaktionsräumen spürbar verbessert. Pünktliche Lieferung und top Beratung.",
              name: "Jonas Fischer",
              role: "Büroleiter",
              imageSrc: "https://img.b2bpic.net/free-photo/young-cheerful-readhead-bearded-man-white-shirt-sitting-his-workplace_171337-9854.jpg",
              imageAlt: "Young cheerful readhead bearded man in white shirt, sitting on his workplace",
              stats: [
                {
                  label: "Ausgestattete Plätze",
                  value: "45 Arbeitsplätze"
                },
                {
                  label: "Lieferung",
                  value: "Termingerecht"
                }
              ]
            },
            {
              company: "Schneider IT",
              quote: "Von der Raumplanung bis zur Montage der Systemmöbel lief alles perfekt. Die individuelle Beratung durch das Geraer Team war absolut professionell.",
              name: "Julia Schneider",
              role: "Inhaberin",
              imageSrc: "https://img.b2bpic.net/free-photo/young-businesswoman-office_329181-8855.jpg",
              imageAlt: "Young businesswoman in office",
              stats: [
                {
                  label: "Planungszeit",
                  value: "Nur 2 Wochen"
                },
                {
                  label: "Zufriedenheit",
                  value: "100 Prozent"
                }
              ]
            },
            {
              company: "Neumann Finanz",
              quote: "Die neue Büroeinrichtung überzeugt durch Qualität und Funktionalität. Unsere Mitarbeiter schätzen die ergonomische Ausstattung im Alltag sehr.",
              name: "Florian Neumann",
              role: "HR Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/pensive-businessman-working-office-reading-email-laptop_637285-6750.jpg",
              imageAlt: "Pensive businessman working in the office and reading an email on laptop",
              stats: [
                {
                  label: "Ergonomie-Standard",
                  value: "Sehr gut"
                },
                {
                  label: "Service",
                  value: "Erstklassig"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Häufige Fragen"
          title="Antworten zu Service und"
          highlight="Ablauf"
          items={[
            {
              title: "Wie lange sind die Lieferzeiten?",
              description: "Lagernde Artikel und Bürobedarf liefern wir meist innerhalb weniger Tage. Bei individuellen Möbeln nennen wir Ihnen den genauen Termin direkt bei der Bestellung."
            },
            {
              title: "Montieren Sie die gelieferten Büromöbel auch?",
              description: "Ja, unser Team übernimmt die vollständige Anlieferung und den fachgerechten Aufbau direkt bei Ihnen im Büro."
            },
            {
              title: "Bieten Sie Vor-Ort-Beratung an?",
              description: "Ja, wir kommen gerne zu Ihnen nach Gera, Altenburg und Umgebung, um Ihre Räume zu vermessen und Sie persönlich zu beraten."
            },
            {
              title: "Können Bürostühle vorab getestet werden?",
              description: "Gerne stellen wir Ihnen ergonomische Teststühle für ein Probe-Sitzen in Ihren eigenen Büroräumen zur Verfügung."
            }
          ]}
          help={{
            label: "Direkter Kontakt",
            title: "Noch Fragen zur Büroplanung?",
            description: "Julia Schneider, Fachberaterin in Gera, hilft Ihnen bei allen Fragen persönlich weiter.",
            cta: {
              text: "Jetzt anfragen",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/stylish-woman-talking-phone-with-partners-workplace-considering-contract_197531-10675.jpg",
            imageAlt: "Stylish woman talking on phone with partners in workplace, considering contract."
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Wir planen Ihre neue Büroausstattung"
          formTitle="Jetzt Beratung anfragen"
          fields={{
            name: "Vollständiger Name",
            email: "E-Mail-Adresse",
            company: "Firma oder Organisation",
            message: "Ihre Nachricht oder Projektbeschreibung"
          }}
          placeholders={{
            name: "z. B. Julia Schneider",
            email: "info@buerozentrum-gera.de",
            company: "Ihre Firma in Gera",
            message: "Beschreiben Sie Ihre Wünsche für Büromöbel und Ergonomie."
          }}
          submitText="Anfrage senden"
          sendingText="Wird gesendet..."
          successText="Vielen Dank! Wir melden uns umgehend bei Ihnen."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
          imageSrc="https://img.b2bpic.net/free-photo/laptop-table_23-2148868359.jpg"
          imageAlt="Laptop on table"
          ariaLabel="Kontaktformular für Büroausstattung in Gera"
        />
      </div>
    </>
  );
}
