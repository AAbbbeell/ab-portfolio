import { Code, Monitor, PenTool, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Skills = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: accordionRef, isVisible: accordionVisible } = useScrollReveal({ threshold: 0.1 });

  const skillCategories = [
    {
      icon: Code,
      title: "Frontend Developer",
      experience: "More than 3 years",
      skills: [
        { name: "HTML/CSS", level: "Advanced" },
        { name: "JavaScript/TypeScript", level: "Advanced" },
        { name: "React & Next.js", level: "Intermediate" },
        { name: "Tailwind CSS", level: "Advanced" },
      ],
    },
    {
      icon: Monitor,
      title: "Backend Developer",
      experience: "More than 2 years",
      skills: [
        { name: "Node.js", level: "Intermediate" },
        { name: "Database Design", level: "Intermediate" },
        { name: "API Development", level: "Intermediate" },
        { name: "Authentication", level: "Advanced" },
      ],
    },
    {
      icon: PenTool,
      title: "Designer",
      experience: "More than 3 years",
      skills: [
        { name: "Figma", level: "Advanced" },
        { name: "UI/UX Design", level: "Advanced" },
        { name: "Adobe Creative Suite", level: "Intermediate" },
        { name: "Prototyping", level: "Advanced" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Skills
          </h2>
          <p className="text-muted-foreground">My technical level</p>
        </div>

        <div ref={accordionRef} className={`max-w-3xl mx-auto space-y-4 scroll-reveal ${accordionVisible ? 'is-visible' : ''}`}>
          <Accordion type="single" collapsible className="w-full">
            {skillCategories.map((category, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-lg mb-4 px-6"
              >
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-4 w-full">
                    <category.icon className="h-8 w-8 text-primary" />
                    <div className="flex-1 text-left">
                      <h3 className="text-lg font-semibold text-foreground">
                        {category.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {category.experience}
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-foreground">
                            {skill.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {skill.level}
                          </span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all duration-300"
                            style={{
                              width:
                                skill.level === "Advanced"
                                  ? "90%"
                                  : skill.level === "Intermediate"
                                  ? "70%"
                                  : "50%",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Skills;
