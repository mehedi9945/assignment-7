import { useMemo, useState } from 'react'
import { useFriends } from '../context/FriendsContext.jsx'

const filterOptions = [
  { value: 'all', label: 'All' },
  { value: 'call', label: 'Call' },
  { value: 'text', label: 'Text' },
  { value: 'video', label: 'Video' },
]

const iconMap = {
  call: '📞',
  text: '💬',
  video: '🎥',
}

const typeLabel = {
  call: 'Call',
  text: 'Text',
  video: 'Video',
}

function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function Timeline() {
  const { timeline } = useFriends()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const entries = useMemo(() => {
    return timeline
      .filter((item) => (filter === 'all' ? true : item.type === filter))
      .filter(
        (item) =>
          item.title.toLowerCase().includes(search.toLowerCase()) ||
          item.friendName.toLowerCase().includes(search.toLowerCase()),
      )
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [filter, search, timeline])

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Timeline</p>
          <h1 className="text-4xl font-semibold text-slate-900">Interaction history</h1>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name or type"
            className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 sm:w-80"
          />
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 sm:w-52"
          >
            {filterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-[32px] border border-slate-200 bg-white p-12 text-center text-slate-600 shadow-soft">
          <p className="text-xl font-semibold text-slate-900">No timeline entries found.</p>
          <p className="mt-3 text-sm">Try adjusting the filter or adding a check-in from a friend profile.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => (
            <article key={entry.id} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-xl">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-2xl">
                    {iconMap[entry.type]}
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{typeLabel[entry.type]}</p>
                    <h2 className="mt-2 text-xl font-semibold text-slate-900">{entry.title}</h2>
                  </div>
                </div>
                <div className="rounded-3xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                  {formatDate(entry.date)}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
