import Link from "next/link";
import { memo } from "react";
import { cn } from "@/lib/utils";

interface ActionButtonProps {
  icon: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "outline" | "solid";
  disabled?: boolean;
  href?: string;
}

export const ActionButton = memo(function ActionButton({
  icon,
  children,
  onClick,
  variant = "outline",
  disabled = false,
  href,
}: ActionButtonProps) {
  const baseClasses =
    "z-10 p-3 rounded-full h-auto w-full flex items-center justify-center gap-2 transition-all duration-200 text-sm sm:text-base font-medium";

  const variantClasses = {
    outline:
      "border border-white/40 hover:border-white hover:bg-white/10 active:bg-white/20",
    solid:
      "bg-gradient-to-r from-purple-600 to-purple-800 hover:opacity-90 active:opacity-100 shadow-md",
  };

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    disabled && "opacity-50 cursor-not-allowed pointer-events-none",
  );

  if (href) {
    return (
      <Link href={href} target="_blank" className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} onClick={onClick} disabled={disabled}>
      {icon}
      {children}
    </button>
  );
});
