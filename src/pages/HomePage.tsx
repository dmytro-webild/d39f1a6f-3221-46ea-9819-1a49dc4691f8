import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import BrotherSpecShowcase from "@/components/sections/features/BrotherSpecShowcase";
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
      <ScrollToneBackdrop />

      <LoaderChipFill label="BZG – Ihr Brother Fachpartner in Gera" />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Führender Brother Fachhandelspartner in Gera"
          title="Brother Premium-Drucksysteme & Service in der Region Gera"
          description="Das Büro Zentrum Gera (BZG) ist Ihr zertifizierter Ansprechpartner für Brother Produkte. Im Fokus: Das leistungsstarke Brother MFC-L8730CDW 4-in-1 Farblaser-Multifunktionsgerät mit exzellentem Vor-Ort-Service."
          primaryButton={{
            text: "Brother MFC-L8730CDW entdecken",
            href: "#brother-mfc"
          }}
          secondaryButton={{
            text: "Angebot in Gera anfordern",
            href: "#contact-dark-form-card"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/empty-company-desk-with-landline-phone-documents-work-financial-strategy-with-business-charts-startup-growth-nobody-table-with-professional-computer-close-up_482257-46115.jpg?_wi=1"
          imageAlt="Empty company desk with landline phone and documents to work on financial strategy with business charts for startup grow"
          introDelay={1.2}
          kpis={[
            {
              label: "Druckgeschwindigkeit",
              value: "31 S./Min.",
              delta: "Farbe & S/W"
            },
            {
              label: "Brother Fachpartner",
              value: "Region Gera",
              delta: "Vor-Ort-Service"
            },
            {
              label: "Google Bewertung",
              value: "4,8 / 5",
              delta: "32 Rezensionen"
            }
          ]}
        />
      </div>

      {/* Central Highlight: Brother MFC-L8730CDW Technical Specifications */}
      <div id="brother-mfc" data-webild-section="BrotherSpecShowcase" data-webild-section-id="BrotherSpecShowcase-1" data-section="brother-mfc">
        <BrotherSpecShowcase
          tag="Zentrales Highlight & Empfehlung"
          title="Brother MFC-L8730CDW"
          subtitle="Das professionelle 4-in-1 Farblaser-Multifunktionsgerät für maximale Effizienz im Büroalltag – präsentiert vom Büro Zentrum Gera."
          specDocImageSrc="https://storage.googleapis.com/webild/users/user_3N6ityH59tAiQdBbk7VS5AfVFb0/uploaded-1797097015675-6ky1jjnl.jpg"
          productImageSrc="https://img.b2bpic.net/free-photo/young-woman-working-home_329181-4321.jpg"
          specs={[
            {
              icon: "printer",
              label: "Gerätetyp & Funktionen",
              value: "4-in-1 Farblaser + ADF",
              subtext: "Drucken, Scannen, Kopieren, Faxen mit automatischem Vorlageneinzug (ADF)"
            },
            {
              icon: "zap",
              label: "Druckgeschwindigkeit",
              value: "bis zu 31 Seiten/Min.",
              subtext: "Hohes Tempo in Farbe & S/W für produktiven Workflow"
            },
            {
              icon: "layers",
              label: "Duplexgeschwindigkeit",
              value: "bis zu 20 Seiten/Min.",
              subtext: "10 Blätter/Min. beidseitig in Farbe & S/W"
            },
            {
              icon: "zap",
              label: "Aufwärm- & Startzeit",
              value: "< 9,9 Sek. Erster Druck",
              subtext: "Aufwärmzeit < 15,1 Sek. aus dem Schlafmodus"
            },
            {
              icon: "file",
              label: "Druckauflösung",
              value: "bis zu 2.400 x 600 dpi",
              subtext: "Brillante Farbdrucke & gestochen scharfe Texte"
            },
            {
              icon: "cpu",
              label: "Prozessor & Speicher",
              value: "1.200 MHz | 512 MB intern",
              subtext: "Starke Leistung für anspruchsvolle Druckaufträge"
            },
            {
              icon: "wifi",
              label: "Schnittstellen & Konnektivität",
              value: "WLAN, Gigabit LAN, USB 2.0 & NFC",
              subtext: "Wi-Fi Direkt, Dualband WLAN (2,4/5,0 GHz), USB Host"
            },
            {
              icon: "shield",
              label: "Emulation & Papierhandling",
              value: "PCL6, BR-Script3 | 250 Blatt",
              subtext: "PostScript 3 Language Emulation & 250-Blatt Papierkassette"
            }
          ]}
          highlights={[
            "Offizieller Fachhandelspartner BZG direkt in Gera (Altenburger Str. 90)",
            "Fachgerechte Vor-Ort-Installation & Netzwerkeinbindung in Ihren Büroräumen",
            "Zuverlässige Belieferung mit Original Brother Toner & Verbrauchsmaterial",
            "Attraktive Kauf-, Miet- & Leasingmodelle inkl. Wartungsvertrag"
          ]}
          primaryCta={{
            text: "Angebot für MFC-L8730CDW anfragen",
            href: "#contact-dark-form-card"
          }}
          secondaryCta={{
            text: "Telefonische Beratung: 0365 28700",
            href: "tel:036528700"
          }}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          tag="Brother Sortiment bei BZG"
          title="Brother Lösungen für Unternehmen in Gera"
          description="Entdecken Sie moderne Drucksysteme, Multifunktionsgeräte und erstklassigen Service aus einer Hand."
          linkLabel="Beratung anfragen"
          ariaLabel="Überblick des Brother Produktsortiments beim Büro Zentrum Gera"
          items={[
            {
              title: "Brother MFC-L8730CDW",
              tag: "4-in-1 Highlight",
              description: "Farblaser-Multifunktionsgerät mit 31 S./Min., Duplex & NFC für anspruchsvolle Arbeitsgruppen.",
              href: "#brother-mfc",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-company-desk-with-landline-phone-documents-work-financial-strategy-with-business-charts-startup-growth-nobody-table-with-professional-computer-close-up_482257-46115.jpg?_wi=2",
              imageAlt: "Empty company desk with landline phone and documents to work on financial strategy with business charts for startup grow"
            },
            {
              title: "Mono- & Farblaserdrucker",
              tag: "Drucksysteme",
              description: "Leistungsstarke Brother Einzelfunktionsdrucker für hohe Druckvolumen und niedrige Seitenpreise.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/home-printer-based-toner_23-2149287463.jpg",
              imageAlt: "Home printer based on toner"
            },
            {
              title: "Original Brother Toner & Zubehör",
              tag: "Verbrauchsmaterial",
              description: "Schnelle Lieferung von Original-Tonerkassetten und Trommeleinheiten direkt in Gera.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-cmyk-toners-composition_23-2149120730.jpg",
              imageAlt: "Still life cmyk toners composition"
            },
            {
              title: "Managed Print Services (MPS)",
              tag: "Seitenpreisverträge",
              description: "Automatische Tonerbelieferung und vorausschauende Wartung ohne Aufwand für Ihr Team.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-company-desk-with-landline-phone-documents-work-financial-strategy-with-business-charts-startup-growth-nobody-table-with-professional-computer-close-up_482257-46115.jpg?_wi=3",
              imageAlt: "Empty company desk with landline phone and documents to work on financial strategy with business charts for startup grow"
            },
            {
              title: "Vor-Ort-Service & Reparatur",
              tag: "Technischer Support",
              description: "Eigene geschulte Techniker für schnelle Hilfe, Wartung und Reparatur in der Region Gera.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-still-life-printer-composition_23-2149120733.jpg",
              imageAlt: "Top view still life printer composition"
            },
            {
              title: "Brother Kopierer Miete & Leasing",
              tag: "Finanzierung",
              description: "Flexible Laufzeiten, planbare Monatsraten und All-in-One Wartung für Brother Kopiersysteme in Gera.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/printer-with-white-sheets_1232-570.jpg",
              imageAlt: "Printer with white sheets"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Als führender Fachhandelspartner für Brother-Produkte in Gera bieten wir Unternehmen persönliche Beratung, erstklassige Geräte und schnellen Vor-Ort-Service."
          items={[
            {
              icon: "user-check",
              title: "Zertifizierte Brother Fachberatung",
              description: "Bedarfsgerechte Auswahl von Brother Druckern & Kopiergeräten für Ihre Workflows."
            },
            {
              icon: "building",
              title: "Komplette Integration",
              description: "Fachgerechte Installation, Netzwerkeinbindung und Treiberkonfiguration vor Ort."
            },
            {
              icon: "truck",
              title: "Regionaler Vor-Ort-Support",
              description: "Schnelle Reaktionszeiten bei Wartung, Reparatur & Tonerlieferung in Gera & Umgebung."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Service & Betreuung"
          title="Warum BZG der beste Brother Partner in Gera ist"
          description="Von der Beratung über den Aufbau bis zur langfristigen Belieferung – BZG steht für Qualität und Verlässlichkeit."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/white-d-printing-piece_93675-131715.jpg"
          items={[
            {
              tag: "Highlight",
              title: "Brother MFC-L8730CDW",
              description: "4-in-1 Farblaser mit 31 S./Min., Duplex, 512 MB Speicher, NFC und 2.400 x 600 dpi Auflösung.",
              tags: [
                "4-in-1",
                "31 S./Min.",
                "Duplex",
                "WLAN / NFC",
                "PCL6 / BR-Script3"
              ]
            },
            {
              title: "Regionale Präsenz",
              description: "Seit über 36 Jahren Ihr vertrauenswürdiger Fachpartner in Gera.",
              value: "3.800+",
              valueLabel: "Betreute Systeme in Gera"
            },
            {
              title: "Vor-Ort-Analyse & Teststellung",
              description: "Wir analysieren Ihr Druckvolumen und testen das optimale Brother Gerät in Ihren Räumen.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-still-life-printer-composition_23-2149120741.jpg",
              imageAlt: "Top view still life printer composition"
            },
            {
              title: "Managed Print Service Ablauf",
              description: "Transparente Kosten, automatische Tonerbelieferung und volle Kostenkontrolle.",
              rows: [
                {
                  label: "Vor-Ort-Bedarfsanalyse",
                  value: "Kostenlos"
                },
                {
                  label: "Geräte-Installation & Einweisung",
                  value: "Inklusive"
                },
                {
                  label: "Automatische Toner-Bestellung",
                  value: "Aktiviert"
                }
              ]
            },
            {
              title: "Lieferung & Fachmontage",
              description: "Geschulte BZG Techniker liefern und konfigurieren Ihr Brother Multifunktionsgerät.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-couple-home-sharing-tender-moments_23-2149105966.jpg",
              imageAlt: "Close up on couple at home sharing tender moments"
            },
            {
              title: "Top Kundenzufriedenheit",
              description: "Hervorragende Bewertungen von Geschäftskunden in Gera.",
              value: "4.8",
              valueLabel: "Google Bewertung"
            }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Kundenstimmen in Gera"
          title="Erfahrungen mit Brother & BZG Service"
          items={[
            {
              company: "Kanzlei Dr. Weber & Partner, Gera",
              quote: "Der Brother MFC-L8730CDW läuft in unserer Kanzlei absolut reibungslos. BZG hat das Gerät innerhalb eines Tages installiert und das Netzwerk perfekt konfiguriert. Hervorragender regionaler Service!",
              name: "Dr. Michael Weber",
              role: "Senior Partner",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-architecture-office-business-building-with-glass-window-shape_74190-6435.jpg",
              imageAlt: "Beautiful architecture office business building with glass window shape",
              stats: [
                {
                  label: "Modell",
                  value: "Brother MFC-L8730CDW"
                },
                {
                  label: "Service",
                  value: "Vor-Ort in Gera"
                }
              ]
            },
            {
              company: "Geraer Bauplanung GmbH",
              quote: "Dank der schnellen Druck- und Duplexgeschwindigkeit des Brother MFC-L8730CDW sparen wir täglich wertvolle Zeit. BZG beliefert uns zudem automatisch mit Original-Toner.",
              name: "Katrin Meyer",
              role: "Geschäftsführung",
              imageSrc: "https://img.b2bpic.net/free-photo/detail-shot-patterned-wall_1359-1060.jpg",
              imageAlt: "Detail shot of patterned wall",
              stats: [
                {
                  label: "Drucktempo",
                  value: "31 Seiten/Min."
                },
                {
                  label: "Zufriedenheit",
                  value: "100%"
                }
              ]
            },
            {
              company: "Steuerbüro Neumann & Thoss",
              quote: "Wir schätzen die persönliche Betreuung durch Büro Zentrum Gera. Bei Fragen oder Tonerbedarf ist das Team sofort erreichbar. Die Brother Systeme sind extrem zuverlässig.",
              name: "Thomas Thoss",
              role: "Inhaber",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-exterior-building-architecture-with-window-pattern_74190-7339.jpg",
              imageAlt: "Beautiful exterior building and architecture with window pattern",
              stats: [
                {
                  label: "Reaktionszeit",
                  value: "Unter 2 Stunden"
                },
                {
                  label: "Partnerschaft",
                  value: "Langjährig"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Häufige Fragen"
          title="Fragen zu Brother Geräten &"
          highlight="Service in Gera"
          items={[
            {
              title: "Warum sollte ich den Brother MFC-L8730CDW beim Büro Zentrum Gera kaufen?",
              description: "Als autorisierter Brother Fachhandelspartner in Gera bieten wir Ihnen nicht nur faire Preise, sondern auch persönliche Beratung vor Ort, professionelle Netzwerk-Installation und zuverlässigen Garantieservice durch eigene geschulte Techniker."
            },
            {
              title: "Welche Hauptfunktionen bietet der Brother MFC-L8730CDW?",
              description: "Der MFC-L8730CDW ist ein 4-in-1 Farblaser-Multifunktionsgerät (Drucken, Scannen, Kopieren, Faxen) mit bis zu 31 Seiten/Min. Druckgeschwindigkeit, Duplex-Druck (bis 20 S./Min.), automatischem Vorlageneinzug (ADF), 512 MB Speicher, 1.200 MHz Prozessor, WLAN, Gigabit-Ethernet und NFC."
            },
            {
              title: "Bietet BZG auch Leasing- und Mietmodelle für Brother Kopierer an?",
              description: "Ja, wir bieten maßgeschneiderte Leasing- und Mietverträge inklusive Wartung und Seitenpreisabrechnung für Unternehmen in Gera und Ostthüringen an."
            },
            {
              title: "Wie schnell liefert BZG Original Brother Toner nach?",
              description: "Dank unseres regionalen Lagers in Gera (Altenburger Str. 90) liefern wir Verbrauchsmaterialien und Toner in der Regel am selben oder nächsten Werktag."
            }
          ]}
          help={{
            label: "Persönlicher Kontakt",
            title: "Fragen zum Brother MFC-L8730CDW?",
            description: "Unser Fachberater im Büro Zentrum Gera unterstützt Sie gerne telefonisch oder direkt bei Ihnen vor Ort.",
            cta: {
              text: "Jetzt Kontakt aufnehmen",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/side-view-printer-desk-office_23-2149628827.jpg",
            imageAlt: "Side view printer on desk at office"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Angebot für Brother MFC-L8730CDW in Gera anfordern"
          formTitle="Beratung & Angebot anfragen"
          fields={{
            name: "Vollständiger Name",
            email: "E-Mail-Adresse",
            company: "Firma / Organisation",
            message: "Ihre Anfrage (z. B. Kauf, Leasing, Teststellung des Brother MFC-L8730CDW)"
          }}
          placeholders={{
            name: "z. B. Michael Weber",
            email: "info@buerozentrum-gera.de",
            company: "Ihre Firma in Gera",
            message: "Ich interessiere mich für das Brother MFC-L8730CDW Kopiergerät und wünsche ein unverbindliches Angebot..."
          }}
          submitText="Angebot jetzt anfordern"
          sendingText="Wird gesendet..."
          successText="Vielen Dank! Das BZG Team meldet sich umgehend mit Ihrem individuellen Angebot."
          errorText="Fehler beim Senden. Bitte versuchen Sie es erneut oder rufen Sie uns an unter 0365 28700."
          imageSrc="https://img.b2bpic.net/free-photo/isolated-laser-printer-technology-concept_1194-638654.jpg"
          imageAlt="isolated laser printer technology concept"
          ariaLabel="Kontaktformular für Brother Produkte im Büro Zentrum Gera"
        />
      </div>
    </>
  );
}
