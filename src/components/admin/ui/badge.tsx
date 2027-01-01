import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-admin-ring focus:ring-offset-1",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-admin-primary text-admin-primary-foreground",
        secondary:
          "border-admin-border bg-admin-secondary text-admin-secondary-foreground",
        destructive:
          "border-red-200 bg-red-50 text-red-700",
        success:
          "border-emerald-200 bg-emerald-50 text-emerald-700",
        warning:
          "border-amber-200 bg-amber-50 text-amber-700",
        violet:
          "border-violet-200 bg-violet-50 text-violet-700",
        outline:
          "border-admin-border text-admin-foreground bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
