import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center hover:cursor-pointer gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-[rgba(255, 255, 255, 0.32)] rounded-[58px] text-white bg-transparent shadow-sm hover:text-white",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        purpleGradient: `bg-[#9747FF] rounded-full max-w-[236px] w-full justify-start text-white text-base border-t-[1.5px] border-white/30 overflow-clip
        relative after:content-[""] after:absolute after:w-[450px] after:h-[58px] after:left-1/2 after:-translate-x-1/2 after:bottom-[-56px] after:rounded-[450px]
        hover:opacity-80 after:hover:opacity-80 transition-all duration-300 ease-in-out
        data-[active-route="false"]:after:opacity-0
        data-[active-route="true"]:after:opacity-100
        data-[active-route="false"]:bg-transparent data-[active-route="false"]:text-[#7F7F7F]
        after:bg-white/70 after:blur-[19px] after:mix-blend-plus-lighter
        shadow-[0px_0px_40px_0px_rgba(151,_71,_255,_0.40)]
        `,
        blackGradient: `bg-black rounded-full max-w-[236px] w-full justify-start text-white text-base border-t-[1.5px] border-white/30 overflow-clip
        relative after:content-[""] after:absolute after:w-[450px] after:h-[58px] after:left-1/2 after:-translate-x-1/2 after:bottom-[-56px] after:rounded-[450px]
        hover:opacity-80 after:hover:opacity-80 transition-all duration-300 ease-in-out
        data-[active-route="false"]:after:opacity-0
        data-[active-route="true"]:after:opacity-100
        data-[active-route="false"]:bg-transparent data-[active-route="false"]:text-[#7F7F7F]
        after:bg-white/70 after:blur-[19px] after:mix-blend-plus-lighter`,
        transparent:
          "bg-transparent text-white shadow-sm border-white/30 rounded-full w-fit text-xs border hover:bg-accent hover:text-accent-foreground hover:shadow-[23.127px_5.139px_23.984px_0px_rgba(151,_71,_255,_0.10)_inset,_0px_3.426px_15.418px_0px_rgba(188,_188,_188,_0.14)_inset] hover:text-white hover:bg-[rgba(255,_255,_255,_0.13)]",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
        modal: "py-5 px-7 text-xs h-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
