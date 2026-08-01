import AboutText from '@/components/sections/about/AboutText';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesBentoGrid from '@/components/sections/features/FeaturesBentoGrid';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricsIconCards from '@/components/sections/metrics/MetricsIconCards';
import TeamOverlayCards from '@/components/sections/team/TeamOverlayCards';
import { Calendar, CheckCircle, Phone } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroOverlay
      tag="Familienpraxis im Säuliamt"
      title="Zahnmedizin, die sich Zeit nimmt."
      description="Willkommen in der Zahnarztpraxis Obfelden. Dr. med. dent. Boris Dobler und sein Team bieten Ihnen eine moderne, prophylaxeorientierte Betreuung in entspannter Atmosphäre."
      primaryButton={{
        text: "Termin anfragen",
        href: "#kontakt",
      }}
      secondaryButton={{
        text: "Jetzt anrufen",
        href: "tel:+41447600405",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/nobody-empty-waiting-room-lobby-with-desktop-reception-helping-patients-with-medical-insurance-attend-checkup-visit-appointment-waiting-area-with-counter-hospital_482257-47691.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="notfall" data-section="notfall">
    <SectionErrorBoundary name="notfall">
          <AboutText
      title="Notfall? Wir helfen Ihnen jederzeit."
      primaryButton={{
        text: "Jetzt anrufen: +41 44 760 04 05",
        href: "tel:+41447600405",
      }}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="vorteile" data-section="vorteile">
    <SectionErrorBoundary name="vorteile">
          <FeaturesBentoGrid
      tag="Ihre Vorteile bei uns"
      title="Warum wir die richtige Wahl sind."
      description="Wir setzen auf eine persönliche, ruhige und transparente Behandlung."
      features={[
        {
          title: "Ausreichend Zeit",
          description: "Keine Hektik, wir nehmen uns Zeit für Ihre Fragen.",
          imageSrc: "http://img.b2bpic.net/free-photo/medication-time-with-clipboard_23-2148550938.jpg",
        },
        {
          title: "Transparenz",
          description: "Klare, verbindliche Kostenvoranschläge ohne Überraschungen.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-veterinarian-writing-notes-yellow-wall_179666-12522.jpg",
        },
        {
          title: "Prophylaxe",
          description: "Unser Fokus liegt auf dem Erhalt Ihrer natürlichen Zähne.",
          imageSrc: "http://img.b2bpic.net/free-photo/dental-hygiene-concept-with-tooth_23-2150273617.jpg",
        },
        {
          title: "Familienfreundlich",
          description: "Für Gross und Klein, mit viel Empathie.",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-kid-sitting-chair-dentist-office-visit-bad-tooth-treatment-parent-disscusing-with-doctor-child-with-her-mother-teeth-check-up-with-stomatolog-sitting-chair_482257-12025.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="behandlungen" data-section="behandlungen">
    <SectionErrorBoundary name="behandlungen">
          <FeaturesImageBento
      tag="Unsere Leistungen"
      title="Umfassende Zahnmedizin."
      description="Von der Vorsorge bis zur Ästhetik in erfahrenen Händen."
      items={[
        {
          title: "Dentalhygiene",
          description: "Gründliche Reinigung für ein gesundes Lächeln.",
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-cleaning-child-s-teeth_23-2149195891.jpg",
        },
        {
          title: "Zahnerhaltung",
          description: "Langlebige Lösungen durch moderne Füllungstechnik.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-childs-mouth-dental-treatment-dentistry-dental-treatment_169016-67414.jpg",
        },
        {
          title: "Kronen & Brücken",
          description: "Vollkeramik für natürliche Ästhetik.",
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-examining-female-patient-with-teeth-shades_107420-74153.jpg",
        },
        {
          title: "Implantate",
          description: "Fester Zahnersatz für Lebensqualität.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-female-scientist-holding-lab-object_23-2148492044.jpg",
        },
        {
          title: "Wurzelbehandlung",
          description: "Präzision zum Erhalt Ihres Zahnes.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-dentist-holding-medical-equipment_23-2148396214.jpg",
        },
        {
          title: "Zahnfleisch",
          description: "Parodontologie für gesundes Fundament.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-patient-having-procedure-done-dentist_23-2148985831.jpg",
        },
        {
          title: "Kinderzahnmedizin",
          description: "Spielerisch und behutsam für die Jüngsten.",
          imageSrc: "http://img.b2bpic.net/free-photo/kids-playing-around-calm-cosy-spaces_23-2149622611.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="team" data-section="team">
    <SectionErrorBoundary name="team">
          <TeamOverlayCards
      tag="Unser Team"
      title="Wir freuen uns auf Sie."
      description="Erfahrene Hände und ein offenes Ohr für Ihre Anliegen."
      members={[
        {
          name: "Dr. Boris Dobler",
          role: "Zahnarzt",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-doctor-medical-shirt-virus-health-covid-color-nurse-hospital_179666-24252.jpg",
        },
        {
          name: "Name Assistenz",
          role: "Dentalhygiene",
          imageSrc: "http://img.b2bpic.net/free-photo/female-doctor-blue-uniform-smiling-while-posing-camera_176474-19626.jpg",
        },
        {
          name: "Name Empfang",
          role: "Praxisadministration",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-patient-consulting-dentist-dental-clinic_23-2147879162.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="ablauf" data-section="ablauf">
    <SectionErrorBoundary name="ablauf">
          <MetricsIconCards
      tag="Der erste Schritt"
      title="Ihr Besuch bei uns in drei Schritten."
      description="Einfach, transparent und schmerzfrei."
      metrics={[
        {
          icon: Phone,
          title: "Kontaktieren",
          value: "01",
        },
        {
          icon: Calendar,
          title: "Beratungsgespräch",
          value: "02",
        },
        {
          icon: CheckCircle,
          title: "Behandlungsplan",
          value: "03",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="Häufige Fragen"
      title="Alles auf einen Blick."
      description="Antworten auf Ihre Anliegen rund um Ihre Zahngesundheit."
      items={[
        {
          question: "Haben Sie neue Patienten willkommen?",
          answer: "Ja, wir freuen uns jederzeit über neue Patienten aus dem Säuliamt.",
        },
        {
          question: "Wie ist das mit der Angst?",
          answer: "Wir nehmen uns Zeit und gehen Schritt für Schritt mit Ihnen vor.",
        },
        {
          question: "Wie hoch sind die Kosten?",
          answer: "Wir klären Sie vorgängig umfassend über die Kosten auf.",
        },
        {
          question: "Bieten Sie Notfalltermine an?",
          answer: "Ja, telefonisch jederzeit über unsere Praxisnummer erreichbar.",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="kontakt" data-section="kontakt">
    <SectionErrorBoundary name="kontakt">
          <ContactCta
      tag="Kontakt"
      text="Ottenbacherstrasse 25, 8912 Obfelden. Kontaktieren Sie uns gerne für einen Termin."
      primaryButton={{
        text: "Jetzt anrufen",
        href: "tel:+41447600405",
      }}
      secondaryButton={{
        text: "Terminanfrage senden",
        href: "mailto:praxis@zahnarztpraxis-obfelden.ch",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
