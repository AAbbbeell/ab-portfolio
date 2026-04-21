import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./liquid-button.module.css";

export interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

const LiquidButton = React.forwardRef<HTMLButtonElement, LiquidButtonProps>(
  ({ className, label = "Liquid Fill", children, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(styles.btn, styles.liquid, className)}
        {...props}
      >
        <span>{children ?? label}</span>
      </button>
    );
  },
);

LiquidButton.displayName = "LiquidButton";

export default LiquidButton;
