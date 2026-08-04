// Created by add_section_from_catalog (FooterMinimal).

import React from 'react';
import FooterMinimal from '@/components/sections/footer/FooterMinimal';

export default function FooterSection(): React.JSX.Element {
  return (
    <div data-webild-section="footer" data-section="footer" id="footer">
      <FooterMinimal
        brand="…"
        copyright="…"
      />
    </div>
  );
}
