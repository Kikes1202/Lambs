import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        delivered: "bg-green-500/15 text-green-400",
        shipped: "bg-blue-500/15 text-blue-400",
        processing: "bg-amber-500/15 text-amber-400",
        cancelled: "bg-red-500/15 text-red-400",
        pending: "bg-gray-500/15 text-gray-400",
        refunded: "bg-purple-500/15 text-purple-400",
      },
    },
    defaultVariants: { variant: "pending" },
  }
);

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  className?: string;
  children: React.ReactNode;
}

export function Badge({ className, variant, children }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)}>{children}</span>
  );
}
