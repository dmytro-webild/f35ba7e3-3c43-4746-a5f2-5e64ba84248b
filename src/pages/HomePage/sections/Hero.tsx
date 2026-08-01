// Created by add_section_from_catalog (HeroOverlay).

import React from 'react';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';

export default function HeroSection(): React.JSX.Element {
  return (
    <div data-webild-section="hero" data-section="hero" id="hero">
      <HeroOverlay
        tag="Familienpraxis im Säuliamt"
        imageSrc="http://img.b2bpic.net/free-photo/nobody-empty-waiting-room-lobby-with-desktop-reception-helping-patients-with-medical-insurance-attend-checkup-visit-appointment-waiting-area-with-counter-hospital_482257-47691.jpg"
        textAnimation="fade-blur"
        description="Willkommen in der Zahnarztpraxis Obfelden. Dr. med. dent. Boris Dobler und sein Team bieten Ihnen eine moderne, prophylaxeorientierte Betreuung in entspannter Atmosphäre."
        title="Zahnmedizin, die sich Zeit nimmt."
        primaryButton={{"href":"#kontakt","text":"Termin anfragen"}}
        secondaryButton={{"href":"tel:+41447600405","text":"Jetzt anrufen"}}
      />
    </div>
  );
}
