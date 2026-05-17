import { ArrowPathIcon } from "@heroicons/react/24/outline"
import { cn } from "@/lib/utils"

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg";
}

export function Spinner({ className, size = "md", ...props }: SpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };
  return (
    <div className={cn("flex justify-center items-center", className)} {...props}>
      <ArrowPathIcon className={cn("animate-spin text-primary", sizeClasses[size])} />
    </div>
  )
}
