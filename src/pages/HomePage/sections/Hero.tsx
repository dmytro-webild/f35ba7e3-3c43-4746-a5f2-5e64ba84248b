// Created by add_section_from_catalog (HeroBillboard).

import React from 'react';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';

export default function HeroSection(): React.JSX.Element {
  return (
    <div data-webild-section="hero" data-section="hero" id="hero">
      <HeroBillboard
        tag="Familienpraxis im Säuliamt"
        description="Willkommen in der Zahnarztpraxis Obfelden. 
Dr. med. dent. Dr. Boris Dobler und sein Team bieten Ihnen eine moderne, prophylaxeorientierte Betreuung in entspannter Atmosphäre."
        secondaryButton={{"text":"Jetzt anrufen","href":"tel:+41447600405"}}
        imageSrc="https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785614116746-lk0uxscs.jpg"
        title="Zahnmedizin, die sich Zeit nimmt."
        textAnimation="fade-blur"
        primaryButton={{"href":"#kontakt","text":"E-Mail anfragen"}}
      />
    </div>
  );
}
