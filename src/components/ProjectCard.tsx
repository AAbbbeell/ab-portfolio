import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ExternalLink, Eye } from "lucide-react";
import { PortfolioItem } from "@/data/portfolioData";
import { motion } from "framer-motion";

interface ProjectCardProps {
  project: PortfolioItem;
  index: number;
  onViewDetails: (project: PortfolioItem) => void;
}

const ProjectCard = ({ project, index, onViewDetails }: ProjectCardProps) => {
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    setDimensions({ width: img.naturalWidth, height: img.naturalHeight });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="group relative flex min-h-[420px] flex-col overflow-hidden rounded-3xl border border-border/60 bg-card/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:min-h-[460px]"
    >
      <div className="relative aspect-[2047/2560] overflow-hidden bg-muted/40">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          onLoad={handleImageLoad}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70" />

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4 sm:gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-white/70 sm:text-xs sm:tracking-[0.2em]">{project.client}</p>
            <p className="text-xs font-medium text-white sm:text-sm">{project.year}</p>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className="h-7 rounded-full border border-white/25 bg-white/15 px-2.5 text-white backdrop-blur-sm hover:bg-white/25 sm:h-8 sm:px-3"
              onClick={() => onViewDetails(project)}
              aria-label="View project details"
            >
              <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Button>
            {project.liveUrl && (
              <Button
                size="sm"
                variant="secondary"
                className="h-7 rounded-full border border-white/25 bg-white/15 px-2.5 text-white backdrop-blur-sm hover:bg-white/25 sm:h-8 sm:px-3"
                asChild
              >
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Visit live project">
                  <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
      
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="rounded-full border-border/70 bg-background/70 text-[11px]">
              {tag}
            </Badge>
          ))}
          {project.tags.length > 3 && (
            <Badge variant="outline" className="rounded-full border-border/70 bg-background/70 text-[11px]">
              +{project.tags.length - 3}
            </Badge>
          )}
        </div>

        <h3 className="mb-2 line-clamp-2 text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-xl">
          {project.title}
        </h3>

        <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground sm:text-sm">
          <span>{project.duration}</span>
          <span>{project.tools[0]}</span>
        </div>

        <Button
          variant="outline"
          className="mt-4 h-10 w-full rounded-xl border-border/70 bg-background/80 text-sm transition-colors group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground sm:h-11"
          onClick={() => onViewDetails(project)}
        >
          <span>View Project Story</span>
          <ArrowUpRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default ProjectCard;