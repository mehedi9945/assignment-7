export default function Loader() {
  return (
    <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-12 shadow-soft">
      <div className="flex flex-col items-center gap-3 text-slate-700">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-indigo-300 border-t-indigo-600" />
        <p className="text-base font-medium">Loading friends...</p>
        <p className="text-sm text-slate-500">Hold tight while we load your connections.</p>
      </div>
    </div>
  )
}
