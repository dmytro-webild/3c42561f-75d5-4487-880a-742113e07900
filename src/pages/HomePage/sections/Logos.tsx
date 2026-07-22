import HeroCenteredLogos from "@/components/sections/hero/HeroCenteredLogos";

export default function LogosSection() {
  return (
    <div data-webild-section="HeroCenteredLogos">
      <HeroCenteredLogos
        avatarsSrc={[
          "https://img.freepik.com/free-vector/bird-colorful-logo-gradient-vector_343694-1365.jpg",
          "https://img.freepik.com/free-vector/gradient-coding-logo-template_23-2148809439.jpg",
          "https://img.freepik.com/free-vector/gradient-tech-logo-template_23-2148809440.jpg",
          "https://img.freepik.com/free-vector/gradient-tech-logo-template_23-2148809441.jpg",
          "https://img.freepik.com/free-vector/gradient-tech-logo-template_23-2148809442.jpg"
        ]}
        avatarText="Trusted by innovative teams worldwide"
        title="Powering the next generation of companies"
        description="Join thousands of businesses that use our platform to build and scale their operations."
        primaryButton={{ text: "Start building", href: "#" }}
        secondaryButton={{ text: "View case studies", href: "#" }}
        names={["Acme Corp", "GlobalTech", "Innovate Inc", "Nexus", "Quantum"]}
        hideMedia={true}
        textAnimation="fade-blur"
        imageSrc=""
      />
    </div>
  );
}