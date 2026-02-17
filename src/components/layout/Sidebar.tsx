import { cn } from '../../lib/utils'

const navItems = [
  { name: 'Matches', href: '#', active: true },
  { name: 'Candidates', href: '#', active: false },
  { name: 'Companies', href: '#', active: false },
  { name: 'Settings', href: '#', active: false },
]

export function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 flex flex-col h-full">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-white">TalentMatch</span>
        </div>
      </div>

      <nav className="flex-1 px-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className={cn(
                  'block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  item.active
                    ? 'bg-slate-700/50 text-white'
                    : 'text-slate-400 hover:text-slate-300 cursor-not-allowed'
                )}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <p className="text-xs text-slate-500">v1.0 — Challenge</p>
      </div>
    </aside>
  )
}
