// Created by add_section_from_catalog (AboutFeaturesSplit).

import React from 'react';
import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';

export default function AboutSection(): React.JSX.Element {
  return (
    <div data-webild-section="about" data-section="about" id="about">
      <AboutFeaturesSplit
        title="Ihre Zahngesundheit im Mittelpunkt"
        imageSrc="http://img.b2bpic.net/free-photo/dentist-examining-female-patient-with-teeth-shades_107420-74153.jpg?_wi=1"
        textAnimation="slide-up"
        tag="Über uns"
        description="Wir bieten Ihnen eine umfassende zahnmedizinische Betreuung in einer entspannten Atmosphäre."
        items={[{"icon":"Stethoscope","description":"Modernste Ausstattung für präzise Diagnosen und schonende Behandlungen.","title":"Moderne Technik"},{"icon":"Heart","description":"Wir nehmen uns Zeit für eine ausführliche Beratung und individuelle Behandlungspläne.","title":"Persönliche Betreuung"},{"icon":"Award","description":"Unser Team bildet sich kontinuierlich weiter, um Ihnen die beste Behandlung zu bieten.","title":"Höchste Qualität"}]}
      />
    </div>
  );
}
