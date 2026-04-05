import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { useApp } from '../context/AppContext'
import { StatCard } from '../components/StatCard'
import { formatShort } from '../utils/helpers'

export function Overview() {
  const { totals, monthlyData, categoryData, savingsRate, savingsTarget, isDark } = useApp()

  const gridColor = isDark ? '#2a2e39' : '#e5e7eb'
  const textColor = isDark ? '#6b7280' : '#9ca3af'
  const totalExp  = categoryData.reduce((s, c) => s + c.value, 0)
  const isOnTrack = savingsRate >= savingsTarget

  const progressPct = savingsTarget > 0
    ? Math.min((savingsRate / savingsTarget) * 100, 100)
    : 0

  return (
    <div className="flex flex-col gap-6">

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="Net Balance"
          value={formatShort(totals.balance)}
          sub={totals.balance >= 0 ? 'Positive cashflow' : 'Negative cashflow'}
          isPositive={totals.balance >= 0}
        />
        <StatCard
          label="Total Income"
          value={formatShort(totals.income)}
          sub="Income Generated"
          isPositive={true}
        />
        <StatCard
          label="Total Expenses"
          value={formatShort(totals.expense)}
          sub="Expenses Incurred"
          isPositive={false}
        />
        <StatCard
          label="Savings Rate"
          value={savingsRate + '%'}
          sub={`Target: ${savingsTarget}% — ${isOnTrack ? 'On track ✓' : 'Below target'}`}
          isPositive={isOnTrack}
        />
      </div>

      {/* Savings Target Progress Bar */}
      <div className="bg-white dark:bg-[#1e222d] border border-gray-200 dark:border-[#2a2e39] rounded-xl p-4">
        <div className="flex justify-between items-center mb-3">
          <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest">
            Savings Target Progress
          </p>
          <span
            className="text-xs font-semibold"
            style={{ color: isOnTrack ? '#22c55e' : '#ef4444' }}
          >
            {savingsRate}% / {savingsTarget}%
          </span>
        </div>
        <div className="h-3 bg-gray-100 dark:bg-[#2a2e39] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${progressPct}%`,
              background: isOnTrack ? '#22c55e' : '#ef4444',
            }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-xs text-gray-400">0%</span>
          <span className="text-xs text-gray-400">Target: {savingsTarget}%</span>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Area Chart — Balance Trend */}
        <div className="bg-white dark:bg-[#1e222d] border border-gray-200 dark:border-[#2a2e39] rounded-xl p-4">
          <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">
            Balance Trend
          </p>
          <div className="flex gap-4 mb-3">
            {[['Income','#22c55e'],['Expenses','#ef4444'],['Net','#3b82f6']].map(([label, color]) => (
              <span key={label} className="flex items-center gap-1.5 text-xs text-gray-400">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
                {label}
              </span>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={monthlyData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="grad-income"  x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#22c55e" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id="grad-expense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id="grad-net" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: textColor }} tickLine={false} axisLine={false} />
              <YAxis tickFormatter={formatShort} tick={{ fontSize: 10, fill: textColor }} tickLine={false} axisLine={false} width={48} />
              <Tooltip
                contentStyle={{ background: isDark ? '#1e222d' : '#fff', border: '1px solid ' + gridColor, borderRadius: 8, fontSize: 12 }}
                formatter={(v, n) => [formatShort(v), n]}
              />
              <Area type="monotone" dataKey="income"  stroke="#22c55e" strokeWidth={1.5} fill="url(#grad-income)"  dot={{ r: 3, fill: '#22c55e', strokeWidth: 0 }} />
              <Area type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={1.5} fill="url(#grad-expense)" dot={{ r: 3, fill: '#ef4444', strokeWidth: 0 }} />
              <Area type="monotone" dataKey="net"     stroke="#3b82f6" strokeWidth={1.5} fill="url(#grad-net)"     dot={{ r: 3, fill: '#3b82f6', strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Donut Chart — Spending Breakdown */}
        <div className="bg-white dark:bg-[#1e222d] border border-gray-200 dark:border-[#2a2e39] rounded-xl p-4">
          <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">
            Spending Breakdown
          </p>
          <div className="flex items-center gap-4">
            <div style={{ width: 130, height: 130, flexShrink: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%" cy="50%"
                    innerRadius={36} outerRadius={58}
                    paddingAngle={2} dataKey="value" strokeWidth={0}
                  >
                    {categoryData.map((c, i) => <Cell key={i} fill={c.color} />)}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: isDark ? '#1e222d' : '#fff', border: '1px solid ' + gridColor, borderRadius: 8, fontSize: 12 }}
                    formatter={(v, n, p) => [formatShort(v), p.payload.name]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-2 flex-1 min-w-0">
              {categoryData.slice(0, 6).map(cat => {
                const pct = totalExp > 0 ? ((cat.value / totalExp) * 100).toFixed(1) : '0.0'
                return (
                  <div key={cat.name} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-sm flex-shrink-0" style={{ background: cat.color }} />
                    <span className="text-xs text-gray-500 dark:text-gray-400 truncate flex-1">{cat.name}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
                      {pct}%
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bar Chart — Monthly Comparison */}
      <div className="bg-white dark:bg-[#1e222d] border border-gray-200 dark:border-[#2a2e39] rounded-xl p-4">
        <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">
          Monthly Comparison
        </p>
        <div className="flex gap-4 mb-3">
          {[['Income','#22c55e'],['Expenses','#ef4444']].map(([label, color]) => (
            <span key={label} className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
              {label}
            </span>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={monthlyData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barGap={3}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 10, fill: textColor }} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={formatShort} tick={{ fontSize: 10, fill: textColor }} tickLine={false} axisLine={false} width={48} />
            <Tooltip
              contentStyle={{ background: isDark ? '#1e222d' : '#fff', border: '1px solid ' + gridColor, borderRadius: 8, fontSize: 12 }}
              formatter={(v, n) => [formatShort(v), n]}
            />
            <Bar dataKey="income"  name="Income"   fill="#22c55e" radius={[3,3,0,0]} maxBarSize={32} />
            <Bar dataKey="expense" name="Expenses" fill="#ef4444" radius={[3,3,0,0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  )
}
