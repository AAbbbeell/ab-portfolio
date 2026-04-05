import { Palette, MonitorSmartphone, Code, Megaphone, Video, Package, ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Services = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  const services = [
    {
      icon: Code,
      title: 'Software Development',
      description: 'Building responsive, performant web & mobile applications with modern technologies.',
      tags: ['React/Next.js', 'MERN Stack', 'Mobile Apps', 'APIs'],
      accent: 'from-primary/20 to-primary/5',
    },
    {
      icon: Palette,
      title: 'Brand Identity',
      description: 'Creating unique and memorable brand identities that capture your essence.',
      tags: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Color Systems'],
      accent: 'from-purple-500/20 to-purple-500/5',
    },
    {
      icon: MonitorSmartphone,
      title: 'UI/UX Design',
      description: 'Designing intuitive interfaces that provide exceptional user experiences.',
      tags: ['User Research', 'Wireframing', 'Prototyping', 'User Testing'],
      accent: 'from-primary/20 to-primary/5',
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Strategic marketing solutions to boost your online presence and reach.',
      tags: ['Social Media', 'Content Strategy', 'Analytics', 'Campaigns'],
      accent: 'from-purple-500/20 to-purple-500/5',
    },
    {
      icon: Video,
      title: 'Motion Graphics',
      description: 'Eye-catching animations and motion graphics that bring your brand to life.',
      tags: ['Animation', 'Video Editing', 'Motion Design', 'VFX'],
      accent: 'from-primary/20 to-primary/5',
    },
    {
      icon: Package,
      title: 'Print Design',
      description: 'Professional print materials that make a lasting impression.',
      tags: ['Business Cards', 'Brochures', 'Packaging', 'Merch'],
      accent: 'from-purple-500/20 to-purple-500/5',
    },
  ];

  return (
    <section id="services" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div ref={headerRef} className={`mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-primary/10 text-primary mb-4">
                What I Do
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Services I <span className="gradient-text">Offer</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-lg max-w-md">
              End-to-end creative and technical solutions — from concept to launch.
            </p>
          </div>
        </div>

        <div
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 scroll-reveal ${gridVisible ? 'is-visible' : ''}`}
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-border/60 bg-card p-8 transition-all duration-500 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                {/* Icon + Arrow */}
                <div className="flex items-start justify-between mb-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                    <service.icon className="h-7 w-7 text-primary" strokeWidth={1.5} />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">Need something custom?</p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors duration-300 font-semibold group"
          >
            Let's Talk
            <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
