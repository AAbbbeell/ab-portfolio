import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Eye } from "lucide-react";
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
      className="group bg-card border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 min-h-[420px] flex flex-col"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onLoad={handleImageLoad}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {dimensions && (
            <div className="absolute top-4 left-4 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {dimensions.width} × {dimensions.height}
            </div>
          )}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm text-white border-white/30">
              {project.category}
            </Badge>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
                onClick={() => onViewDetails(project)}
                aria-label="View project details"
              >
                <Eye className="w-4 h-4" />
              </Button>
              {project.liveUrl && (
                <Button
                  size="sm"
                  variant="secondary"
                  className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
                  asChild
                >
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Visit live project">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
      
  <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap gap-1 mb-3">
          {project.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {project.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{project.tags.length - 3}
            </Badge>
          )}
        </div>
        
        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        <p className="text-card-foreground text-sm mb-4 break-words">
          {project.description}
        </p>
        
        <div className="flex items-center justify-between text-sm text-muted-foreground mt-auto">
          <span>{project.client}</span>
          <span>{project.year}</span>
        </div>
        
        <Button
          variant="ghost"
          className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
          onClick={() => onViewDetails(project)}
        >
          View Details
        </Button>
      </div>
    </motion.div>
  );
};

export default ProjectCard;