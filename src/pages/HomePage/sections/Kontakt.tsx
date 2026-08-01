// Created by add_section_from_catalog (ContactSplitForm).

import React from 'react';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';

export default function KontaktSection(): React.JSX.Element {
  return (
    <div data-webild-section="kontakt" data-section="kontakt" id="kontakt">
      <ContactSplitForm
        imageSrc="https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785615156363-0of1pg65.jpg"
        textAnimation="slide-up"
        buttonText="Nachricht senden"
        tag="Kontakt"
        title="Kontaktieren Sie uns"
        inputs={[{"name":"name","type":"text","required":true,"placeholder":"Ihr Name"},{"required":true,"type":"email","name":"email","placeholder":"Ihre E-Mail-Adresse"},{"placeholder":"Ihre Telefonnummer","type":"tel","name":"phone"}]}
        description="Ottenbacherstrasse 25, 8912 Obfelden. Kontaktieren Sie uns gerne für einen Termin."
        textarea={{"placeholder":"Ihre Nachricht","name":"message","rows":4,"required":true}}
      />
    </div>
  );
}
