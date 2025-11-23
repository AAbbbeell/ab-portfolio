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
            className="text-foreground font-semibold px-8 py-3 rounded-md hover:text-primary smooth-transition"
          >
            Abconnect
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            {isHomePage ? (
              // Navigation for home page (scroll to sections)
              <>
                {['Home', 'About', 'Work', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-foreground hover:text-primary smooth-transition font-medium"
                  >
                    {item}
                  </button>
                ))}
                <Link
                  to="/projects"
                  className="text-foreground hover:text-primary smooth-transition font-medium"
                >
                  All Projects
                </Link>
              </>
            ) : (
              // Navigation for other pages (router links)
              <>
                <Link
                  to="/"
                  className="text-foreground hover:text-primary smooth-transition font-medium"
                >
                  Home
                </Link>
                <Link
                  to="/projects"
                  className={`smooth-transition font-medium ${
                    location.pathname === '/projects' 
                      ? 'text-primary' 
                      : 'text-foreground hover:text-primary'
                  }`}
                >
                  Projects
                </Link>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-foreground hover:text-primary smooth-transition font-medium"
                >
                  Contact
                </button>
              </>
            )}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;