// Created by add_section_from_catalog (TestimonialAvatarCard).

import React from 'react';
import TestimonialAvatarCard from '@/components/sections/testimonial/TestimonialAvatarCard';

export default function TestimonialAvatarCardSection(): React.JSX.Element {
  return (
    <div data-webild-section="testimonial-avatar-card" data-section="testimonial-avatar-card" id="testimonial-avatar-card">
      <TestimonialAvatarCard
        title="Client Stories"
        tag="…"
        avatars={[]}
        textAnimation="slide-up"
      />
    </div>
  );
}
