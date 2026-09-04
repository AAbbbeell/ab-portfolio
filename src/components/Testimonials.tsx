import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Testimonials = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  const testimonials = [
    {
      name: "Dr Aster Teshome",
      role: "Founder and CEO of Center for Adolescent Girls Health",
      rating: 5,
      text: "For his active participation as VOLUNTEER with the Center for Adolescent Girls Health Organization from Sep 2023 to Nov 2023, demonstrating invaluable dedication and support. We express our sincere gratitude for his commitment.",
    },
    {
      name: "Babatunde Segun",
      role: "Manager at Tech Solutions Inc.",
      rating: 5,
      text: "I get a good impression, I carry out my project with all the possible quality and attention and support 24 hours a day.",
    },
    {
      name: "Grace Ayele",
      role: "Creative Director at Design Studio",
      rating: 5,
      text: "Exceptional work! The attention to detail and creative approach exceeded our expectations. Highly recommended for any design project.",
    },
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            className={`h-4 w-4 ${
              index < rating
                ? "fill-primary text-primary"
                : "fill-muted text-muted"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Testimonial
          </h2>
          <p className="text-muted-foreground">My clients saying</p>
        </div>

        <div ref={gridRef} className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto scroll-reveal ${gridVisible ? 'is-visible' : ''}`}>
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {testimonial.text}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
12345