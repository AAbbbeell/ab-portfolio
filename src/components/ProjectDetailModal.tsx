import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ExternalLink, Calendar, Clock, User, Quote, Maximize2 } from "lucide-react";
import { PortfolioItem } from "@/data/portfolioData";
import { motion } from "framer-motion";

interface ProjectDetailModalProps {
  project: PortfolioItem | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailModal = ({ project, isOpen, onClose }: ProjectDetailModalProps) => {
  const [selectedImage, setSelectedImage] = useState<{ url: string; dimensions: { width: number; height: number } | null; index: number } | null>(null);
  const [imageDimensions, setImageDimensions] = useState<Map<number, { width: number; height: number }>>(new Map());

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>, index: number) => {
    const img = e.currentTarget;
    const dims = { width: img.naturalWidth, height: img.naturalHeight };
    setImageDimensions(prev => new Map(prev).set(index, dims));
  };

  const handleImageClick = (url: string, index: number) => {
    setSelectedImage({ url, dimensions: imageDimensions.get(index) || null, index });
  };

  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold mb-2">{project.title}</DialogTitle>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </DialogHeader>

        <div className="space-y-8">
          {/* Image Gallery */}
          <div className="relative">
            <Carousel className="w-full">
              <CarouselContent>
                {project.images.map((image, index) => (
                  <CarouselItem key={index}>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="relative aspect-video overflow-hidden rounded-lg group cursor-pointer bg-muted"
                      onClick={() => handleImageClick(image, index)}
                    >
                      <img
                        src={image}
                        alt={`${project.title} - Image ${index + 1}`}
                        className="w-full h-full object-contain"
                        onLoad={(e) => handleImageLoad(e, index)}
                      />
                      {imageDimensions.get(index) && (
                        <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                          {imageDimensions.get(index)!.width} × {imageDimensions.get(index)!.height}
                        </div>
                      )}
                      <div className="absolute bottom-3 right-3 bg-black/70 text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-4 w-4" />
                      </div>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {project.images.length > 1 && (
                <>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </>
              )}
            </Carousel>
          </div>

          {/* Project Info */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-3">Project Overview</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.fullDescription}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-primary" />
                  <span className="font-medium">Client:</span>
                  <span className="text-muted-foreground">{project.client}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="font-medium">Year:</span>
                  <span className="text-muted-foreground">{project.year}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="font-medium">Duration:</span>
                  <span className="text-muted-foreground">{project.duration}</span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-medium mb-2">Tools Used</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <Badge key={tool} variant="outline" className="text-xs">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>

              {(project.liveUrl || project.caseStudyUrl) && (
                <div className="mt-6 flex gap-3">
                  {project.liveUrl && (
                    <Button variant="default" size="sm" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Live
                      </a>
                    </Button>
                  )}
                  {project.caseStudyUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.caseStudyUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Case Study
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>

            <div>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2 text-primary">Challenge</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 text-primary">Solution</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 text-primary">Results</h4>
                  <ul className="space-y-2">
                    {project.results.map((result, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                {project.testimonial && (
                  <div className="bg-muted/50 rounded-lg p-4 border">
                    <Quote className="w-5 h-5 text-primary mb-2" />
                    <blockquote className="text-sm italic text-muted-foreground mb-3">
                      "{project.testimonial.text}"
                    </blockquote>
                    <div className="text-xs">
                      <div className="font-medium">{project.testimonial.author}</div>
                      <div className="text-muted-foreground">{project.testimonial.position}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>

      {/* Full-size image preview modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-2">
          {selectedImage && (
            <div className="relative flex items-center justify-center">
              <img
                src={selectedImage.url}
                alt={`${project.title} - Full size`}
                className="max-w-full max-h-[90vh] object-contain"
              />
              {selectedImage.dimensions && (
                <div className="absolute top-4 left-4 bg-black/70 text-white text-sm px-3 py-1.5 rounded">
                  {selectedImage.dimensions.width} × {selectedImage.dimensions.height} px
                  <span className="ml-2 text-xs opacity-70">Image {selectedImage.index + 1} of {project.images.length}</span>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Dialog>
  );
};

export default ProjectDetailModal;