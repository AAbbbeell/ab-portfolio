import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

const HeroButton = ({ children, onClick, variant = "primary", className }: HeroButtonProps) => {
  if (variant === "secondary") {
    return (
      <Button
        onClick={onClick}
        variant="outline"
        size="lg"
        className={cn(
          "border-foreground text-foreground hover:bg-foreground/10 smooth-transition",
          className
        )}
      >
        {children}
      </Button>
    );
  }

  return (
    <Button
      onClick={onClick}
      size="lg"
      className={cn(
        "bg-foreground text-background hover:bg-foreground/90 smooth-transition",
        className
      )}
    >
      {children}
    </Button>
  );
};

export { HeroButton };