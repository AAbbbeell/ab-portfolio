import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ThemeToggle } from './ThemeToggle';

const Navigation = () => {
  const [hasPassedHero, setHasPassedHero] = useState(false);
  const router = useRouter();
  const isHomePage = router.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (!isHomePage) {
        setHasPassedHero(true);
        return;
      }

      const heroSection = document.getElementById('home');
      if (!heroSection) {
        setHasPassedHero(window.scrollY > 1);
        return;
      }

      const heroBottom = heroSection.getBoundingClientRect().bottom;
      setHasPassedHero(heroBottom <= 88);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isHomePage]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const navChipBase =
    'relative px-4 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300';
  const isHeroState = isHomePage && !hasPassedHero;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-transparent"
    >
      <div className="container mx-auto px-6 py-4">
        <div
          className="flex items-center justify-between px-3 py-2 transition-all duration-300"
        >
          <Link
            href="/"
            className={`relative inline-flex items-center rounded-xl px-4 py-2 transition-all duration-300 ${
              isHeroState
                ? 'border border-white/35 bg-white/10 text-white hover:bg-white/20'
                : 'border border-border/50 bg-background/50 text-foreground hover:border-primary/40 hover:bg-accent/70'
            }`}
          >
            <span className={`text-[11px] uppercase tracking-[0.25em] mr-3 ${isHeroState ? 'text-white/80' : 'text-primary/90'}`}>
              Studio
            </span>
            <span className="font-bold text-lg leading-none">Abconnect</span>
          </Link>

          <div
            className={`hidden md:flex items-center gap-2 rounded-full p-1 backdrop-blur-md ${
              isHeroState ? 'border border-white/30 bg-white/10' : 'border border-border/50'
            }`}
          >
            {isHomePage ? (
              <>
                {['Home', 'Work'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`${navChipBase} ${
                      isHeroState
                        ? 'text-white/90 hover:text-white hover:bg-white/20'
                        : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                    }`}
                  >
                    {item}
                  </button>
                ))}
                <Link
                  href="/about"
                  className={`${navChipBase} ${
                    router.pathname === '/about'
                      ? 'bg-primary/15 border border-primary/30 text-primary'
                      : isHeroState
                        ? 'text-white/90 hover:text-white hover:bg-white/20'
                        : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                  }`}
                >
                  About
                </Link>
                <Link
                  href="/services"
                  className={`${navChipBase} ${
                    router.pathname === '/services'
                      ? 'bg-primary/15 border border-primary/30 text-primary'
                      : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                  }`}
                >
                  Services
                </Link>
                <Link
                  href="/faq"
                  className={`${navChipBase} ${
                    router.pathname === '/faq'
                      ? 'bg-primary/15 border border-primary/30 text-primary'
                      : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                  }`}
                >
                  FAQ
                </Link>
                <Link
                  href="/contact"
                  className={`${navChipBase} ${
                    router.pathname === '/contact'
                      ? 'bg-primary/15 border border-primary/30 text-primary'
                      : isHeroState
                        ? 'text-white/90 hover:text-white hover:bg-white/20'
                        : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                  }`}
                >
                  Contact
                </Link>
                <Link
                  href="/projects"
                  className={`${navChipBase} ${
                    isHeroState
                      ? 'bg-white/20 text-white border border-white/35 hover:bg-white/30'
                      : 'bg-primary/15 text-primary border border-primary/30 hover:bg-primary/20'
                  }`}
                >
                  All Projects
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/"
                  className={`${navChipBase} text-foreground/80 hover:text-foreground hover:bg-accent`}
                >
                  Home
                </Link>
                <Link
                  href="/projects"
                  className={`${navChipBase} ${
                    router.pathname === '/projects' 
                      ? 'bg-primary/15 border border-primary/30 text-primary' 
                      : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                  }`}
                >
                  Projects
                </Link>
                <Link
                  href="/about"
                  className={`${navChipBase} ${
                    router.pathname === '/about'
                      ? 'bg-primary/15 border border-primary/30 text-primary'
                      : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                  }`}
                >
                  About
                </Link>
                <Link
                  href="/services"
                  className={`${navChipBase} ${
                    router.pathname === '/services'
                      ? 'bg-primary/15 border border-primary/30 text-primary'
                      : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                  }`}
                >
                  Services
                </Link>
                <Link
                  href="/faq"
                  className={`${navChipBase} ${
                    router.pathname === '/faq'
                      ? 'bg-primary/15 border border-primary/30 text-primary'
                      : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                  }`}
                >
                  FAQ
                </Link>
                <Link
                  href="/contact"
                  className={`${navChipBase} ${
                    router.pathname === '/contact'
                      ? 'bg-primary/15 border border-primary/30 text-primary'
                      : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                  }`}
                >
                  Contact
                </Link>
              </>
            )}
            <div
              className={`rounded-full p-1.5 transition-all duration-300 ${
                isHeroState
                  ? 'border border-white/35 bg-white/10 hover:bg-white/20'
                  : 'border border-border/50 bg-background/60 hover:bg-accent'
              }`}
            >
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;