
export function formatCurrency(n) {
  return '₹' + Math.abs(n).toLocaleString('en-IN')
}

export function formatShort(n) {
  const abs = Math.abs(n)
  if (abs >= 100000) return '₹' + (abs / 100000).toFixed(2) + 'L'
  if (abs >= 1000)   return '₹' + (abs / 1000).toFixed(2) + 'K'
  return '₹' + abs
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
  })
}

// ── Calculation ───────────────────────────────────────────────────────

export function getTotals(transactions) {
  const income  = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
  const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
  return { income, expense, balance: income - expense }
}

// Returns array of { key, label, income, expense, net } sorted by month
export function getMonthlyData(transactions) {
  const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const map = {}

  transactions.forEach(t => {
    const d   = new Date(t.date)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    if (!map[key]) {
      map[key] = { key, label: MONTH_NAMES[d.getMonth()], income: 0, expense: 0 }
    }
    map[key][t.type] += t.amount
  })

  return Object.values(map)
    .sort((a, b) => a.key.localeCompare(b.key))
    .map(m => ({ ...m, net: m.income - m.expense }))
}

// Returns array of { name, value, color } sorted by value desc (expenses only)
export function getCategoryData(transactions, colorMap) {
  const map = {}
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => { map[t.category] = (map[t.category] || 0) + t.amount })

  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value, color: colorMap[name] || '#888' }))
}
