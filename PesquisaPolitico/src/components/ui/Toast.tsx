"use client";

import * as React from "react"
import { cn } from "@/lib/utils"
import { CheckCircleIcon, XCircleIcon, InformationCircleIcon, ExclamationTriangleIcon, XMarkIcon } from "@heroicons/react/24/outline"

export type ToastType = "success" | "error" | "info" | "warning";

export interface ToastProps {
  id: string;
  title: string;
  description?: string;
  type?: ToastType;
  onClose: (id: string) => void;
}

const icons = {
  success: <CheckCircleIcon className="h-6 w-6 text-emerald-500" />,
  error: <XCircleIcon className="h-6 w-6 text-destructive" />,
  warning: <ExclamationTriangleIcon className="h-6 w-6 text-amber-500" />,
  info: <InformationCircleIcon className="h-6 w-6 text-blue-500" />
}

export function Toast({ id, title, description, type = "info", onClose }: ToastProps) {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 5000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  return (
    <div className="pointer-events-auto flex w-full max-w-md rounded-xl bg-white shadow-lg ring-1 ring-black/5 overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="p-4 flex items-start w-full">
        <div className="flex-shrink-0">
          {icons[type]}
        </div>
        <div className="ml-3 w-0 flex-1 pt-0.5">
          <p className="text-sm font-medium text-slate-900">{title}</p>
          {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
        </div>
        <div className="ml-4 flex flex-shrink-0">
          <button
            type="button"
            className="inline-flex rounded-md bg-white text-slate-400 hover:text-slate-500 focus:outline-none"
            onClick={() => onClose(id)}
          >
            <span className="sr-only">Fechar</span>
            <XMarkIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

// Para um uso global, seria necessário um ToastProvider gerindo um array de toasts
// Aqui entregamos o componente visual isolado base.
export function ToastContainer({ toasts, onClose }: { toasts: Omit<ToastProps, 'onClose'>[], onClose: (id:string)=>void }) {
  return (
    <div
      aria-live="assertive"
      className="pointer-events-none fixed inset-0 flex px-4 py-6 items-end sm:items-start sm:p-6 z-[100] flex-col gap-2"
    >
      <div className="flex w-full flex-col items-center space-y-4 sm:items-end">
        {toasts.map(t => (
          <Toast key={t.id} {...t} onClose={onClose} />
        ))}
      </div>
    </div>
  )
}
