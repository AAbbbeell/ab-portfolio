import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

const Portfolio = () => {
  const portfolioItems = [
    {
      id: 1,
      title: "Abstract Design System",
      category: "Branding",
      image: portfolio1,
      description: "Modern geometric design system with purple gradients"
    },
    {
      id: 2,
      title: "Brand Identity Suite", 
      category: "Branding",
      image: portfolio2,
      description: "Complete brand identity with logo and visual elements"
    },
    {
      id: 3,
      title: "Mobile App Interface",
      category: "UI/UX Design",
      image: portfolio3,
      description: "Clean mobile interface with intuitive user experience"
    },
    {
      id: 4,
      title: "Product Packaging",
      category: "Print Design",
      image: portfolio4,
      description: "Elegant packaging design with premium feel"
    },
    {
      id: 5,
      title: "Digital Illustrations",
      category: "Illustration",
      image: portfolio5,
      description: "Creative digital artwork and illustrations"
    },
    {
      id: 6,
      title: "Website Design",
      category: "Web Design",
      image: portfolio6,
      description: "Modern website with clean layout and smooth interactions"
    }
  ];

  return (
    <section id="work" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Featured Work
          </h2>
          <p className="text-xl text-foreground/90 max-w-2xl mx-auto">
            A showcase of my recent projects and creative solutions
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={item.id}
              className={`portfolio-card rounded-2xl overflow-hidden slide-up delay-${index * 100 + 100}`}
            >
              <div className="relative group">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover smooth-transition group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 smooth-transition">
                  <div className="absolute bottom-4 left-4 right-4 text-foreground">
                    <span className="text-sm bg-foreground/20 backdrop-blur-sm px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <button className="text-primary font-semibold hover:text-primary/80 smooth-transition">
                  View Project →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;