// Created by add_section_from_catalog (TeamGlassCards).

import React from 'react';
import TeamGlassCards from '@/components/sections/team/TeamGlassCards';

export default function TeamSection(): React.JSX.Element {
  return (
    <div data-webild-section="team" data-section="team" id="team">
      <TeamGlassCards
        description="Erfahrene Hände und ein offenes Ohr für Ihre Anliegen."
        title="Wir freuen uns auf Sie."
        textAnimation="fade-blur"
        tag="Unser Team"
        members={[{"name":"Boris Dobler","role":"Inhaber - Zahnarzt","imageSrc":"https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785614116750-i3yz6s8r.jpg"},{"imageSrc":"https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785614116748-vlbubvdf.jpg","role":"Zahnärztin","name":"Dr. Dr. Claudia Mattig"},{"name":"Irène Brandolin","role":"Inhaber - Zahnarzt","imageSrc":"https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785614116747-jfm72wzq.jpg"},{"name":"Simone Weber","role":"Inhaber - Zahnarzt","imageSrc":"https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785614116750-tftmb7p5.jpg"},{"imageSrc":"https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785615615375-6coxf9kk.jpg","role":"Praxisadministratorin","name":"Yvonne Senn"},{"role":"Praxisadministratorin","imageSrc":"https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785614116747-8av6sp8g.jpg","name":"Lara Schenker"}]}
      />
    </div>
  );
}
