import { LayoutDashboard, ArrowLeftRight, Lightbulb, Sun, Moon } from 'lucide-react'
import { useApp } from '../context/AppContext'

const TABS = [
  { id: 'overview',     label: 'Overview',     Icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', Icon: ArrowLeftRight  },
  { id: 'insights',     label: 'Insights',     Icon: Lightbulb       },
]

export function Topbar() {
  const { activeTab, setActiveTab, role, setRole, isDark, toggleTheme } = useApp()

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-[#1e222d] border-b border-gray-200 dark:border-[#2a2e39]">
      <div className="max-w-6xl mx-auto px-4 flex items-center h-12">

        {/* Logo */}
        <span className="text-md font-semibold text-gray-900 dark:text-white mr-6 flex-shrink-0">
          Finance<span className="text-blue-500">.</span>
        </span>

        {/* Tabs */}
        <nav className="flex items-stretch h-full flex-1 overflow-x-auto overflow-hidden ">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-4 text-xs font-medium flex-shrink-0 border-b-2 transition-colors cursor-pointer ${
                activeTab === id
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </nav>

        {/* Right side controls */}
        <div className="flex items-center gap-3 flex-shrink-0">

          {/* Role selector */}
          <select
            value={role}
            onChange={e => setRole(e.target.value)}
            className="text-xs px-2 py-1 rounded-lg border border-gray-200 dark:border-[#2a2e39] bg-white dark:bg-[#131722] text-gray-600 dark:text-gray-300 focus:outline-none cursor-pointer"
          >
            <option value="admin"> 👑 Admin</option>
            <option value="viewer"> 👁️ Viewer</option>
          </select>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#2a2e39] transition-colors cursor-pointer"
            title="Toggle theme"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

        </div>
      </div>

      {/* Viewer mode banner */}
      {role === 'viewer' && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border-t border-blue-100 dark:border-blue-900 px-4 py-1.5 flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400">
          <span className="font-semibold uppercase tracking-wider">Viewer Mode</span>
          <span className="text-blue-400 dark:text-blue-500">— read only access.</span>
          <button
            onClick={() => setRole('admin')}
            className="ml-1 underline underline-offset-2 cursor-pointer hover:text-blue-700 dark:hover:text-blue-300"
          >
            Switch to Admin
          </button>
        </div>
      )}
    </header>
  )
}
