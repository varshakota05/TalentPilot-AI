import React from 'react';
import { ToastMessage } from '../types';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';
        const isWarning = toast.type === 'warning';

        return (
          <div
            key={toast.id}
            role="alert"
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl p-4 shadow-xl border backdrop-blur-md transition-all animate-in slide-in-from-bottom-5 duration-300 ${
              isSuccess
                ? 'bg-emerald-900/90 text-white border-emerald-700 dark:bg-emerald-950/95'
                : isError
                ? 'bg-red-900/90 text-white border-red-700 dark:bg-red-950/95'
                : isWarning
                ? 'bg-amber-900/90 text-white border-amber-700 dark:bg-amber-950/95'
                : 'bg-slate-900/90 text-white border-slate-700 dark:bg-slate-950/95'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {isSuccess && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
              {isError && <XCircle className="h-5 w-5 text-red-400" />}
              {isWarning && <AlertCircle className="h-5 w-5 text-amber-400" />}
              {!isSuccess && !isError && !isWarning && <Info className="h-5 w-5 text-blue-400" />}
            </div>

            <div className="flex-1 text-xs">
              <h4 className="font-bold text-sm leading-snug">{toast.title}</h4>
              <p className="mt-0.5 opacity-90 leading-relaxed">{toast.message}</p>
            </div>

            <button
              onClick={() => onDismiss(toast.id)}
              className="shrink-0 rounded-lg p-1 text-white/70 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-1 focus:ring-white"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
