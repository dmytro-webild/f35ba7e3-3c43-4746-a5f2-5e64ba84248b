import React from 'react';
import TextAnimation from '@/components/ui/TextAnimation';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function OeffnungszeitenSection() {
  return (
    <section id="oeffnungszeiten" data-webild-section="oeffnungszeiten" className="relative w-full py-24 bg-background">
      <div className="w-content-width mx-auto">
        <div className="card p-8 md:p-12 lg:p-16 rounded-3xl">
          <TextAnimation 
            text="Unsere Öffnungszeiten" 
            variant="slide-up" 
            tag="h2" 
            className="text-4xl md:text-5xl font-bold text-primary-cta mb-12" 
            gradientText={false} 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-12">
            {/* Empfang */}
            <ScrollReveal variant="slide-up">
              <h3 className="text-2xl font-medium text-foreground mb-6">Empfang</h3>
              <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-accent text-sm uppercase tracking-wider border-b border-foreground/10">
                      <th className="py-3 font-medium">Tag</th>
                      <th className="py-3 font-medium">Vormittag</th>
                      <th className="py-3 font-medium">Nachmittag</th>
                    </tr>
                  </thead>
                  <tbody className="text-foreground">
                    <tr className="bg-foreground/5">
                      <td className="py-3 px-2">Montag</td>
                      <td className="py-3 px-2">07:30 – 12:00</td>
                      <td className="py-3 px-2">13:00 – 16:00</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2">Dienstag</td>
                      <td className="py-3 px-2">07:30 – 12:00</td>
                      <td className="py-3 px-2">13:00 – 17:00</td>
                    </tr>
                    <tr className="bg-foreground/5">
                      <td className="py-3 px-2">Mittwoch</td>
                      <td className="py-3 px-2">07:30 – 12:00</td>
                      <td className="py-3 px-2">13:00 – 17:00</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2">Donnerstag</td>
                      <td className="py-3 px-2">geschlossen</td>
                      <td className="py-3 px-2">13:00 – 19:00</td>
                    </tr>
                    <tr className="bg-foreground/5">
                      <td className="py-3 px-2">Freitag</td>
                      <td className="py-3 px-2">07:30 – 12:00</td>
                      <td className="py-3 px-2">13:00 – 17:00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-8 text-accent">
                <p className="mb-4">Sie erreichen uns während unserer Öffnungszeiten unter folgender Telefonnummer oder E-Mail-Adresse:</p>
                <p className="text-foreground">T +41 44 760 04 05</p>
                <p><a href="mailto:praxis@zahnarztpraxis-obfelden.ch" className="text-foreground underline hover:text-primary-cta transition-colors">praxis@zahnarztpraxis-obfelden.ch</a></p>
              </div>
            </ScrollReveal>

            {/* Behandlungen */}
            <ScrollReveal variant="slide-up" delay={0.1}>
              <h3 className="text-2xl font-medium text-foreground mb-6">Behandlungen</h3>
              <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-accent text-sm uppercase tracking-wider border-b border-foreground/10">
                      <th className="py-3 font-medium">Tag</th>
                      <th className="py-3 font-medium">Vormittag</th>
                      <th className="py-3 font-medium">Nachmittag</th>
                    </tr>
                  </thead>
                  <tbody className="text-foreground">
                    <tr className="bg-foreground/5">
                      <td className="py-3 px-2">Montag</td>
                      <td className="py-3 px-2">07:30 – 12:00</td>
                      <td className="py-3 px-2">13:00 – 17:00</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2">Dienstag</td>
                      <td className="py-3 px-2">07:30 – 12:00</td>
                      <td className="py-3 px-2">13:00 – 19:00</td>
                    </tr>
                    <tr className="bg-foreground/5">
                      <td className="py-3 px-2">Mittwoch</td>
                      <td className="py-3 px-2">07:30 – 12:00</td>
                      <td className="py-3 px-2">13:00 – 17:00</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2">Donnerstag</td>
                      <td className="py-3 px-2">geschlossen</td>
                      <td className="py-3 px-2">13:00 – 19:00</td>
                    </tr>
                    <tr className="bg-foreground/5">
                      <td className="py-3 px-2">Freitag</td>
                      <td className="py-3 px-2">07:30 – 12:00</td>
                      <td className="py-3 px-2">13:00 – 17:00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-8 text-accent">
                <p>Samstags behandeln wir auf Anfrage.</p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="slide-up" delay={0.2}>
            <div className="pt-12 border-t border-foreground/10">
              <h3 className="text-2xl font-medium text-foreground mb-4">Notfälle</h3>
              <p className="text-accent mb-6 max-w-3xl">
                Wir sind stets verfügbar für Notfälle. Ausserhalb unserer Öffnungszeiten übernimmt eine andere Zahnarztpraxis den Notfalldienst. Sie werden unter unserer Praxisnummer direkt weitergeleitet.
              </p>
              <p className="text-foreground font-medium">T +41 44 760 04 05</p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
