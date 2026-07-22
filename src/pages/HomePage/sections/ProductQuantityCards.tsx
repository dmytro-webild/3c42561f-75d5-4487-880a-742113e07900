// Created by add_section_from_catalog (ProductQuantityCards).

import React from 'react';
import ProductQuantityCards from '@/components/sections/product/ProductQuantityCards';

export default function ProductQuantityCardsSection(): React.JSX.Element {
  return (
    <div data-webild-section="product-quantity-cards" data-section="product-quantity-cards" id="product-quantity-cards">
      <ProductQuantityCards
        title="What We Offer"
        description="Choose the right package for your business."
        tag="…"
        textAnimation="slide-up"
      />
    </div>
  );
}
