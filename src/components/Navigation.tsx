import { useState, useEffect } from 'react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'work', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About', icon: '👨‍💻' },
    { id: 'work', label: 'Work', icon: '💼' },
    { id: 'contact', label: 'Contact', icon: '📧' }
  ];

  return (
    <>
      {/* Floating Navigation */}
      <nav className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ${
        isScrolled ? 'scale-100 opacity-100' : 'scale-95 opacity-90'
      }`}>
        <div className="bg-background/10 backdrop-blur-xl border border-purple-accent/20 rounded-full px-8 py-4 shadow-lg">
          <div className="flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative flex flex-col items-center space-y-1 transition-all duration-300 group ${
                  activeSection === item.id 
                    ? 'text-primary scale-110' 
                    : 'text-muted-foreground hover:text-primary hover:scale-105'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-xs font-medium">{item.label}</span>
                {activeSection === item.id && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full animate-pulse" />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-background/10 backdrop-blur-xl border border-purple-accent/20 rounded-full px-6 py-3 shadow-lg">
          <div className="flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative flex flex-col items-center transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'text-primary scale-110' 
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {activeSection === item.id && (
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full animate-pulse" />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Logo in top corner */}
      <div className="fixed top-6 left-6 z-40">
        <div className="font-bold text-2xl gradient-text cursor-pointer" onClick={() => scrollToSection('home')}>
          Portfolio
        </div>
      </div>

      {/* CTA Button in top right */}
      <div className="fixed top-6 right-6 z-40">
        <button
          onClick={() => scrollToSection('contact')}
          className="bg-gradient-to-r from-primary to-purple-accent text-primary-foreground px-6 py-3 rounded-full hover:scale-105 smooth-transition shadow-lg font-medium"
        >
          Let's Talk
        </button>
      </div>
    </>
  );
};

export default Navigation;