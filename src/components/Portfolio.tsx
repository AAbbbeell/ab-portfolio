import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioItems, categories, PortfolioItem } from "@/data/portfolioData";
import { usePortfolioItems } from "@/hooks/usePortfolio";
import ProjectCard from "./ProjectCard";
import ProjectDetailModal from "./ProjectDetailModal";

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch portfolio items from database (falls back to static data if database not configured)
  const { data: dbPortfolioItems, isLoading, error } = usePortfolioItems();
  const portfolioData = dbPortfolioItems || portfolioItems;

  const categoryCounts = useMemo(() => {
    return categories.reduce<Record<string, number>>((acc, category) => {
      if (category === "All") {
        acc[category] = portfolioData.length;
        return acc;
      }

      acc[category] = portfolioData.filter((item) => item.category === category).length;
      return acc;
    }, {});
  }, [portfolioData]);

  const filteredProjects = portfolioData.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const displayedProjects = filteredProjects;
  const activeFilterCount = (searchTerm ? 1 : 0) + (selectedCategory !== "All" ? 1 : 0);

  const handleFilterChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  const handleViewDetails = (project: PortfolioItem) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="work" className="relative overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-chart-2/10 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-56 w-56 rounded-full bg-chart-4/10 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-3xl border border-border/60 bg-card/60 p-5 backdrop-blur-sm sm:mb-10 sm:p-7 md:p-10"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:text-xs sm:tracking-[0.2em]">
            <Sparkles className="h-3.5 w-3.5" />
            Selected Case Studies
          </p>

          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h2 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl md:text-5xl">
                Portfolio that solves business problems, not just aesthetics
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base md:text-lg">
                Browse work across branding, interfaces, illustration, and conversion-focused web design. Every project balances craft, clear strategy, and measurable outcomes.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-border/60 bg-background/80 px-3 py-4 text-center sm:px-4 sm:py-5">
                <p className="text-xl font-semibold text-foreground sm:text-2xl">{portfolioData.length}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs">Projects</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/80 px-3 py-4 text-center sm:px-4 sm:py-5">
                <p className="text-xl font-semibold text-foreground sm:text-2xl">{categories.length - 1}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs">Categories</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/80 px-3 py-4 text-center sm:px-4 sm:py-5">
                <p className="text-xl font-semibold text-foreground sm:text-2xl">{displayedProjects.length}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs">Showing</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 rounded-2xl border border-border/60 bg-card p-4 sm:mb-10 sm:p-5 md:p-6"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search projects, tags, or descriptions..."
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="h-11 rounded-xl border-border/60 bg-background pl-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:text-sm">
              <SlidersHorizontal className="h-4 w-4" />
              <span>
                {activeFilterCount > 0 ? `${activeFilterCount} active filter${activeFilterCount > 1 ? "s" : ""}` : "No active filters"}
              </span>
              {activeFilterCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("All");
                  }}
                  className="ml-1 h-8 rounded-full px-3"
                >
                  <X className="mr-1 h-3.5 w-3.5" />
                  Reset
                </Button>
              )}
            </div>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts[category] || 0;

              return (
                <Button
                  key={category}
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleFilterChange(category)}
                  className="h-8 shrink-0 rounded-full px-3 text-xs sm:h-9 sm:px-4 sm:text-sm"
                >
                  {category}
                    <span className="ml-2 rounded-full bg-background/80 px-2 py-0.5 text-[10px] leading-none text-foreground/80 sm:text-[11px]">
                    {count}
                  </span>
                </Button>
              );
            })}
          </div>
        </motion.div>

        {isLoading && (
          <div className="rounded-2xl border border-border/60 bg-card/70 py-12 text-center">
            <p className="text-lg text-muted-foreground">Loading projects...</p>
          </div>
        )}

        {error && (
          <div className="mb-8 rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-4 text-center">
            <p className="text-destructive">Unable to load projects from database. Showing cached data.</p>
          </div>
        )}

        {displayedProjects.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="wait">
              {displayedProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                  className={index === 0 ? "md:col-span-2 xl:col-span-2" : ""}
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    onViewDetails={handleViewDetails}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-dashed border-border bg-card/50 py-14 text-center"
          >
            <p className="text-lg text-muted-foreground">No projects match your current filters.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              className="mt-5"
            >
              Clear Filters
            </Button>
          </motion.div>
        )}

        <ProjectDetailModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </section>
  );
};

export default Portfolio;