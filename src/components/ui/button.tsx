import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",
  {
    variants: {
      variant: {
        default:
          "bg-white text-[#070B14] shadow-[0_14px_42px_rgba(255,255,255,0.18)] hover:-translate-y-0.5 hover:bg-white/92",
        primary:
          "bg-[linear-gradient(135deg,#6D5DFC,#00D4FF)] text-white shadow-violet hover:-translate-y-0.5 hover:shadow-[0_24px_80px_rgba(0,212,255,0.23)]",
        secondary:
          "border border-white/10 bg-white/[0.06] text-white backdrop-blur hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/[0.09]",
        ghost: "text-white/78 hover:bg-white/[0.06] hover:text-white",
        link: "h-auto rounded-none p-0 text-cyan-200 underline-offset-4 hover:text-white hover:underline"
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 min-h-12 px-7 text-base",
        icon: "size-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
