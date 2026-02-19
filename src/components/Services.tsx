import { Palette, MonitorSmartphone, Code, Megaphone, Video, Package } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Services = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  const services = [
    {
      icon: Palette,
      title: 'Brand Identity Design',
      description: 'Creating unique and memorable brand identities that capture your essence and resonate with your audience.',
      features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Color Systems']
    },
    {
      icon: MonitorSmartphone,
      title: 'UI/UX Design',
      description: 'Designing intuitive and beautiful user interfaces that provide exceptional user experiences across all devices.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'User Testing']
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'Building responsive, performant websites with modern technologies and best practices.',
      features: ['React/Next.js', 'Responsive Design', 'Performance Optimization', 'SEO']
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Strategic digital marketing solutions to boost your online presence and reach your target audience.',
      features: ['Social Media', 'Content Strategy', 'Analytics', 'Campaign Management']
    },
    {
      icon: Video,
      title: 'Motion Graphics',
      description: 'Eye-catching animations and motion graphics that bring your brand story to life.',
      features: ['Animation', 'Video Editing', 'Motion Design', 'Visual Effects']
    },
    {
      icon: Package,
      title: 'Print Design',
      description: 'Professional print materials that make a lasting impression in the physical world.',
      features: ['Business Cards', 'Brochures', 'Packaging', 'Marketing Materials']
    }
  ];

  return (
    <section id="services" className="py-20 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Services I Offer
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive design and development solutions tailored to bring your vision to life
          </p>
        </div>

        <div ref={gridRef} className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 scroll-reveal ${gridVisible ? 'is-visible' : ''}`}>
          {services.map((service, index) => (
            <Card
              key={index}
              className="group relative border-border hover:border-primary/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/10 transition-all duration-500"></div>
              
              <CardContent className="p-8 relative z-10">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                    <service.icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      <span className="text-sm text-foreground/80">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Hover indicator */}
                <div className="mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-semibold">Learn more</span>
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA at the bottom */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-6">
            Don't see what you're looking for?
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-300 font-semibold"
          >
            Let's Discuss Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
