import FooterBasic from '@/components/sections/footer/FooterBasic';
import NavbarCentered from '@/components/ui/NavbarCentered';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Praxis",
    "href": "#about"
  },
  {
    "name": "Team",
    "href": "#team"
  },
  {
    "name": "Patienten",
    "href": "#testimonial"
  },
  {
    "name": "Kontakt",
    "href": "#kontakt"
  }
];

  return (
    <StyleProvider buttonVariant="bubble" siteBackground="floatingGradient" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarCentered
      logo="Zahnarztpraxis Obfelden"
      logoImageSrc="https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785616524172-bjx3j6mt.png"
      ctaButton={{
        text: "Termin anfragen",
        href: "#kontakt",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterBasic
      columns={[
        {
          title: "Zahnarztpraxis Obfelden",
          items: [
            {
              label: "Ottenbacherstrasse 25",
              href: "#",
            },
            {
              label: "8912 Obfelden",
              href: "#",
            },
            {
              label: "+41 44 760 04 05",
              href: "tel:+41447600405",
            },
            {
              label: "praxis@zahnarztpraxis-obfelden.ch",
              href: "mailto:praxis@zahnarztpraxis-obfelden.ch",
            },
          ],
        },
        {
          title: "Telefon",
          items: [
            {
              label: "+41 44 760 04 05",
              href: "tel:+41447600405",
            },
            {
              label: "Montag",
              href: "#",
            },
            {
              label: "07:30 – 12:00 und 13:00 – 16:00",
              href: "#",
            },
            {
              label: "Dienstag bis Freitag",
              href: "#",
            },
            {
              label: "07:30 – 12:00 und 13:00 – 17:00",
              href: "#",
            },
            {
              label: "Donnerstag Morgen geschlossen",
              href: "#",
            },
            {
              label: "Notfälle",
              href: "#",
            },
            {
              label: "+41 44 760 04 05",
              href: "tel:+41447600405",
            },
            {
              label: "Sie werden automatisch mit dem zuständigen Notfall-Zahnarzt aus der Region verbunden.",
              href: "#",
            },
          ],
        },
        {
          title: "Behandlungszeiten",
          items: [
            {
              label: "Montag 07:30 – 12:00 13:00 – 17:00",
              href: "#",
            },
            {
              label: "Dienstag 07:30 – 12:00 13:00 – 19:00",
              href: "#",
            },
            {
              label: "Mittwoch 07:30 – 12:00 13:00 – 17:00",
              href: "#",
            },
            {
              label: "Donnerstag geschlossen 13:00 – 19:00",
              href: "#",
            },
            {
              label: "Freitag 07:30 – 12:00 13:00 – 17:00",
              href: "#",
            },
          ],
        },
      ]}
      leftText="© 2026 Zahnarztpraxis Obfelden."
      rightText="Design & Umsetzung durch Webgrowth.ch"
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
