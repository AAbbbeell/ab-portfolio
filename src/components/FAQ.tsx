import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { useScrollReveal } from '@/hooks/useScrollReveal';

const FAQ = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: accordionRef, isVisible: accordionVisible } = useScrollReveal({ threshold: 0.1 });

  const faqs = [
    {
      question: "What is your design process?",
      answer: "My design process follows a structured approach: Discovery & Research, where I understand your goals and audience; Design & Concept, where I create initial designs and iterate based on feedback; Development & Build, where I transform designs into functional products; and finally Launch & Support, where I deliver the final product and provide ongoing assistance."
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary depending on scope and complexity. A simple logo design might take 1-2 weeks, while a complete brand identity or website could take 4-8 weeks. During our initial consultation, I'll provide a detailed timeline specific to your project requirements."
    },
    {
      question: "What do you need to get started?",
      answer: "To begin, I'll need a clear understanding of your project goals, target audience, any existing brand guidelines or preferences, reference materials or inspiration, and your timeline and budget. We'll discuss all of this during our initial discovery call."
    },
    {
      question: "Do you offer revisions?",
      answer: "Yes! Each project package includes a set number of revision rounds. This ensures we refine the design until it perfectly matches your vision. Additional revisions beyond the package can be arranged if needed."
    },
    {
      question: "What are your payment terms?",
      answer: "I typically require a 50% deposit to begin work, with the remaining 50% due upon project completion. For larger projects, we can arrange milestone-based payments. All payment terms will be clearly outlined in the project contract."
    },
    {
      question: "Can you work within my budget?",
      answer: "I strive to accommodate various budgets and can often create custom packages to fit your needs. During our consultation, we'll discuss your budget and find the best solution that delivers value while meeting your goals."
    },
    {
      question: "Do you provide ongoing support after project completion?",
      answer: "Absolutely! I offer post-launch support to ensure everything runs smoothly. This includes minor adjustments, technical support, and guidance on how to maintain and update your materials. Extended support packages are also available."
    },
    {
      question: "What makes you different from other designers?",
      answer: "I combine strategic thinking with creative excellence, ensuring designs not only look beautiful but also achieve your business objectives. With over 5 years of experience and 150+ completed projects, I bring a proven track record of delivering results that exceed client expectations."
    }
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
            <HelpCircle className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to know about working with me
          </p>
        </div>

        <div ref={accordionRef} className={`max-w-3xl mx-auto scroll-reveal ${accordionVisible ? 'is-visible' : ''}`}>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-xl px-6 bg-card/50 backdrop-blur-sm hover:shadow-md transition-shadow duration-300"
              >
                <AccordionTrigger className="hover:no-underline py-6 text-left">
                  <span className="text-lg font-semibold text-foreground pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA at the bottom */}
        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground mb-6">
            Still have questions?
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-300 font-semibold inline-flex items-center gap-2"
          >
            <span>Get in Touch</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
