import React from 'react';
import HeroCenteredLogos from '@/components/sections/hero/HeroCenteredLogos';

export default function LogosSection() {
  return (
    <div data-webild-section="logos" id="logos">
      <HeroCenteredLogos
        avatarsSrc={[
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100",
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100",
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100"
        ]}
        avatarText="Trusted by 50+ UAE Businesses"
        title="Powering the Next Generation of Local Brands"
        description="From bustling restaurants in Dubai to growing clinics in Ajman, we build the digital infrastructure that drives real growth."
        primaryButton={{
          text: "Join Them Today",
          href: "https://wa.me/971569509453"
        }}
        secondaryButton={{
          text: "View Case Studies",
          href: "#reviews"
        }}
        names={[
          "Al Safa Real Estate",
          "Dubai Marina Clinics",
          "Sharjah Auto Center",
          "Ajman Boutique Hotel",
          "The Palm Cafe",
          "Emirates Fitness"
        ]}
        hideMedia={true}
        textAnimation="fade-blur"
      />
    </div>
  );
}