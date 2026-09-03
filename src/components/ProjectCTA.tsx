import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from '@/hooks/useScrollReveal';

const ProjectCTA = () => {
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollReveal({ threshold: 0.2 });

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div ref={ctaRef} className={`relative bg-gradient-to-r from-primary via-primary/90 to-primary/80 rounded-3xl overflow-hidden scroll-scale ${ctaVisible ? 'is-visible' : ''}`}>
          <div className="grid md:grid-cols-2 gap-8 items-center p-12 md:p-16">
            <div className="text-white space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                You have a new Project
              </h2>
              <p className="text-lg opacity-90">
                Is there a project you want me to do for you?
                <br />
                Contact Me now
              </p>
              <Button
                onClick={scrollToContact}
                variant="secondary"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold"
              >
                Contact Me
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="hidden md:flex justify-center items-center">
              <img
                src="/cta-image-abconnecttech.png"
                alt="Let's work together"
                className="w-full max-w-sm h-64 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCTA;
