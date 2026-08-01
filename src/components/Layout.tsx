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
        <footer className="w-full bg-[#6D7A8C] text-white pt-24 pb-48 font-sans text-left">
          <div className="w-content-width mx-auto pl-8 md:pl-12 pr-4 md:pr-0">
            <div className="flex flex-col md:flex-row gap-12 md:gap-0">
              {/* Column 1 */}
              <div className="w-full md:w-[30%] flex flex-col gap-12">
                <div className="flex flex-col gap-2 leading-relaxed">
                  <p className="font-bold text-xl">Zahnarztpraxis Obfelden</p>
                  <p>Ottenbacherstrasse 25</p>
                  <p>8912 Obfelden</p>
                </div>
                <div className="flex flex-col gap-2 leading-relaxed">
                  <p>+41 44 760 04 05</p>
                  <a href="mailto:praxis@zahnarztpraxis-obfelden.ch" className="underline text-[#E0F0FF] hover:text-white transition-colors">
                    praxis@zahnarztpraxis-obfelden.ch
                  </a>
                </div>
              </div>

              {/* Separator 1 */}
              <div className="hidden md:block w-[1px] bg-white/50 mx-8"></div>
              <div className="md:hidden h-[1px] w-full bg-white/50 my-4"></div>

              {/* Column 2 */}
              <div className="w-full md:w-[35%] flex flex-col gap-12">
                <div className="flex flex-col gap-2 leading-relaxed">
                  <p className="text-xl">Telefon</p>
                  <p>+41 44 760 04 05</p>
                  <div className="flex flex-col mt-4">
                    <p>Montag</p>
                    <p>07:30 – 12:00 und 13:00 – 16:00</p>
                  </div>
                  <div className="flex flex-col mt-4">
                    <p>Dienstag bis Freitag</p>
                    <p>07:30 – 12:00 und 13:00 – 17:00</p>
                  </div>
                  <p className="mt-4">Donnerstag Morgen geschlossen</p>
                </div>
                <div className="flex flex-col gap-2 leading-relaxed mt-8">
                  <p className="text-xl">Notfälle</p>
                  <p>+41 44 760 04 05</p>
                  <p>Sie werden automatisch mit dem zuständigen Notfall-Zahnarzt aus der Region verbunden.</p>
                </div>
              </div>

              {/* Separator 2 */}
              <div className="hidden md:block w-[1px] bg-white/50 mx-8"></div>
              <div className="md:hidden h-[1px] w-full bg-white/50 my-4"></div>

              {/* Column 3 */}
              <div className="w-full md:w-[35%] flex flex-col gap-6 leading-relaxed">
                <p className="text-xl">Behandlungszeiten</p>
                <div className="grid grid-cols-[auto_1fr_1fr] gap-x-6 gap-y-2">
                  <div>Montag</div>
                  <div>07:30 – 12:00</div>
                  <div>13:00 – 17:00</div>

                  <div>Dienstag</div>
                  <div>07:30 – 12:00</div>
                  <div>13:00 – 19:00</div>

                  <div>Mittwoch</div>
                  <div>07:30 – 12:00</div>
                  <div>13:00 – 17:00</div>

                  <div>Donnerstag</div>
                  <div>geschlossen</div>
                  <div>13:00 – 19:00</div>

                  <div>Freitag</div>
                  <div>07:30 – 12:00</div>
                  <div>13:00 – 17:00</div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
