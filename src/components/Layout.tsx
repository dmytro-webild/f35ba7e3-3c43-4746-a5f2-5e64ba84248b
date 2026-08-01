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
    "href": "#praxis"
  },
  {
    "name": "Behandlungen",
    "href": "#behandlungen"
  },
  {
    "name": "Team",
    "href": "#team"
  },
  {
    "name": "Notfall",
    "href": "#notfall"
  },
  {
    "name": "Kontakt",
    "href": "#kontakt"
  },
  {
    "name": "Hero",
    "href": "#hero"
  },
  {
    "name": "Vorteile",
    "href": "#vorteile"
  },
  { name: "About", href: "#about" },
  { name: "Testimonial", href: "#testimonial" },


];

  return (
    <StyleProvider buttonVariant="bubble" siteBackground="floatingGradient" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarCentered
      logo="Zahnarztpraxis Obfelden"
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
          title: "Kontakt",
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
          ],
        },
        {
          title: "Öffnungszeiten",
          items: [
            {
              label: "Mo: 07:30–16:00",
              href: "#",
            },
            {
              label: "Di-Fr: 07:30–17:00",
              href: "#",
            },
            {
              label: "Sa: Auf Anfrage",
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
