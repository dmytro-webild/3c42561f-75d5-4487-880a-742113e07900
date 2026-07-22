// Created by add_section_from_catalog (AboutTextSplit).

import React from 'react';
import AboutTextSplit from '@/components/sections/about/AboutTextSplit';

export default function AboutTextSplitSection(): React.JSX.Element {
  return (
    <div data-webild-section="about-text-split" data-section="about-text-split" id="about-text-split">
      <AboutTextSplit
        title="Our Core Value"
        descriptions={["We believe in automating your business to save you time and money, allowing you to focus on what truly matters."]}
        textAnimation="slide-up"
      />
    </div>
  );
}
