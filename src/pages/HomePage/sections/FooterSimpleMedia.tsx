// Created by add_section_from_catalog (FooterSimpleMedia).

import React from 'react';
import FooterSimpleMedia from '@/components/sections/footer/FooterSimpleMedia';

export default function FooterSimpleMediaSection(): React.JSX.Element {
  return (
    <div data-webild-section="footer-simple-media" data-section="footer-simple-media" id="footer-simple-media">
      <FooterSimpleMedia
        imageSrc=""
        copyright="© 2024 ValeWeb. All rights reserved."
        links={[]}
        brand="ValeWeb"
        columns={[{"title":"Company","items":[{"label":"About"},{"label":"Portfolio"}]},{"title":"Services","items":[{"label":"Websites"},{"label":"AI Assistant"}]},{"items":[{"label":"FAQ"},{"label":"Contact"}],"title":"Support"}]}
      />
    </div>
  );
}