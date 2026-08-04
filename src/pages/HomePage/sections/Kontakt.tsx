// Created by add_section_from_catalog (ContactCta).

import React from 'react';
import ContactCta from '@/components/sections/contact/ContactCta';

export default function KontaktSection(): React.JSX.Element {
  return (
    <div data-webild-section="kontakt" data-section="kontakt" id="kontakt">
      <ContactCta
        textAnimation="slide-up"
        text="Kontaktieren Sie uns gerne für einen Termin."
        tag="Kontakt"
        primaryButton={{"href":"#","text":"Termin anfragen"}}
        secondaryButton={{"text":"Jetzt anrufen","href":"tel:+41447600405"}}
      />
    </div>
  );
}
