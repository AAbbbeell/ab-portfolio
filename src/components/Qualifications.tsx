import { GraduationCap, Briefcase } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Qualifications = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: tabsRef, isVisible: tabsVisible } = useScrollReveal({ threshold: 0.1 });

  const education = [
    {
      title: "BSc Computer Science",
      institution: "University of Medical Students - University",
      period: "2023 - Present",
    },
    {
      title: "High School",
      institution: "St Joseph's College - School",
      period: "2013 - 2019",
    },
  ];

  const experience = [
    {
      title: "Senior UI/UX Designer",
      company: "Creative Agency",
      period: "2022 - Present",
    },
    {
      title: "UI/UX Designer",
      company: "Digital Studio",
      period: "2020 - 2022",
    },
    {
      title: "Junior Designer",
      company: "Tech Startup",
      period: "2019 - 2020",
    },
    {
      title: "Junior Designer",
      company: "Tech Startup",
      period: "2019 - 2020",
    },
  ];

  return (
    <section id="qualifications" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Qualification
          </h2>
          <p className="text-muted-foreground">My personal journey</p>
        </div>

        <div ref={tabsRef} className={`scroll-reveal ${tabsVisible ? 'is-visible' : ''}`}>
          <Tabs defaultValue="education" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="education" className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Education
            </TabsTrigger>
            <TabsTrigger value="experience" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Experience
            </TabsTrigger>
          </TabsList>

          <TabsContent value="education">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2 hidden md:block" />

              <div className="space-y-12">
                {education.map((item, index) => (
                  <div
                    key={index}
                    className={`relative flex flex-col md:flex-row items-center gap-6 ${
                      index % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block" />

                    {/* Content */}
                    <div className="flex-1 md:w-1/2">
                      <div
                        className={`bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow ${
                          index % 2 === 0 ? "md:text-right" : ""
                        }`}
                      >
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          {item.institution}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-2 justify-start md:justify-start">
                          <span className="inline-block w-4 h-4">📅</span>
                          {item.period}
                        </p>
                      </div>
                    </div>

                    {/* Spacer for alternating layout */}
                    <div className="flex-1 md:w-1/2 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="experience">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2 hidden md:block" />

              <div className="space-y-12">
                {experience.map((item, index) => (
                  <div
                    key={index}
                    className={`relative flex flex-col md:flex-row items-center gap-6 ${
                      index % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block" />

                    {/* Content */}
                    <div className="flex-1 md:w-1/2">
                      <div
                        className={`bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow ${
                          index % 2 === 0 ? "md:text-right" : ""
                        }`}
                      >
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          {item.company}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-2 justify-start md:justify-start">
                          <span className="inline-block w-4 h-4">📅</span>
                          {item.period}
                        </p>
                      </div>
                    </div>

                    {/* Spacer for alternating layout */}
                    <div className="flex-1 md:w-1/2 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Qualifications;
