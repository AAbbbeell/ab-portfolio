import { useState, useEffect } from 'react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-lg border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="font-bold text-xl gradient-text">
            Portfolio
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {['Home', 'About', 'Work', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-muted-foreground hover:text-primary smooth-transition font-medium"
              >
                {item}
              </button>
            ))}
          </div>
          
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-primary text-primary-foreground px-6 py-2 rounded-full hover:bg-primary/90 smooth-transition"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;