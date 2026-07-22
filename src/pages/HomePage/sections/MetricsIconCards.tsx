// Created by add_section_from_catalog (MetricsIconCards).

import React from 'react';
import MetricsIconCards from '@/components/sections/metrics/MetricsIconCards';

export default function MetricsIconCardsSection(): React.JSX.Element {
  return (
    <div data-webild-section="metrics-icon-cards" data-section="metrics-icon-cards" id="metrics-icon-cards">
      <MetricsIconCards
        description="See the impact we've had on businesses like yours."
        title="Proven Results"
        tag="…"
        metrics={[]}
        textAnimation="slide-up"
      />
    </div>
  );
}
