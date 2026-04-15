export default function Toast({ message }) {
  if (!message) return null
  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-3xl border border-slate-200 bg-slate-950 px-5 py-4 text-sm text-white shadow-xl shadow-slate-900/10 sm:right-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-100">
          ✓
        </span>
        <div>
          <p className="font-medium">{message}</p>
        </div>
      </div>
    </div>
  )
}
