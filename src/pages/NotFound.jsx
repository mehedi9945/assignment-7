import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-20 text-center sm:px-6">
      <div className="inline-flex w-full max-w-xl flex-col items-center gap-6 rounded-[32px] border border-slate-200 bg-white p-12 shadow-soft">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">404 error</p>
        <h1 className="text-5xl font-semibold text-slate-900">Page not found</h1>
        <p className="max-w-md text-base leading-7 text-slate-600">The route you are looking for does not exist. Use the navigation above to return home or check the timeline.</p>
        <Link to="/" className="rounded-3xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
          Go back home
        </Link>
      </div>
    </main>
  )
}
