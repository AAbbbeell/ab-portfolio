import { ArrowRight, Award, Compass, Heart, Sparkles } from "lucide-react";
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useRouter } from 'next/router';

const About = () => {
  const router = useRouter();
  const isHomePage = router.pathname === '/';
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal({ threshold: 0.1 });

  const competencies = [
    "Brand Systems",
    "UI/UX Design",
    "Creative Direction",
    "Visual Storytelling",
    "Web Design",
    "Motion Graphics",
  ];

  const principles = [
    {
      icon: Award,
      title: "Craft With Precision",
      description: "Every color, grid, and interaction is intentional and tested against real user behavior.",
    },
    {
      icon: Compass,
      title: "Design With Strategy",
      description: "I align design decisions with your business goals so visuals actually move outcomes.",
    },
    {
      icon: Heart,
      title: "Build Human Connection",
      description: "Strong brands feel personal. I design experiences people remember and trust.",
    },
  ];

  const milestones = [
    { value: "5+", label: "Years of hands-on design practice" },
    { value: "100+", label: "Projects launched across industries" },
    { value: "70+", label: "Clients and collaborators supported" },
    { value: "25+", label: "Brands brought to life" },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-background py-24 text-foreground">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-pink-400/10 blur-3xl" />
        <div className="absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--foreground)/0.03)_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            I design <span className="gradient-text">clear, memorable brand experiences</span> that feel as good as they perform.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
            I am Emeku Abel, a creative designer blending visual direction and UX thinking to turn ideas into useful, beautiful products.
          </p>
        </div>

        <div ref={contentRef} className={`grid gap-10 lg:grid-cols-12 scroll-reveal ${contentVisible ? 'is-visible' : ''}`}>
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-3xl border border-border/70 bg-card/70 p-8 backdrop-blur-md">
              <p className="text-lg leading-relaxed text-foreground/90">
                Over the last five years, I have helped startups and established businesses build identities and digital products that feel distinctive, modern, and human. My process is collaborative and insight-driven, moving from strategy to polished execution without losing clarity.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Outside client work, I study emerging design systems, experiment with motion, and refine micro-details that make interfaces feel premium.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {milestones.map((item) => (
                <div key={item.label} className="rounded-2xl border border-border/60 bg-card/60 p-5 backdrop-blur-sm">
                  <p className="text-3xl font-extrabold text-primary">{item.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
              {principles.map((principle) => (
                <article
                  key={principle.title}
                  className="group rounded-2xl border border-border/60 bg-card/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card last:col-span-2 md:last:col-span-1"
                >
                  <principle.icon className="h-7 w-7 text-primary" strokeWidth={1.6} />
                  <h3 className="mt-4 text-base font-semibold">{principle.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{principle.description}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-b from-primary/10 via-card/80 to-card/90 backdrop-blur-md lg:sticky lg:top-28">
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-primary/20 bg-muted">
                <img
                  src="/profile-image2.jpg"
                  alt="Emeku Abel profile"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/15 px-3 py-1.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Profile</span>
                </div>

                <h3 className="mt-5 text-3xl font-bold">Emeku Abel</h3>
                <p className="mt-2 text-base text-muted-foreground">Creative Designer</p>

                <div className="mt-6 rounded-2xl border border-border/60 bg-background/60 p-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-muted-foreground">Core Competencies</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {competencies.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (isHomePage) {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      return;
                    }

                    void router.push('/contact');
                  }}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90"
                >
                  Let&apos;s Work Together
                  <ArrowRight className="h-4 w-4" />
                </button>

                <div className="mt-5 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available for freelance projects
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
