import { cn } from "@/lib/utils"

export function SkeletonCard({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col gap-3 bg-white p-4 rounded-2xl border border-slate-100", className)} {...props}>
      <div className="flex gap-3 items-center">
        <div className="h-12 w-12 rounded-full bg-slate-200 animate-pulse" />
        <div className="space-y-2 flex-1">
          <div className="h-4 w-3/4 bg-slate-200 rounded animate-pulse" />
          <div className="h-3 w-1/2 bg-slate-200 rounded animate-pulse" />
        </div>
      </div>
    </div>
  )
}

export function SkeletonPerfil({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-6 w-full max-w-4xl mx-auto mt-8", className)} {...props}>
      {/* Header Profile */}
      <div className="flex items-center gap-6">
        <div className="h-32 w-32 rounded-full bg-slate-200 animate-pulse shrink-0" />
        <div className="space-y-4 flex-1">
          <div className="h-8 w-1/3 bg-slate-200 rounded animate-pulse" />
          <div className="h-4 w-1/4 bg-slate-200 rounded animate-pulse" />
          <div className="flex gap-2">
            <div className="h-6 w-20 bg-slate-200 rounded-full animate-pulse" />
            <div className="h-6 w-20 bg-slate-200 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <div className="h-40 bg-slate-200 rounded-2xl animate-pulse" />
          <div className="h-64 bg-slate-200 rounded-2xl animate-pulse" />
        </div>
        <div className="space-y-4">
          <div className="h-32 bg-slate-200 rounded-2xl animate-pulse" />
          <div className="h-48 bg-slate-200 rounded-2xl animate-pulse" />
        </div>
      </div>
    </div>
  )
}
