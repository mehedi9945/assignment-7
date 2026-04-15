import { Link } from 'react-router-dom'
import { useFriends } from '../context/FriendsContext.jsx'
import FriendCard from '../components/FriendCard.jsx'
import Loader from '../components/Loader.jsx'

const summaryTiles = [
  { label: 'Active Friends', key: 'total', bg: 'bg-indigo-600', icon: '👥' },
  { label: 'On track', key: 'on-track', bg: 'bg-emerald-500', icon: '✅' },
  { label: 'Almost due', key: 'almost due', bg: 'bg-amber-500', icon: '⏳' },
  { label: 'Overdue', key: 'overdue', bg: 'bg-rose-500', icon: '⚠️' },
]

export default function Home() {
  const { friends, loading } = useFriends()
  const counts = friends.reduce(
    (acc, friend) => {
      acc.total += 1
      acc[friend.status] += 1
      return acc
    },
    { total: 0, overdue: 0, 'almost due': 0, 'on-track': 0 },
  )

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6">
      <section className="rounded-[32px] bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 px-8 py-16 text-center text-white shadow-soft md:px-12">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-slate-300">Keep your friendships strong</p>
        <h1 className="mx-auto max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">Stay connected, plan better, and see your friendship health at a glance.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          Create routines, log calls, and make sure no one gets left behind with a polished home dashboard.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/friend/1"
            className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-slate-950/10 transition hover:-translate-y-0.5"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500 text-sm text-white">+</span>
            Add a Friend
          </Link>
          <Link
            to="/timeline"
            className="text-sm font-semibold text-white/90 transition hover:text-white"
          >
            View Timeline ↗
          </Link>
        </div>
      </section>

      <section className="mt-10 grid gap-4 xl:grid-cols-4">
        {summaryTiles.map((tile) => (
          <div key={tile.key} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
            <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${tile.bg} text-white shadow-lg`}>
              <span className="text-xl">{tile.icon}</span>
            </div>
            <p className="mt-5 text-sm uppercase tracking-[0.3em] text-slate-500">{tile.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{counts[tile.key]}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Your Friends</p>
            <h2 className="text-3xl font-semibold text-slate-900">Friend list</h2>
          </div>
          <p className="text-sm text-slate-500">Tap a card to view details and timeline actions.</p>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {friends.map((friend) => (
              <FriendCard key={friend.id} friend={friend} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
