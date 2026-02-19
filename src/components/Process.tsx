import { Lightbulb, Palette, Code2, Rocket } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Process = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  const steps = [
    {
      icon: Lightbulb,
      number: '01',
      title: 'Discovery & Research',
      description: 'We start by understanding your goals, target audience, and project requirements through in-depth discussions and research.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Palette,
      number: '02',
      title: 'Design & Concept',
      description: 'Creating initial concepts and designs that align with your brand vision. We iterate based on your feedback to perfect the design.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Code2,
      number: '03',
      title: 'Development & Build',
      description: 'Transforming approved designs into functional, high-quality products using modern technologies and best practices.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Rocket,
      number: '04',
      title: 'Launch & Support',
      description: 'Delivering the final product and providing ongoing support to ensure everything runs smoothly and meets your expectations.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            How I Work
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A streamlined process designed to deliver exceptional results from concept to completion
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div ref={gridRef} className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 scroll-reveal ${gridVisible ? 'is-visible' : ''}`}>
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Connecting line (hidden on mobile, visible on desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-primary/20 transform -translate-x-1/2 z-0">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                )}

                {/* Card */}
                <div className="relative bg-card border border-border rounded-2xl p-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 h-full">
                  {/* Number badge */}
                  <div className={`absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-sm">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className="mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} p-0.5`}>
                      <div className="w-full h-full bg-card rounded-2xl flex items-center justify-center">
                        <step.icon className="h-8 w-8 text-foreground" strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline visual for mobile */}
        <div className="lg:hidden mt-12 flex justify-center">
          <div className="flex items-center gap-2">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${step.color}`}></div>
                {index < steps.length - 1 && (
                  <div className="w-8 h-0.5 bg-primary/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-card border border-border rounded-2xl p-8 max-w-2xl">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Ready to Start Your Project?
            </h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss how we can work together to bring your ideas to life
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-300 font-semibold inline-flex items-center gap-2"
            >
              <span>Get Started</span>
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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
