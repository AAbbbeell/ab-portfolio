import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { portfolioItems } from "@/data/portfolioData";
import { usePortfolioItems } from "@/hooks/usePortfolio";
import ProjectCard from "./ProjectCard";
import { useState } from "react";
import ProjectDetailModal from "./ProjectDetailModal";
import { PortfolioItem } from "@/data/portfolioData";
import { motion } from "framer-motion";
import { useScrollReveal } from '@/hooks/useScrollReveal';

const PortfolioPreview = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch portfolio items from database (falls back to static data if database not configured)
  const { data: dbPortfolioItems, isLoading, error } = usePortfolioItems();
  const portfolioData = dbPortfolioItems || portfolioItems;

  // Show only the first 3 projects as preview
  const previewProjects = portfolioData.slice(0, 3);

  const handleViewDetails = (project: PortfolioItem) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="work" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-foreground"
          >
            Featured<span className="gradient-text"> work</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-foreground/90 max-w-2xl mx-auto"
          >
            A showcase of my recent projects and creative solutions
          </motion.p>
        </div>

        {/* Preview Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">Loading projects...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-lg text-destructive">Error loading projects. Using cached data.</p>
          </div>
        ) : null}
        
        <div ref={gridRef} className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 scroll-reveal ${gridVisible ? 'is-visible' : ''}`}>
          {previewProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <Button size="lg" asChild className="px-8 py-3 text-lg">
            <Link to="/projects">
              View All Projects
              <span className="ml-2 text-sm opacity-90">
                ({portfolioData.length} total)
              </span>
            </Link>
          </Button>
        </motion.div>

        {/* Project Detail Modal */}
        <ProjectDetailModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </section>
  );
};

export default PortfolioPreview;