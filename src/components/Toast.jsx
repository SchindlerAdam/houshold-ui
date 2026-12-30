import { CheckCircle2, AlertCircle, X } from 'lucide-react'

export default function Toast({ toast, onClose }) {
  if (!toast) return null
  const isError = toast.type === 'error'

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 sm:max-w-sm">
      <div
        className={`flex items-start gap-3 rounded-2xl border p-4 shadow-2xl backdrop-blur-md ${
          isError
            ? 'border-rose-500/40 bg-rose-950/90 text-rose-100'
            : 'border-emerald-500/40 bg-emerald-950/90 text-emerald-100'
        }`}
      >
        {isError ? (
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
        ) : (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
        )}
        <p className="flex-1 text-sm leading-snug">{toast.message}</p>
        <button
          onClick={onClose}
          aria-label="Bezárás"
          className="rounded-lg p-0.5 opacity-70 hover:opacity-100 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}