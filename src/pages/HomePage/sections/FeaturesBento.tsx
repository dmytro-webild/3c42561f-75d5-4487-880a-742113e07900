// Created by add_section_from_catalog (FeaturesBento).

import React from 'react';
import FeaturesBento from '@/components/sections/features/FeaturesBento';

export default function FeaturesBentoSection(): React.JSX.Element {
  return (
    <div data-webild-section="features-bento" data-section="features-bento" id="features-bento">
      <FeaturesBento
        title="Features"
        features={[
          {
            title: "7-Day Launch",
            description: "Get live in a week, not months.",
            bentoComponent: "animated-bar-chart"
          },
          {
            title: "WhatsApp AI",
            description: "Never miss a booking again with 24/7 automated responses.",
            bentoComponent: "animated-bar-chart"
          },
          {
            title: "Arabic & English",
            description: "Seamless dual-language support built for the UAE.",
            bentoComponent: "animated-bar-chart"
          }
        ]}
        description="What we offer"
        tag="…"
        textAnimation="slide-up"
      />
    </div>
  );
}