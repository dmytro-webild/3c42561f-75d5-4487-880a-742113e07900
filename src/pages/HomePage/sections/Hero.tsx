// Created by add_section_from_catalog (HeroBillboardScroll).

import React from 'react';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';

export default function HeroSection(): React.JSX.Element {
  return (
    <div data-webild-section="hero" data-section="hero" id="hero">
      <HeroBillboardScroll
        description="Professional websites & 24/7 WhatsApp AI assistants. Get a free mockup today, fixed AED prices, and seamless Arabic/English integration."
        tag="Launch in 7 Days"
        secondaryButton={{"href":"#services","text":"See Demo"}}
        primaryButton={{"href":"https://wa.me/971569509453","text":"Get Free Mockup"}}
        textAnimation="fade-blur"
        title="Your Business, Fully Automated."
        imageSrc="http://img.b2bpic.net/free-photo/close-up-young-colleagues-having-meeting_23-2149060242.jpg"
      />
    </div>
  );
}
