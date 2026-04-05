import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { CATEGORIES } from '../data/transactions'

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-[#2a2e39] bg-gray-50 dark:bg-[#131722] text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'

export function TransactionModal({ transaction, onSave, onClose }) {
  const isEditing = Boolean(transaction)

  const [form, setForm] = useState({
    description: '',
    date:        new Date().toISOString().slice(0, 10),
    amount:      '',
    type:        'income',
    category:    'Salary',
  })

  // When editing, pre-fill the form with existing data stored in local storage or json file
  useEffect(() => {
    if (transaction) {
      setForm({
        description: transaction.description,
        date:        transaction.date,
        amount:      String(transaction.amount),
        type:        transaction.type,
        category:    transaction.category,
      })
    }
  }, [transaction])

  function handleChange(key, value) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  function handleSubmit() {
    if (!form.description.trim() || !form.amount || !form.date) return
    onSave(form)
  }

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={handleBackdropClick}
    >
      <div className="w-full max-w-md bg-white dark:bg-[#1e222d] rounded-2xl border border-gray-200 dark:border-[#2a2e39] shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-[#2a2e39]">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {isEditing ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 flex flex-col gap-4">

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Description
            </label>
            <input
              className={inputClass}
              placeholder="e.g. Monthly Salary"
              value={form.description}
              onChange={e => handleChange('description', e.target.value)}
            />
          </div>

          {/* Type + Category */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Type</label>
              <select
                className={inputClass}
                value={form.type}
                onChange={e => handleChange('type', e.target.value)}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Category</label>
              <select
                className={inputClass}
                value={form.category}
                onChange={e => handleChange('category', e.target.value)}
              >
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {/* Date + Amount */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Date</label>
              <input
                type="date"
                className={inputClass}
                value={form.date}
                onChange={e => handleChange('date', e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Amount (₹)</label>
              <input
                type="number"
                className={inputClass}
                placeholder="0"
                min="0"
                value={form.amount}
                onChange={e => handleChange('amount', e.target.value)}
              />
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 px-6 py-4 border-t border-gray-100 dark:border-[#2a2e39]">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2a2e39] rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer"
          >
            {isEditing ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>

      </div>
    </div>
  )
}
