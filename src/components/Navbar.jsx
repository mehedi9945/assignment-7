import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Home', path: '/', icon: 'home' },
  { label: 'Timeline', path: '/timeline', icon: 'timeline' },
  { label: 'Stats', path: '/stats', icon: 'chart' },
]

function Icon({ name }) {
  switch (name) {
    case 'home':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10.5Z" />
          <path d="M9 21V12h6v9" />
        </svg>
      )
    case 'timeline':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 12h4l3 5 4-10 3 5h4" />
          <path d="M4 19h16" />
        </svg>
      )
    case 'chart':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 20v-8" />
          <path d="M10 20V6" />
          <path d="M16 20v-4" />
          <path d="M22 20V12" />
        </svg>
      )
    default:
      return null
  }
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937]">Keen<span className="text-2xl font-bold text-[#244D3F]">Keeper</span></h1>
          </div>
        </div>
        <nav className="flex items-center gap-3">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`
              }
            >
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
