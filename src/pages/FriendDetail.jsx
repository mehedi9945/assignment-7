import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useFriends } from '../context/FriendsContext.jsx'
import Loader from '../components/Loader.jsx'
import NotFound from './NotFound.jsx'

const statusStyles = {
  overdue: 'bg-rose-100 text-rose-700',
  'almost due': 'bg-amber-100 text-amber-700',
  'on-track': 'bg-emerald-100 text-emerald-700',
}

const quickActions = [
  { label: 'Call', type: 'call', icon: '📞' },
  { label: 'Text', type: 'text', icon: '💬' },
  { label: 'Video', type: 'video', icon: '🎥' },
]

function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function FriendDetail() {
  const { id } = useParams()
  const { friends, loading, addTimelineEntry } = useFriends()
  const friend = useMemo(() => friends.find((item) => String(item.id) === String(id)), [friends, id])

  if (loading) {
    return <Loader />
  }

  if (!friend) {
    return <NotFound />
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Friend details</p>
          <h1 className="text-4xl font-semibold text-slate-900">{friend.name}</h1>
        </div>
        <p className="text-sm text-slate-500">Status updates and actions for your relationship goals.</p>
      </div>

      <div className="grid gap-8 xl:grid-cols-[360px_1fr]">
        <section className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
          <div className="flex items-center gap-5">
            <img src={friend.picture} alt={friend.name} className="h-24 w-24 rounded-3xl object-cover shadow" />
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Profile</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">{friend.name}</h2>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${statusStyles[friend.status]}`}>
              {friend.status}
            </span>
            {friend.tags.map((tag) => (
              <span key={tag} className="inline-flex rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600">
            <div>
              <p className="text-slate-500">Bio</p>
              <p className="mt-2 text-slate-700">{friend.bio}</p>
            </div>
            <div>
              <p className="text-slate-500">Email</p>
              <p className="mt-2 font-medium text-slate-900">{friend.email}</p>
            </div>
          </div>
          <div className="mt-8 grid gap-3">
            <button className="rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">⏰ Snooze 2 Weeks</button>
            <button className="rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300">📦 Archive</button>
            <button className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100">🗑️ Delete</button>
          </div>
        </section>

        <section className="space-y-6">
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Stats</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Days Since Contact</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{friend.days_since_contact}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Goal</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{friend.goal} days</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Next Due Date</p>
                <p className="mt-3 text-xl font-semibold text-slate-900">{formatDate(friend.next_due_date)}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Relationship Goal</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-900">Contact every {friend.goal} days</h2>
              </div>
              <button className="rounded-3xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">Edit</button>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <div className="mb-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Quick Check-In</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900">Log a call, text, or video.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {quickActions.map((action) => (
                <button
                  key={action.type}
                  type="button"
                  onClick={() => addTimelineEntry({ friendId: friend.id, friendName: friend.name, type: action.type })}
                  className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-900 transition hover:border-slate-300 hover:bg-slate-100"
                >
                  <div className="mb-2 text-2xl">{action.icon}</div>
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
