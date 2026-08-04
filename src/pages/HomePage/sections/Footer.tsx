// Created by add_section_from_catalog (FooterBasic).

import React from 'react';
import FooterBasic from '@/components/sections/footer/FooterBasic';

export default function FooterSection(): React.JSX.Element {
  return (
    <div data-webild-section="footer" data-section="footer" id="footer">
      <FooterBasic
        columns={[{"items":[{"href":"#about","label":"Praxis"},{"href":"#team","label":"Team"},{"href":"#testimonial","label":"Patienten"},{"href":"#kontakt","label":"Kontakt"}],"title":"Navigation"},{"title":"Zahnarztpraxis Obfelden","items":[{"label":"Ottenbacherstrasse 25"},{"label":"8912 Obfelden"},{"label":"+41 44 760 04 05"},{"href":"mailto:praxis@zahnarztpraxis-obfelden.ch","label":"praxis@zahnarztpraxis-obfelden.ch"}]},{"items":[{"label":"Montag: 07:30 – 12:00 und 13:00 – 16:00"},{"label":"Dienstag bis Freitag: 07:30 – 12:00 und 13:00 – 17:00"},{"label":"Donnerstag Morgen geschlossen"}],"title":"Öffnungszeiten"},{"items":[{"label":"+41 44 760 04 05"},{"label":"Sie werden automatisch mit dem zuständigen Notfall-Zahnarzt aus der Region verbunden."}],"title":"Notfälle"}]}
        leftText="© 2024 Zahnarztpraxis Obfelden"
        rightText="Alle Rechte vorbehalten"
      />
    </div>
  );
}
