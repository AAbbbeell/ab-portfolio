import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 1);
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
          : 'bg-background/100 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link 
            to="/"
            className="text-foreground font-bold text-xl hover:text-primary smooth-transition"
          >
            Abconnect
          </Link>
          
          <div className="hidden md:flex items-center gap-3">
            {isHomePage ? (
              // Navigation for home page (scroll to sections)
              <>
                {['Home', 'About', 'Work', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-xl px-4 py-2 hover:bg-foreground/10 hover:border-foreground/20 transition-all duration-300 font-medium text-foreground"
                  >
                    {item}
                  </button>
                ))}
                <Link
                  to="/projects"
                  className="bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-xl px-4 py-2 hover:bg-foreground/10 hover:border-foreground/20 transition-all duration-300 font-medium text-foreground"
                >
                  All Projects
                </Link>
              </>
            ) : (
              // Navigation for other pages (router links)
              <>
                <Link
                  to="/"
                  className="bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-xl px-4 py-2 hover:bg-foreground/10 hover:border-foreground/20 transition-all duration-300 font-medium text-foreground"
                >
                  Home
                </Link>
                <Link
                  to="/projects"
                  className={`backdrop-blur-sm border rounded-xl px-4 py-2 transition-all duration-300 font-medium ${
                    location.pathname === '/projects' 
                      ? 'bg-primary/20 border-primary/30 text-primary' 
                      : 'bg-foreground/5 border-foreground/10 hover:bg-foreground/10 hover:border-foreground/20 text-foreground'
                  }`}
                >
                  Projects
                </Link>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-xl px-4 py-2 hover:bg-foreground/10 hover:border-foreground/20 transition-all duration-300 font-medium text-foreground"
                >
                  Contact
                </button>
              </>
            )}
            <div className="bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-xl p-2 hover:bg-foreground/10 hover:border-foreground/20 transition-all duration-300">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;