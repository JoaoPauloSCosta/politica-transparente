"use client";

import * as React from "react"
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/24/outline"
import { cn } from "@/lib/utils"

export interface Politico {
  id: string;
  name: string;
  role: string;
  state: string;
  avatarUrl: string;
}

interface ComboboxPoliticoProps {
  options: Politico[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export function ComboboxPolitico({ options, value, onChange, placeholder = "Selecione um político..." }: ComboboxPoliticoProps) {
  const [open, setOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const selected = options.find(opt => opt.id === value);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full h-10 px-3 py-2 bg-white border border-input rounded-md text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        <span className="truncate">{selected ? selected.name : placeholder}</span>
        <ChevronDownIcon className="h-4 w-4 text-muted-foreground opacity-50" />
      </button>

      {open && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-md shadow-md max-h-60 overflow-auto">
          {options.map((option) => (
            <div
              key={option.id}
              onClick={() => {
                onChange?.(option.id);
                setOpen(false);
              }}
              className={cn(
                "flex items-center gap-3 px-3 py-2 cursor-pointer transition-colors",
                value === option.id ? "bg-blue-50" : "hover:bg-slate-50"
              )}
            >
              <img src={option.avatarUrl} alt={option.name} className="h-8 w-8 rounded-full object-cover bg-slate-100" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{option.name}</p>
                <p className="text-xs text-slate-500 truncate">{option.role} - {option.state}</p>
              </div>
              {value === option.id && (
                <CheckIcon className="h-5 w-5 text-blue-600 shrink-0" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
