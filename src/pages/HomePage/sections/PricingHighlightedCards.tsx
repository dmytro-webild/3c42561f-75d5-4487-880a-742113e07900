// Created by add_section_from_catalog (PricingHighlightedCards).

import React from 'react';
import PricingHighlightedCards from '@/components/sections/pricing/PricingHighlightedCards';

export default function PricingHighlightedCardsSection(): React.JSX.Element {
  return (
    <div data-webild-section="pricing-highlighted-cards" data-section="pricing-highlighted-cards" id="pricing-highlighted-cards">
      <PricingHighlightedCards
        title="Transparent Pricing"
        description="Simple, transparent pricing for your business."
        tag="…"
        plans={[]}
        textAnimation="slide-up"
      />
    </div>
  );
}
