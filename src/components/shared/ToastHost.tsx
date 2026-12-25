import { X } from 'lucide-react';
import { useTravelStore } from '@/src/stores/useTravelStore';

export function ToastHost() {
  const { toasts, dismissToast } = useTravelStore();
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm font-medium shadow-lg transition-transform ${
            toast.kind === 'error'
              ? 'bg-[#7F1D1D] border-[#991B1B] text-white'
              : toast.kind === 'success'
              ? 'bg-[#123B5D] border-[#C8A45D]/40 text-white'
              : 'bg-white dark:bg-[#142235] border-[#123B5D]/15 dark:border-white/15 text-[#172B3A] dark:text-[#F5F7FA]'
          }`}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss"
            className="opacity-70 hover:opacity-100 shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
