export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold text-slate-900">Friendship Circle</p>
          <p className="text-sm">Track contacts, timeline events, and friendship goals.</p>
        </div>
        <p className="text-sm">Built with React, Tailwind, DaisyUI, and Recharts.</p>
      </div>
    </footer>
  )
}
