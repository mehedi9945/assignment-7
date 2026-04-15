import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useFriends } from '../context/FriendsContext.jsx'

const palette = ['#6366f1', '#f59e0b', '#ef4444']

export default function Stats() {
  const { timeline } = useFriends()

  const counts = timeline.reduce(
    (acc, item) => {
      acc[item.type] += 1
      return acc
    },
    { call: 0, text: 0, video: 0 },
  )

  const chartData = [
    { name: 'Call', value: counts.call },
    { name: 'Text', value: counts.text },
    { name: 'Video', value: counts.video },
  ]

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Friendship Analytics</p>
        <h1 className="mt-3 text-4xl font-semibold text-slate-900">Interaction breakdown</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Chart</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900">Calls, texts, and videos</h2>
            </div>
            <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Total {timeline.length}</div>
          </div>
          <div className="mt-8 h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={72} outerRadius={110} paddingAngle={4}>
                  {chartData.map((entry, index) => (
                    <Cell key={entry.name} fill={palette[index]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} entries`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="space-y-5 rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
          <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Latest totals</p>
            <div className="mt-5 space-y-4">
              {chartData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between gap-3 rounded-3xl bg-white px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl" style={{ backgroundColor: `${palette[index]}20`, color: palette[index] }}>
                      {item.name[0]}
                    </span>
                    <div>
                      <p className="text-sm text-slate-500">{item.name}</p>
                      <p className="text-lg font-semibold text-slate-900">{item.value}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Insights</p>
            <p className="mt-4 text-slate-700">Use the chart to spot which relationships need more check-ins, then open a friend card and log a call, text, or video.</p>
          </div>
        </section>
      </div>
    </main>
  )
}
