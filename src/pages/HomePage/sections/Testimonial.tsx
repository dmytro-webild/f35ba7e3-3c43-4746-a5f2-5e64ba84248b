// Created by add_section_from_catalog (TestimonialMarqueeCards).

import React from 'react';
import TestimonialMarqueeCards from '@/components/sections/testimonial/TestimonialMarqueeCards';

export default function TestimonialSection(): React.JSX.Element {
  return (
    <div data-webild-section="testimonial" data-section="testimonial" id="testimonial">
      <TestimonialMarqueeCards
        tag="Patientenstimmen"
        description="Erfahrungen aus unserer Praxis in Obfelden."
        testimonials={[{"quote":"Sehr freundliches Team und kompetente Beratung. Ich fühle mich hier bestens aufgehoben.","imageSrc":"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150","name":"Anna M.","role":"Patientin"},{"imageSrc":"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150","name":"Thomas K.","role":"Patient","quote":"Endlich ein Zahnarzt, der sich Zeit nimmt. Die Behandlung war absolut schmerzfrei."},{"quote":"Tolle Praxis für die ganze Familie. Meine Kinder gehen mittlerweile gerne zum Zahnarzt!","imageSrc":"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150","name":"Sarah L.","role":"Patientin"},{"imageSrc":"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150","quote":"Professionelle Zahnreinigung auf höchstem Niveau. Sehr zu empfehlen.","name":"Michael B.","role":"Patient"}]}
        title="Was unsere Patienten sagen"
        textAnimation="slide-up"
      />
    </div>
  );
}