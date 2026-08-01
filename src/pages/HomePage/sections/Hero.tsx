// Created by add_section_from_catalog (HeroOverlay).

import React from 'react';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';

export default function HeroSection(): React.JSX.Element {
  return (
    <div data-webild-section="hero" data-section="hero" id="hero">
      <HeroOverlay
        tag="Familienpraxis im Säuliamt"
        imageSrc="https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785614116746-lk0uxscs.jpg"
        textAnimation="fade-blur"
        description="Willkommen in der Inhaberpraxis Obfelden. Dr. med. dent. Dr. Boris Dobler und sein Team bieten Ihnen eine moderne, prophylaxeorientierte Betreuung in entspannter Atmosphäre."
        title="Zahnmedizin, die sich Zeit nimmt."
        primaryButton={{"href":"#kontakt","text":"Termin anfragen"}}
        secondaryButton={{"href":"tel:+41447600405","text":"Jetzt anrufen"}}
      />
    </div>
  );
}
