import { TrendingUp, TrendingDown } from 'lucide-react'

export function StatCard({ label, value, sub, isPositive }) {
  return (
    <div className="bg-white dark:bg-[#1e222d] border border-gray-200 dark:border-[#2a2e39] rounded-xl p-4 flex flex-col gap-2">

      {/* Label */}
      <span className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest">
        {label}
      </span>

      {/* value */}
      <span
        className="text-2xl font-semibold text-gray-900 dark:text-gray-100"
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        {value}
      </span>

      {/* Trend line */}
      {sub && (
        <span
          className="flex items-center gap-1 text-xs font-medium"
          style={{
            color: isPositive === true
              ? '#22c55e'
              : '#ef4444'
          }}
        >
          {isPositive === true  && <TrendingUp   size={11} />}
          {isPositive === false && <TrendingDown  size={11} />}
          {sub}
        </span>
      )}

    </div>
  )
}
