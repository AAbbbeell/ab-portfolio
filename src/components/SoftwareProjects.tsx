import Link from "next/link";
import { ArrowUpRight, Code2, Database, Layers3 } from "lucide-react";
import { motion } from "framer-motion";
import { getImage } from "@/data/portfolioImages";

const softwareProjects = [
  {
    title: "Responsive Web Applications",
    description: "Thoughtful interfaces built for speed, clarity, and dependable experiences across every screen.",
    image: getImage("portfolio-6.jpg"),
    tags: ["React", "TypeScript", "Responsive UI"],
    icon: Code2,
  },
  {
    title: "Data-Driven Dashboards",
    description: "Focused dashboards that turn complex information into useful decisions and efficient workflows.",
    image: getImage("portfolio-3.jpg"),
    tags: ["Dashboards", "APIs", "Data UX"],
    icon: Database,
  },
  {
    title: "Digital Product Builds",
    description: "Scalable product foundations that connect polished frontend experiences with reliable backend services.",
    image: getImage("portfolio-1.jpg"),
    tags: ["Full Stack", "Supabase", "Product Design"],
    icon: Layers3,
  },
];

const SoftwareProjects = () => {
  return (
    <section id="software-development" className="relative overflow-hidden bg-muted/30 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -right-24 top-12 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-chart-2/10 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Code2 className="h-4 w-4" />
              Software development
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl md:text-5xl">
              Digital products built to do real work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              A selection of development work combining clean engineering, useful interactions, and a strong visual point of view.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-2 border-b border-primary/40 pb-1 text-sm font-semibold text-primary transition-colors hover:border-primary hover:text-primary/80"
          >
            View all projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {softwareProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="group overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/20 text-white backdrop-blur-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-border/70 bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SoftwareProjects;
