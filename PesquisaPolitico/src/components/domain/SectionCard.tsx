import { cn } from "@/lib/utils"

export function SectionCard({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6", className)} {...props}>
      {children}
    </div>
  )
}
