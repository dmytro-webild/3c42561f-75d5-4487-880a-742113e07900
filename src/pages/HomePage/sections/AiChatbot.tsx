import TextAnimation from '@/components/ui/TextAnimation';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ChatMarquee from '@/components/ui/ChatMarquee';

export default function AiChatbotSection() {
  return (
    <section id="ai-chatbot" data-webild-section="ai-chatbot" className="relative w-full py-24 bg-background">
      <div className="w-content-width mx-auto">
        <div className="text-center mb-16">
          <TextAnimation
            tag="h2"
            text="24/7 Automated Customer Support"
            variant="fade-blur"
            gradientText={false}
            className="text-4xl md:text-5xl font-bold text-foreground mb-6"
          />
          <ScrollReveal variant="fade-blur" delay={0.2}>
            <p className="text-lg text-accent max-w-2xl mx-auto">
              Never miss a booking again. Our AI assistants handle inquiries, schedule appointments, and answer FAQs automatically.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="slide-up" delay={0.4}>
          <div className="card p-8 rounded-2xl max-w-4xl mx-auto">
            <ChatMarquee
              aiIcon="https://api.dicebear.com/7.x/bottts/svg?seed=AI"
              userIcon="https://api.dicebear.com/7.x/avataaars/svg?seed=User"
              placeholder="Type a message..."
              exchanges={[
                {
                  userMessage: "Hi, what are your opening hours?",
                  aiResponse: "Hello! We are open Monday to Friday, 9 AM to 6 PM."
                },
                {
                  userMessage: "Can I book a consultation?",
                  aiResponse: "Absolutely! Would you prefer morning or afternoon?"
                },
                {
                  userMessage: "Morning please.",
                  aiResponse: "Great. I have 10:00 AM available tomorrow. Shall I book it?"
                }
              ]}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}