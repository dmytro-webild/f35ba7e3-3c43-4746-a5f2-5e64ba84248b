import React from 'react';
import TextAnimation from '@/components/ui/TextAnimation';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function OeffnungszeitenSection() {
  return (
    <section id="oeffnungszeiten" data-webild-section="oeffnungszeiten" className="relative w-full py-20 md:py-28 bg-background">
  <div className="w-content-width mx-auto">
    <div className="text-center max-w-2xl mx-auto mb-16">
      <span className="text-xs uppercase tracking-widest text-accent bg-foreground/5 px-3 py-1 rounded-full border border-foreground/10 inline-block mb-3">
        Öffnungszeiten
      </span>
      <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
        Unsere Öffnungszeiten
      </h2>
      <p className="text-accent text-base md:text-lg mt-4">
        Wir sind zu folgenden Zeiten gerne für Sie da und freuen uns auf Ihren Besuch.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
      {/* Empfang Card */}
      <div className="card p-6 md:p-8 rounded-2xl h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-foreground/10">
            <div className="p-2.5 rounded-xl bg-primary-cta/10 text-primary-cta">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="2" />
                <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Empfang</h3>
              <p className="text-xs text-accent">Telefon &amp; Anmeldung</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { day: 'Montag', morning: '07:30 – 12:00', afternoon: '13:00 – 16:00' },
              { day: 'Dienstag', morning: '07:30 – 12:00', afternoon: '13:00 – 17:00' },
              { day: 'Mittwoch', morning: '07:30 – 12:00', afternoon: '13:00 – 17:00' },
              { day: 'Donnerstag', morning: 'geschlossen', afternoon: '13:00 – 19:00' },
              { day: 'Freitag', morning: '07:30 – 12:00', afternoon: '13:00 – 17:00' },
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 px-3 rounded-lg hover:bg-foreground/5 transition-colors text-sm"
              >
                <span className="font-semibold text-foreground w-28">{item.day}</span>
                <div className="flex gap-4 text-accent text-xs sm:text-sm mt-1 sm:mt-0">
                  <span className="w-28">Vormittag: <strong className="text-foreground font-medium">{item.morning}</strong></span>
                  <span>Nachmittag: <strong className="text-foreground font-medium">{item.afternoon}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Behandlungen Card */}
      <div className="card p-6 md:p-8 rounded-2xl h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-foreground/10">
            <div className="p-2.5 rounded-xl bg-primary-cta/10 text-primary-cta">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="2" />
                <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Behandlungen</h3>
              <p className="text-xs text-accent">Sprechstunden &amp; Termine</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { day: 'Montag', morning: '07:30 – 12:00', afternoon: '13:00 – 17:00' },
              { day: 'Dienstag', morning: '07:30 – 12:00', afternoon: '13:00 – 17:00' },
              { day: 'Mittwoch', morning: '07:30 – 12:00', afternoon: '13:00 – 17:00' },
              { day: 'Donnerstag', morning: '07:30 – 12:00', afternoon: '13:00 – 19:00' },
              { day: 'Freitag', morning: '07:30 – 12:00', afternoon: '13:00 – 17:00' },
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 px-3 rounded-lg hover:bg-foreground/5 transition-colors text-sm"
              >
                <span className="font-semibold text-foreground w-28">{item.day}</span>
                <div className="flex gap-4 text-accent text-xs sm:text-sm mt-1 sm:mt-0">
                  <span className="w-28">Vormittag: <strong className="text-foreground font-medium">{item.morning}</strong></span>
                  <span>Nachmittag: <strong className="text-foreground font-medium">{item.afternoon}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Hinweis Banner */}
    <div className="p-5 md:p-6 rounded-2xl bg-primary-cta/10 border border-primary-cta/20 flex items-start gap-4">
      <div className="p-2 rounded-lg bg-primary-cta/20 text-primary-cta shrink-0 mt-0.5">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2" strokeLinecap="round" />
          <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="text-sm md:text-base text-foreground leading-relaxed">
        <span className="font-bold text-primary-cta mr-1">Wichtiger Hinweis:</span>
        Abmeldungen per E-Mail werden nicht akzeptiert. Termine, welche nicht eingehalten werden können, müssen mindestens 48 Stunden vorher telefonisch abgesagt werden.
      </div>
    </div>
  </div>
</section>
  );
}
