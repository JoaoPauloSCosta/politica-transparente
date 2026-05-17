import { ChevronRightIcon } from "@heroicons/react/24/outline"
import { cn } from "@/lib/utils"

export interface CardPoliticoRecenteProps extends React.HTMLAttributes<HTMLDivElement> {
  avatarUrl: string;
  name: string;
  role: string;
  state: string;
}

export function CardPoliticoRecente({ avatarUrl, name, role, state, className, ...props }: CardPoliticoRecenteProps) {
  return (
    <div 
      className={cn("flex items-center gap-4 bg-white p-2 pr-4 rounded-full shadow-[0_2px_10px_rgb(0,0,0,0.04)] border border-slate-100 cursor-pointer hover:shadow-[0_4px_14px_rgb(0,0,0,0.08)] transition-all", className)}
      {...props}
    >
      <img src={avatarUrl} alt={name} className="h-10 w-10 rounded-full object-cover bg-slate-100" />
      <div className="flex-1 min-w-0 pr-2">
        <h4 className="text-sm font-semibold text-slate-900 truncate leading-tight">{name}</h4>
        <p className="text-xs text-slate-500 truncate mt-0.5">{role} &bull; {state}</p>
      </div>
      <div className="h-6 w-6 bg-slate-50 rounded-full flex items-center justify-center shrink-0">
        <ChevronRightIcon className="h-3 w-3 text-slate-400" />
      </div>
    </div>
  )
}
