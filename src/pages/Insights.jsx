import { useState } from 'react'
import { Target } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { StatCard } from '../components/StatCard'
import { SavingsTargetModal } from '../components/SavingsTargetModal'
import { formatShort } from '../utils/helpers'

export function Insights() {
  const { totals, monthlyData, categoryData, savingsRate, savingsTarget } = useApp()
  const [showTargetModal, setShowTargetModal] = useState(false)

  const isOnTrack = savingsRate >= savingsTarget
  const totalExp  = categoryData.reduce((s, c) => s + c.value, 0)

  // Month-over-month expense change
  const lastTwo   = monthlyData.slice(-2)
  const momChange = lastTwo.length === 2 && lastTwo[0].expense > 0
    ? parseFloat((((lastTwo[1].expense - lastTwo[0].expense) / lastTwo[0].expense) * 100).toFixed(1))
    : 0

  // Average monthly spend
  const avgMonthly = monthlyData.length > 0
    ? Math.round(monthlyData.reduce((s, m) => s + m.expense, 0) / monthlyData.length)
    : 0

  return (
    <div className="flex flex-col gap-6">

      {/* Page heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100">Insights</h1>
          <p className="text-xs text-gray-400 mt-0.5">
            Smart observations from your transaction data
          </p>
        </div>
        <button
          onClick={() => setShowTargetModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-[#2a2e39] text-xs font-medium text-gray-500 dark:text-gray-400 hover:border-blue-400 hover:text-blue-500 transition-colors cursor-pointer"
        >
          <Target size={13} />
          Set Target ({savingsTarget}%)
        </button>
      </div>

      {/* Insight Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="Top Category"
          value={categoryData[0]?.name || '—'}
          sub={categoryData[0] ? formatShort(categoryData[0].value) + ' spent' : ''}
          isPositive={false}
        />
        <StatCard
          label="Savings Rate"
          value={savingsRate + '%'}
          sub={isOnTrack ? `Above ${savingsTarget}% target ✓` : `Below ${savingsTarget}% target`}
          isPositive={isOnTrack}
        />
        <StatCard
          label="Avg Monthly Spend"
          value={formatShort(avgMonthly)}
          sub={`over ${monthlyData.length} months`}
          isPositive={false}
        />
        <StatCard
          label="Month-over-Month"
          value={(momChange >= 0 ? '+' : '') + momChange + '%'}
          sub={momChange <= 0 ? 'Expenses decreased ✓' : 'Expenses increased'}
          isPositive={momChange <= 0}
        />
      </div>

      {/* Two column section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Category Breakdown */}
        <div className="bg-white dark:bg-[#1e222d] border border-gray-200 dark:border-[#2a2e39] rounded-xl p-4">
          <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">
            Category Breakdown
          </p>
          <div className="flex flex-col gap-3">
            {categoryData.map(cat => {
              const pct = totalExp > 0 ? (cat.value / totalExp) * 100 : 0
              return (
                <div key={cat.name}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                      <span className="w-2 h-2 rounded-sm" style={{ background: cat.color }} />
                      {cat.name}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
                      {formatShort(cat.value)}
                      <span className="ml-1.5 text-gray-300 dark:text-gray-600">{pct.toFixed(1)}%</span>
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-[#2a2e39] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, background: cat.color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Monthly Summary */}
        <div className="bg-white dark:bg-[#1e222d] border border-gray-200 dark:border-[#2a2e39] rounded-xl p-4">
          <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">
            Monthly Summary
          </p>
          <div className="flex flex-col divide-y divide-gray-100 dark:divide-[#2a2e39]">
            {monthlyData.map(m => (
              <div key={m.key} className="py-3 first:pt-0 last:pb-0">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-100">
                    {m.label} 2026
                  </span>
                  <span
                    className="text-sm font-semibold"
                    style={{
                      fontFamily: 'IBM Plex Mono, monospace',
                      color: m.net >= 0 ? '#22c55e' : '#ef4444',
                    }}
                  >
                    {m.net >= 0 ? '+' : '−'}{formatShort(Math.abs(m.net))}
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-xs" style={{ color: '#22c55e', fontFamily: 'IBM Plex Mono, monospace' }}>
                    ↑ {formatShort(m.income)}
                  </span>
                  <span className="text-xs" style={{ color: '#ef4444', fontFamily: 'IBM Plex Mono, monospace' }}>
                    ↓ {formatShort(m.expense)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Observation */}
          <div className={`mt-4 p-3 rounded-xl text-xs leading-relaxed ${
            isOnTrack
              ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
              : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
          }`}>
            {isOnTrack
              ? `Your savings rate of ${savingsRate}% meets your ${savingsTarget}% target. Top expense: ${categoryData[0]?.name} at ${formatShort(categoryData[0]?.value || 0)}.`
              : `Savings rate is ${savingsRate}%, below your ${savingsTarget}% target. Consider cutting ${categoryData[0]?.name} spending (${formatShort(categoryData[0]?.value || 0)}).`
            }
          </div>
        </div>
      </div>

      {/* Savings Target Modal */}
      {showTargetModal && (
        <SavingsTargetModal onClose={() => setShowTargetModal(false)} />
      )}

    </div>
  )
}
