import Brother3DHero from "@/components/sections/hero/Brother3DHero";
import BrotherSpecShowcase from "@/components/sections/features/BrotherSpecShowcase";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderChipFill label="BZG – Ihr Brother Fachpartner in Gera" />

      {/* Central 3D Showcase Hero */}
      <div id="home" data-webild-section="Brother3DHero" data-webild-section-id="Brother3DHero-1" data-section="home">
        <Brother3DHero
          tag="Zertifizierter Brother Fachhandelspartner in Gera"
          title="Brother Multifunktionsgeräte – Ihr Fachhandelspartner in Gera"
          description="Das Büro Zentrum Gera (BZG) ist Ihr kompetenter Fachpartner vor Ort. Im Fokus: z.B. Das beliebte 4-in-1 Farblaser-Multifunktionsgerät Brother MFC-L8730CDW mit 31 S./Min. Tempo & persönlichem Vor-Ort-Service."
          primaryButton={{
            text: "Angebot in Gera anfragen",
            href: "#contact-dark-form-card"
          }}
          secondaryButton={{
            text: "Telefonische Beratung: 0365 28700",
            href: "tel:036528700"
          }}
          printerImageSrc="https://storage.googleapis.com/webild/users/user_3N6ityH59tAiQdBbk7VS5AfVFb0/uploaded-1797104140498-y1i48x5a.png"
        />
      </div>

      {/* Central Technical Specs Showcase */}
      <div id="brother-mfc" data-webild-section="BrotherSpecShowcase" data-webild-section-id="BrotherSpecShowcase-1" data-section="brother-mfc">
        <BrotherSpecShowcase
          tag="Technische Highlight-Spezifikation"
          title="Brother MFC-L8730CDW im Detail"
          subtitle="Maximale Effizienz, hervorragende Druckqualität und niedrige Betriebskosten für Unternehmen in Gera."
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

      {/* FAQ Section */}
      <div id="faq" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq">
        <FaqTrayAccordion
          tag="Häufige Fragen"
          title="Fragen zu Brother Geräten &"
          highlight="Service in Gera"
          items={[
            {
              title: "Warum sollte ich den Brother MFC-L8730CDW beim Büro Zentrum Gera kaufen?",
              description: "Als autorisierter Brother Fachhandelspartner in Gera bieten wir Ihnen seit über 36 Jahren nicht nur faire Preise, sondern auch persönliche Beratung vor Ort, professionelle Netzwerk-Installation und zuverlässigen Garantieservice durch eigene geschulte Techniker."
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
            }
          }}
        />
      </div>

      {/* Direct Inquiry Form */}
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
          ariaLabel="Kontaktformular für Brother Produkte im Büro Zentrum Gera"
        />
      </div>
    </>
  );
}
