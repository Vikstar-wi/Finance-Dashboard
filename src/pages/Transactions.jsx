import { useState, useMemo } from 'react'
import { Plus, Search, Pencil, Trash2, ChevronUp, ChevronDown } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { TransactionModal } from '../components/TransactionModal'
import { CATEGORIES, CATEGORY_COLORS } from '../data/transactions'
import { formatCurrency, formatDate } from '../utils/helpers'

export function Transactions() {
  const { transactions, addTransaction, editTransaction, deleteTransaction, role } = useApp()
  const isAdmin = role === 'admin'

  // Filter state
  const [search,     setSearch]     = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterCat,  setFilterCat]  = useState('all')

  // Sort state
  const [sortBy,  setSortBy]  = useState('date')
  const [sortDir, setSortDir] = useState('desc')

  // Modal 
  const [modal, setModal] = useState(null)

  // Filtered + sorted rows
  const displayedRows = useMemo(() => {
    let list = [...transactions]

    if (search) {
      const q = search.toLowerCase()
      list = list.filter(t =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      )
    }
    if (filterType !== 'all') list = list.filter(t => t.type === filterType)
    if (filterCat  !== 'all') list = list.filter(t => t.category === filterCat)

    list.sort((a, b) => {
      let va = a[sortBy], vb = b[sortBy]
      if (sortBy === 'date')   { va = new Date(va); vb = new Date(vb) }
      if (sortBy === 'amount') { va = +va; vb = +vb }
      return sortDir === 'asc' ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1)
    })

    return list
  }, [transactions, search, filterType, filterCat, sortBy, sortDir])

  function handleSort(field) {
    if (sortBy === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortBy(field); setSortDir('desc') }
  }

  function handleSave(formData) {
    if (modal === 'add') addTransaction(formData)
    else editTransaction(modal.id, formData)
    setModal(null)
  }

  // Reusable sortable column header
  function ColHeader({ field, label, align = 'left' }) {
    const active = sortBy === field
    return (
      <th
        onClick={() => handleSort(field)}
        className={`px-3 py-2.5 text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap text ${align === 'right' ? 'text-right' : 'text-left'}`}
      >
        <span className="inline-flex items-center gap-1">
          {label}
          {active && sortDir === 'asc'  ? <ChevronUp   size={10} className="text-blue-500" />
          : active && sortDir === 'desc' ? <ChevronDown  size={10} className="text-blue-500" />
          : <ChevronUp size={10} className="text-gray-300 dark:text-gray-600" />}
        </span>
      </th>
    )
  }

  const selectClass =
    'text-xs px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-[#2a2e39] bg-white dark:bg-[#1e222d] text-gray-600 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer'

  return (
    <div className="flex flex-col gap-4">

      <div className="flex flex-wrap items-center gap-2">

        {/* Search */}
        <div className="relative flex-1 min-w-[150px] max-w-xs">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-gray-200 dark:border-[#2a2e39] bg-white dark:bg-[#1e222d] text-gray-700 dark:text-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search transactions…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Type filter */}
        <select className={selectClass} value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category filter */}
        <select className={selectClass} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>

        {/* Count */}
        <span className="text-xs text-gray-400 ml-auto">
          {displayedRows.length} / {transactions.length}
        </span>

        {/* Add button — admin only */}
        {isAdmin && (
          <button
            onClick={() => setModal('add')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
          >
            <Plus size={13} /> Add
          </button>
        )}
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#1e222d] border border-gray-200 dark:border-[#2a2e39] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="border-b border-gray-100 dark:border-[#2a2e39]">
              <tr>
                <ColHeader field="date"        label="Date" />
                <ColHeader field="description" label="Description" />
                <ColHeader field="category"    label="Category" />
                <ColHeader field="type"        label="Type" />
                <ColHeader field="amount"      label="Amount" align="right" />
                {isAdmin && <th className="px-3 py-2.5 w-16" />}
              </tr>
            </thead>
            <tbody>

              {/* Empty state */}
              {displayedRows.length === 0 && (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5} className="text-center py-14 text-sm text-gray-400">
                    No transactions found
                  </td>
                </tr>
              )}

              {/* Data rows */}
              {displayedRows.map(tx => (
                <tr
                  key={tx.id}
                  className="border-b border-gray-50 dark:border-[#2a2e39] hover:bg-gray-50 dark:hover:bg-[#2a2e39] transition-colors"
                >
                  <td
                    className="px-3 py-2.5 text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    {formatDate(tx.date)}
                  </td>

                  <td className="px-3 py-2.5 text-xs text-gray-700 dark:text-gray-200 max-w-[180px] truncate">
                    {tx.description}
                  </td>

                  <td className="px-3 py-2.5">
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium"
                      style={{
                        background: (CATEGORY_COLORS[tx.category] || '#888') + '22',
                        color: CATEGORY_COLORS[tx.category] || '#888',
                      }}
                    >
                      {tx.category}
                    </span>
                  </td>

                  <td className="px-3 py-2.5">
                    <span className={`inline-flex px-2 py-0.5 rounded-md text-xs font-medium uppercase tracking-wide ${
                      tx.type === 'income'
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                    }`}>
                      {tx.type}
                    </span>
                  </td>

                  <td
                    className={`px-3 py-2.5 text-right text-xs font-medium whitespace-nowrap ${
                      tx.type === 'income'
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-500 dark:text-red-400'
                    }`}
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                  >
                    {tx.type === 'income' ? '+' : '−'}{formatCurrency(tx.amount)}
                  </td>

                  {isAdmin && (
                    <td className="px-3 py-2.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setModal(tx)}
                          className="text-gray-400 hover:text-blue-500 transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => deleteTransaction(tx.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <TransactionModal
          transaction={modal === 'add' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

    </div>
  )
}
