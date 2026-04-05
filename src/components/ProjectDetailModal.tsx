import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ExternalLink, Calendar, Clock, User, Quote, Maximize2, Sparkles } from "lucide-react";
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
      <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto rounded-2xl border border-border/70 bg-background p-0 sm:rounded-3xl">
        <DialogHeader className="border-b border-border/60 bg-card/60 p-4 sm:p-6 md:p-8">
          <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:px-3 sm:text-xs sm:tracking-[0.18em]">
            <Sparkles className="h-3.5 w-3.5" />
            Project Breakdown
          </div>

          <DialogTitle className="mb-3 text-2xl font-semibold leading-tight sm:text-3xl md:text-4xl">{project.title}</DialogTitle>
          <div className="mb-1 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="rounded-full border-border/70 bg-background/80 text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground md:text-base">{project.description}</p>
        </DialogHeader>

        <div className="space-y-6 p-4 sm:space-y-8 sm:p-6 md:p-8">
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
                      className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-xl border border-border/70 bg-muted sm:rounded-2xl"
                      onClick={() => handleImageClick(image, index)}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                      <img
                        src={image}
                        alt={`${project.title} - Image ${index + 1}`}
                        className="h-full w-full object-contain"
                        onLoad={(e) => handleImageLoad(e, index)}
                      />
                      {imageDimensions.get(index) && (
                        <div className="absolute left-2 top-2 rounded-full border border-white/20 bg-black/60 px-2 py-0.5 text-[10px] text-white backdrop-blur-sm sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-xs">
                          {imageDimensions.get(index)!.width} × {imageDimensions.get(index)!.height}
                        </div>
                      )}
                      <div className="absolute bottom-2 right-2 rounded-full border border-white/20 bg-black/60 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 sm:bottom-3 sm:right-3 sm:p-2">
                        <Maximize2 className="h-4 w-4" />
                      </div>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {project.images.length > 1 && (
                <>
                  <CarouselPrevious className="left-2 border-border/70 bg-background/90 sm:left-3" />
                  <CarouselNext className="right-2 border-border/70 bg-background/90 sm:right-3" />
                </>
              )}
            </Carousel>
          </div>

          {/* Project Info */}
          <div className="grid gap-5 sm:gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-2xl border border-border/60 bg-card/60 p-4 sm:p-6">
              <h3 className="mb-3 text-xl font-semibold">Project Overview</h3>
              <p className="mb-6 leading-relaxed text-muted-foreground">
                {project.fullDescription}
              </p>

              <div className="space-y-3 rounded-xl border border-border/60 bg-background/70 p-4">
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-primary" />
                  <span className="font-medium">Client:</span>
                  <span className="text-muted-foreground">{project.client}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span className="font-medium">Year:</span>
                  <span className="text-muted-foreground">{project.year}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="font-medium">Duration:</span>
                  <span className="text-muted-foreground">{project.duration}</span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="mb-2 font-medium">Tools Used</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <Badge key={tool} variant="outline" className="rounded-full border-border/70 bg-background/80 text-xs">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>

              {(project.liveUrl || project.caseStudyUrl) && (
                <div className="mt-6 flex gap-3">
                  {project.liveUrl && (
                    <Button variant="default" size="sm" className="rounded-full" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Live
                      </a>
                    </Button>
                  )}
                  {project.caseStudyUrl && (
                    <Button variant="outline" size="sm" className="rounded-full" asChild>
                      <a href={project.caseStudyUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Case Study
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-border/60 bg-card/60 p-4 sm:p-6">
              <div className="space-y-6">
                <div className="rounded-xl border border-border/60 bg-background/70 p-4">
                  <h4 className="mb-2 font-semibold text-primary">Challenge</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div className="rounded-xl border border-border/60 bg-background/70 p-4">
                  <h4 className="mb-2 font-semibold text-primary">Solution</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                <div className="rounded-xl border border-border/60 bg-background/70 p-4">
                  <h4 className="mb-2 font-semibold text-primary">Results</h4>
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
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <Quote className="mb-2 h-5 w-5 text-primary" />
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
        <DialogContent className="max-h-[95vh] max-w-[95vw] rounded-2xl border border-border/70 bg-background p-1.5 sm:p-2">
          {selectedImage && (
            <div className="relative flex items-center justify-center">
              <img
                src={selectedImage.url}
                alt={`${project.title} - Full size`}
                className="max-w-full max-h-[90vh] object-contain"
              />
              {selectedImage.dimensions && (
                <div className="absolute left-2 top-2 rounded-full border border-white/20 bg-black/70 px-2 py-1 text-[10px] text-white sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-sm">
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