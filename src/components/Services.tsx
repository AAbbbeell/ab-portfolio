import { Palette, MonitorSmartphone, Code, Megaphone, Video, Package, ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/router';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { getImage } from '@/data/portfolioImages';
import styles from './ServicesCardEffect.module.css';

const tiles = Array.from({ length: 10 }, (_, i) => i + 1);

const Services = () => {
  const router = useRouter();
  const isHomePage = router.pathname === '/';
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  const services = [
    {
      icon: Code,
      title: 'Software Development',
      description: 'Building responsive, performant web & mobile applications with modern technologies.',
      tags: ['React/Next.js', 'MERN Stack', 'Mobile Apps', 'APIs'],
      number: '01',
      image: getImage('portfolio-3.jpg'),
    },
    {
      icon: Palette,
      title: 'Brand Identity',
      description: 'Creating unique and memorable brand identities that capture your essence.',
      tags: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Color Systems'],
      number: '02',
      image: getImage('portfolio-1.jpg'),
    },
    {
      icon: MonitorSmartphone,
      title: 'UI/UX Design',
      description: 'Designing intuitive interfaces that provide exceptional user experiences.',
      tags: ['User Research', 'Wireframing', 'Prototyping', 'User Testing'],
      number: '03',
      image: getImage('portfolio-4.jpg'),
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Strategic marketing solutions to boost your online presence and reach.',
      tags: ['Social Media', 'Content Strategy', 'Analytics', 'Campaigns'],
      number: '04',
      image: getImage('portfolio-5.jpg'),
    },
    {
      icon: Video,
      title: 'Motion Graphics',
      description: 'Eye-catching animations and motion graphics that bring your brand to life.',
      tags: ['Animation', 'Video Editing', 'Motion Design', 'VFX'],
      number: '05',
      image: getImage('portfolio-6.jpg'),
    },
    {
      icon: Package,
      title: 'Print Design',
      description: 'Professional print materials that make a lasting impression.',
      tags: ['Business Cards', 'Brochures', 'Packaging', 'Merch'],
      number: '06',
      image: getImage('portfolio-2.jpg'),
    },
  ];

  return (
    <section id="services" className="py-28 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="absolute top-1/4 -right-32 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 -left-32 w-64 h-64 rounded-full bg-accent/5 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div ref={headerRef} className={`mb-20 text-center scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-primary/10 text-primary mb-6">
            Services
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            What I <span className="gradient-text">Bring</span> to the Table
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            End-to-end creative and technical solutions — from concept to launch.
          </p>
        </div>

        {/* Bento-style grid */}
        <div
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 scroll-reveal ${gridVisible ? 'is-visible' : ''}`}
        >
          {services.map((service, index) => (
            <div
              key={index}
              className={`${styles.serviceFx} group relative overflow-hidden rounded-3xl border border-border/50 bg-card/80 backdrop-blur-sm transition-all duration-500 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 ${
                index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Number watermark */}
              <span className="absolute top-6 right-8 z-20 text-7xl font-black text-muted/30 group-hover:text-primary/10 transition-colors duration-500 select-none">
                {service.number}
              </span>

              <div className={styles.shine} />

              <div className={styles.background}>
                <div className={styles.tiles}>
                  {tiles.map((tile) => (
                    <div key={tile} className={`${styles.tile} ${styles[`tile${tile}`]}`} />
                  ))}
                </div>

                <div className={`${styles.line} ${styles.line1}`} />
                <div className={`${styles.line} ${styles.line2}`} />
                <div className={`${styles.line} ${styles.line3}`} />
              </div>

              <div className="relative z-10">
                <div className="aspect-[16/9] overflow-hidden border-b border-border/50 bg-muted">
                  <img
                    src={service.image}
                    alt={`${service.title} service preview`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-8">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-all duration-300 mb-6">
                    <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" strokeWidth={1.5} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 text-foreground">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-muted/80 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Learn more link */}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col items-center gap-4 p-8 rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm">
            <p className="text-muted-foreground text-lg">Have a project in mind?</p>
            <button
              onClick={() => {
                if (isHomePage) {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  return;
                }

                void router.push('/contact');
              }}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all duration-300 font-semibold group shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
            >
              Let's Work Together
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;