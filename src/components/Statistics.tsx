import { useEffect, useState, useRef } from 'react';
import { Award, Users, Briefcase, Coffee } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Statistics = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  const stats = [
    {
      icon: Briefcase,
      value: 150,
      suffix: '+',
      label: 'Projects Completed',
      color: 'text-purple-600'
    },
    {
      icon: Users,
      value: 120,
      suffix: '+',
      label: 'Happy Clients',
      color: 'text-blue-600'
    },
    {
      icon: Award,
      value: 5,
      suffix: '+',
      label: 'Years Experience',
      color: 'text-green-600'
    },
    {
      icon: Coffee,
      value: 500,
      suffix: '+',
      label: 'Cups of Coffee',
      color: 'text-amber-600'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/10 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Achievements
          </h2>
          <p className="text-muted-foreground text-lg">
            Numbers that speak for themselves
          </p>
        </div>

        <div ref={gridRef} className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 scroll-reveal ${gridVisible ? 'is-visible' : ''}`}>
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              stat={stat}
              isVisible={isVisible}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface StatCardProps {
  stat: {
    icon: React.ElementType;
    value: number;
    suffix: string;
    label: string;
    color: string;
  };
  isVisible: boolean;
  delay: number;
}

const StatCard = ({ stat, isVisible, delay }: StatCardProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = stat.value / steps;
      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        if (currentStep <= steps) {
          setCount(Math.min(Math.round(increment * currentStep), stat.value));
        } else {
          clearInterval(timer);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, stat.value]);

  return (
    <div
      className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/10 rounded-2xl transition-all duration-500"></div>

      <div className="relative z-10">
        <div className={`${stat.color} mb-4 inline-block`}>
          <stat.icon className="h-12 w-12" strokeWidth={1.5} />
        </div>
        
        <div className="mb-2">
          <span className="text-4xl md:text-5xl font-bold text-foreground">
            {count}
          </span>
          <span className="text-3xl md:text-4xl font-bold text-primary">
            {stat.suffix}
          </span>
        </div>
        
        <p className="text-muted-foreground font-medium">
          {stat.label}
        </p>
      </div>
    </div>
  );
};

export default Statistics;
123345