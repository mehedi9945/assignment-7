import { useNavigate } from 'react-router-dom'

const statusClasses = {
  overdue: 'bg-rose-100 text-rose-700',
  'almost due': 'bg-amber-100 text-amber-700',
  'on-track': 'bg-emerald-100 text-emerald-700',
}

export default function FriendCard({ friend }) {
  const navigate = useNavigate()
  return (
    <button
      type="button"
      onClick={() => navigate(`/friend/${friend.id}`)}
      className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 text-left shadow-soft transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="flex items-center gap-4">
        <img src={friend.picture} alt={friend.name} className="h-16 w-16 rounded-3xl object-cover" />
        <div>
          <p className="text-sm text-slate-500">{friend.tags.join(' • ')}</p>
          <h3 className="mt-2 text-lg font-semibold text-slate-900">{friend.name}</h3>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
          {friend.days_since_contact} days ago
        </span>
        <span className={`inline-flex items-center rounded-full px-3 py-2 text-sm font-semibold ${statusClasses[friend.status]}`}>
          {friend.status}
        </span>
      </div>
    </button>
  )
}
