import FeaturesIconCards from '@/components/sections/features/FeaturesIconCards';

export default function SecurityCertificationsSection() {
  return (
    <div data-webild-section="security-certifications" id="security-certifications">
      <FeaturesIconCards
        tag="Security & Compliance"
        title="Enterprise-grade security"
        description="We adhere to the highest industry standards to ensure your data is always protected and compliant."
        features={[
          {
            icon: "ShieldCheck",
            title: "SOC 2 Type II",
            description: "Audited and certified for security, availability, and confidentiality."
          },
          {
            icon: "Lock",
            title: "ISO 27001",
            description: "Internationally recognized standard for information security management."
          },
          {
            icon: "Globe",
            title: "GDPR Compliant",
            description: "Fully compliant with EU data protection and privacy regulations."
          },
          {
            icon: "FileKey",
            title: "HIPAA Ready",
            description: "Meets the requirements for handling protected health information."
          }
        ]}
        textAnimation="fade-blur"
      />
    </div>
  );
}