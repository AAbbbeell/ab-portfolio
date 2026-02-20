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
          ? 'bg-background/70 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/5'
          : 'bg-background/60 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link 
            to="/"
            className="text-foreground font-bold text-xl hover:text-primary smooth-transition relative"
          >
            <span className="relative z-10">Abconnect</span>
            <div className="absolute inset-0 bg-primary/0 hover:bg-primary/5 rounded-lg -z-10 transition-colors duration-300"></div>
          </Link>
          
          <div className="hidden md:flex items-center gap-3">
            {isHomePage ? (
              // Navigation for home page (scroll to sections)
              <>
                {['Home', 'About', 'Work', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 font-medium text-foreground group overflow-hidden"
                  >
                    <span className="relative z-10">{item}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                ))}
                <Link
                  to="/projects"
                  className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 font-medium text-foreground group overflow-hidden"
                >
                  <span className="relative z-10">All Projects</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
              </>
            ) : (
              // Navigation for other pages (router links)
              <>
                <Link
                  to="/"
                  className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 font-medium text-foreground group overflow-hidden"
                >
                  <span className="relative z-10">Home</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                <Link
                  to="/projects"
                  className={`relative backdrop-blur-sm border rounded-xl px-4 py-2 transition-all duration-300 font-medium group overflow-hidden ${
                    location.pathname === '/projects' 
                      ? 'bg-primary/20 border-primary/30 text-primary shadow-lg shadow-primary/10' 
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-primary/5 text-foreground'
                  }`}
                >
                  <span className="relative z-10">Projects</span>
                  {location.pathname !== '/projects' && (
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  )}
                </Link>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 font-medium text-foreground group overflow-hidden"
                >
                  <span className="relative z-10">Contact</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </>
            )}
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-2 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;