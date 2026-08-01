// Created by add_section_from_catalog (TeamDetailedCards).

import React from 'react';
import TeamDetailedCards from '@/components/sections/team/TeamDetailedCards';

export default function TeamSection(): React.JSX.Element {
  return (
    <div data-webild-section="team" data-section="team" id="team">
      <TeamDetailedCards
        tag="Unser Team"
        description="Erfahrene Hände und ein offenes Ohr für Ihre Anliegen."
        members={[{"socialLinks":[],"imageSrc":"http://img.b2bpic.net/free-photo/front-view-female-doctor-medical-shirt-virus-health-covid-color-nurse-hospital_179666-24252.jpg","role":"Zahnarzt","description":"Langjährige Erfahrung in der allgemeinen Zahnmedizin.","name":"Dr. Boris Dobler"},{"description":"Sorgt für ein strahlendes und gesundes Lächeln.","role":"Dentalhygiene","socialLinks":[],"imageSrc":"http://img.b2bpic.net/free-photo/female-doctor-blue-uniform-smiling-while-posing-camera_176474-19626.jpg","name":"Name Assistenz"},{"role":"Praxisadministration","imageSrc":"http://img.b2bpic.net/free-photo/smiling-patient-consulting-dentist-dental-clinic_23-2147879162.jpg","socialLinks":[],"description":"Ihre erste Anlaufstelle für Termine und Fragen.","name":"Name Empfang"}]}
        title="Wir freuen uns auf Sie."
        textAnimation="fade-blur"
      />
    </div>
  );
}
