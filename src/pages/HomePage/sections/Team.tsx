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
        members={[{"name":"Boris Dobler","role":"Zahnarzt","imageSrc":"http://img.b2bpic.net/free-photo/front-view-female-doctor-medical-shirt-virus-health-covid-color-nurse-hospital_179666-24252.jpg"},{"imageSrc":"https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785614116748-vlbubvdf.jpg","role":"Dentalhygiene","name":"Claudia Mattig"},{"name":"Irène Brandolin","role":"Dentalhygienikerin","imageSrc":"https://storage.googleapis.com/webild/users/user_3HKGri36IciYsoIFAtpu6tRMYxy/uploaded-1785614116747-jfm72wzq.jpg"},{"name":"Max Mustermann","role":"Zahnarzt","imageSrc":"https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800"},{"imageSrc":"https://images.unsplash.com/photo-1594824436951-7f126732c10c?auto=format&fit=crop&q=80&w=800","role":"Dentalassistentin","name":"Anna Schmidt"},{"role":"Dentalassistentin","imageSrc":"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800","name":"Laura Weber"}]}
      />
    </div>
  );
}
