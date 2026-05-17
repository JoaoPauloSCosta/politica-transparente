"use client";

import * as React from "react"
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

export interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, onSearch, ...props }, ref) => {
    const [query, setQuery] = React.useState("");

    const handleSearch = () => {
      if (onSearch) onSearch(query);
    }

    return (
      <div className={cn("relative flex items-center w-full max-w-3xl bg-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-2 pl-6", className)}>
        <MagnifyingGlassIcon className="h-6 w-6 text-slate-400 mr-3" />
        <input
          ref={ref}
          type="text"
          className="flex-1 bg-transparent border-none outline-none text-slate-800 placeholder:text-slate-400 h-12 text-lg"
          placeholder="Digite o nome do político..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          {...props}
        />
        <Button 
          onClick={handleSearch}
          className="rounded-full px-8 h-12 text-base font-semibold bg-[#1a1f33] hover:bg-[#1a1f33]/90 ml-2"
        >
          Buscar
        </Button>
      </div>
    )
  }
)
SearchInput.displayName = "SearchInput"
