import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ThemeToggle } from './ThemeToggle';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [hasPassedHero, setHasPassedHero] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [router.pathname]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const navChipBase =
    'relative px-4 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300';
  const isHeroState = isHomePage && !hasPassedHero;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-transparent"
    >
      <div className="container mx-auto px-3 py-3 sm:px-6 sm:py-4">
        <div
          className="flex items-center justify-between px-1 py-1 transition-all duration-300 sm:px-3 sm:py-2"
        >
          <Link
            href="/"
            className={`relative inline-flex items-center rounded-xl px-2.5 py-2 transition-all duration-300 sm:px-4 ${
              isHeroState
                ? 'border border-white/35 bg-white/10 text-white hover:bg-white/20'
                : 'border border-border/50 bg-background/50 text-foreground hover:border-primary/40 hover:bg-accent/70'
            }`}
          >
            <span className={`mr-2 text-[9px] uppercase tracking-[0.2em] sm:mr-3 sm:text-[11px] sm:tracking-[0.25em] ${isHeroState ? 'text-white/80' : 'text-primary/90'}`}>
              Studio
            </span>
            <span className="text-base font-bold leading-none sm:text-sm">Abconnect</span>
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
              className={`rounded-full p-0 transition-all duration-300 ${
                isHeroState
                  ? 'border border-white/35 bg-white/10 hover:bg-white/20'
                  : 'border border-border/50 bg-background/60 hover:bg-accent'
              }`}
            >
              <ThemeToggle />
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <div
              className={`rounded-full p-0 transition-all duration-300 ${
                isHeroState
                  ? 'border border-white/35 bg-white/10 hover:bg-white/20'
                  : 'border border-border/50 bg-background/60 hover:bg-accent'
              }`}
            >
              <ThemeToggle />
            </div>
            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className={`rounded-full border p-2 transition-colors ${
                isHeroState
                  ? 'border-white/35 bg-white/10 text-white hover:bg-white/20'
                  : 'border-border/50 bg-background/60 text-foreground hover:bg-accent'
              }`}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="mt-2 flex max-h-[calc(100vh-6rem)] w-full flex-col gap-1 overflow-y-auto rounded-2xl border border-border/60 bg-background/95 p-2 shadow-xl backdrop-blur-md md:hidden">
            {isHomePage ? (
              <>
                {['Home', 'Work'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-foreground hover:bg-accent"
                  >
                    {item}
                  </button>
                ))}
                <Link href="/about" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  About
                </Link>
                <Link href="/services" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  Services
                </Link>
                <Link href="/faq" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  FAQ
                </Link>
                <Link href="/contact" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  Contact
                </Link>
                <Link href="/projects" onClick={closeMobileMenu} className="rounded-xl bg-primary/15 px-4 py-3 text-sm font-semibold text-primary hover:bg-primary/20">
                  All Projects
                </Link>
              </>
            ) : (
              <>
                <Link href="/" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  Home
                </Link>
                <Link href="/projects" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  Projects
                </Link>
                <Link href="/about" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  About
                </Link>
                <Link href="/services" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  Services
                </Link>
                <Link href="/faq" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  FAQ
                </Link>
                <Link href="/contact" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
                  Contact
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;