import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricsSimpleCards from '@/components/sections/metrics/MetricsSimpleCards';
import PricingSplitCards from '@/components/sections/pricing/PricingSplitCards';
import TestimonialRatingCards from '@/components/sections/testimonial/TestimonialRatingCards';
import { MessageSquare, Palette, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardCarousel
      tag="Launch in 7 Days"
      title="Your Business, Fully Automated."
      description="Professional websites & 24/7 WhatsApp AI assistants. Get a free mockup today, fixed AED prices, and seamless Arabic/English integration."
      primaryButton={{
        text: "Get Free Mockup",
        href: "https://wa.me/971569509453",
      }}
      secondaryButton={{
        text: "See Demo",
        href: "#services",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/glowing-blue-wave-pattern-ignites-futuristic-technology-generated-by-ai_188544-18502.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-using-tablet-drinking-coffee-cafe-bar_1170-638.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/digital-art-ai-technology-background_23-2151719560.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-colleagues-having-meeting_23-2149060242.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-pointing-finger-digital-tablet-screen_23-2147857259.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-stationary-collection-arrangement_23-2149309698.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <AboutFeaturesSplit
      tag="Our Core Value"
      title="Speed, Transparency & Magic."
      description="We build high-performance digital experiences that help you scale. No jargon, just results. Fixed prices so you know exactly what you pay for."
      items={[
        {
          icon: Zap,
          title: "7-Day Launch",
          description: "Get live in a week, not months.",
        },
        {
          icon: MessageSquare,
          title: "WhatsApp AI",
          description: "Never miss a booking again with 24/7 automated responses.",
        },
        {
          icon: Palette,
          title: "Arabic & English",
          description: "Seamless dual-language support built for the UAE.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-woman-reading-digital-magazine_23-2150162804.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="bento" data-section="bento">
    <SectionErrorBoundary name="bento">
          <FeaturesRevealCardsBento
      tag="What We Offer"
      title="Everything You Need to Scale."
      description="Fixed AED pricing for high-impact growth services."
      items={[
        {
          title: "Starter Site",
          description: "1-3 pages, domain & hosting included. Ideal for personal brands.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-isolated-screen-device-front-server-farm-engineers_482257-125037.jpg",
        },
        {
          title: "AI Assistant",
          description: "Setup & monthly plan for 24/7 customer bookings.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/chat-message-front-side_187299-39409.jpg",
        },
        {
          title: "Business Site",
          description: "8 pages, booking forms, SEO, EN+AR.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-office-supplies_1098-3510.jpg",
        },
        {
          title: "Ads Management",
          description: "Google & Meta ads to drive real-time leads.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/office-worker-pointing-laptop-screen_482257-120643.jpg",
        },
        {
          title: "Online Store",
          description: "Payments, delivery, and full training included.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/hologram-projector-screen-with-cloud-system-technology_53876-108503.jpg",
        },
        {
          title: "Branding",
          description: "Logo, color palette, and full social media kit.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/blank-corporate-stationery-set_211682-239.jpg",
        },
        {
          title: "Care Plan",
          description: "Managed hosting, backups, and ongoing security.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/engineers-overseeing-server-room-with-mockup-device-reading-documentation_482257-120756.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingSplitCards
      tag="Transparent Pricing"
      title="No Hidden Fees."
      description="Clear, fixed prices in AED for all of our services."
      plans={[
        {
          tag: "Best for Startups",
          price: "AED 1,499",
          period: "one-time",
          description: "Starter Website (1-3 pages)",
          primaryButton: {
            text: "Get Started",
            href: "https://wa.me/971569509453",
          },
          featuresTitle: "Included features:",
          features: [
            "Domain & Hosting (yr 1)",
            "Mobile-First",
            "7-Day Launch",
          ],
        },
        {
          tag: "Most Popular",
          price: "AED 3,499",
          period: "one-time",
          description: "Business Website + WhatsApp AI",
          primaryButton: {
            text: "Get Started",
            href: "https://wa.me/971569509453",
          },
          featuresTitle: "Included features:",
          features: [
            "Booking Forms",
            "WhatsApp AI Replies",
            "SEO & EN/AR",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsSimpleCards
      tag="Proven Results"
      title="We deliver growth."
      description="Real results for UAE businesses."
      metrics={[
        {
          value: "100+",
          description: "Websites Launched",
        },
        {
          value: "500+",
          description: "Leads Captured",
        },
        {
          value: "24/7",
          description: "AI Availability",
        },
        {
          value: "7 Days",
          description: "Average Launch",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="reviews" data-section="reviews">
    <SectionErrorBoundary name="reviews">
          <TestimonialRatingCards
      tag="Client Stories"
      title="See what they say."
      description="Helping UAE SMEs grow through automation."
      testimonials={[
        {
          name: "Ahmed K.",
          role: "Restaurant Owner",
          quote: "ValeWeb made booking tables via WhatsApp effortless.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-concept-portrait-young-successful-businessman-posing-dark-background-copy-space_1258-103972.jpg",
        },
        {
          name: "Sarah L.",
          role: "Boutique Manager",
          quote: "Launch was extremely fast and the site looks premium.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-waiter-offering-fresh-wrap_1170-610.jpg",
        },
        {
          name: "Dr. Mahmoud",
          role: "Clinic Director",
          quote: "AI assistant handles all our patient appointments now.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/doctors-giving-their-opinion_1098-531.jpg",
        },
        {
          name: "Jasmine P.",
          role: "Salon Owner",
          quote: "Incredible ROI, website brings in new leads every day.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-experienced-female-barista-apron-standing-with-crossed-arms-coffee-shop_613910-21074.jpg",
        },
        {
          name: "Omar F.",
          role: "Real Estate Broker",
          quote: "Fixed prices and quick turnaround were a huge plus.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-working-as-real-estate-agent_23-2151064977.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSimple
      tag="Common Questions"
      title="Everything you need to know."
      description="Got questions? We've got the answers."
      items={[
        {
          question: "How long does it take?",
          answer: "Simple sites launch in 7 days, advanced ones in 14.",
        },
        {
          question: "Can I do Arabic and English?",
          answer: "Yes, we offer bilingual builds as standard.",
        },
        {
          question: "Is the price really fixed?",
          answer: "Yes, we believe in full transparency—what you see is what you pay.",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Ready to launch?"
      text="Get a free mockup of your website before you pay anything."
      primaryButton={{
        text: "Get Free Mockup",
        href: "https://wa.me/971569509453",
      }}
      secondaryButton={{
        text: "Email Valerio",
        href: "mailto:Valeriot786@gmail.com",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
