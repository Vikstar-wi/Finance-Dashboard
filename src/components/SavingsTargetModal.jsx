import { useState } from 'react'
import { X, Target } from 'lucide-react'
import { useApp } from '../context/AppContext'

const PRESETS = [20, 30, 40, 50, 60]

export function SavingsTargetModal({ onClose }) {
  const { savingsTarget, setSavingsTarget } = useApp()
  const [input, setInput] = useState(String(savingsTarget))

  function handleSave() {
    const val = parseFloat(input)
    if (!isNaN(val) && val >= 0 && val <= 100) {
      setSavingsTarget(val)
      onClose()
    }
  }

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={handleBackdropClick}
    >
      <div className="w-full max-w-sm bg-white dark:bg-[#1e222d] rounded-2xl border border-gray-200 dark:border-[#2a2e39] shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-[#2a2e39]">
          <div className="flex items-center gap-2">
            <Target size={15} className="text-blue-500" />
            <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              Set Savings Target
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-4">

          <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
            Set your monthly savings goal as a percentage of total income.
            The dashboard tracks your progress against this number.
          </p>

          {/* Number input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Target (%)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="100"
                value={input}
                onChange={e => setInput(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-[#2a2e39] bg-gray-50 dark:bg-[#131722] text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="20"
              />
              <span className="text-sm font-medium text-gray-400">%</span>
            </div>
          </div>

          {/* Quick presets */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Quick Presets
            </label>
            <div className="flex gap-2 flex-wrap">
              {PRESETS.map(preset => (
                <button
                  key={preset}
                  onClick={() => setInput(String(preset))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    input === String(preset)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-gray-200 dark:border-[#2a2e39] text-gray-500 dark:text-gray-400 hover:border-blue-400 hover:text-blue-500'
                  }`}
                >
                  {preset}%
                </button>
              ))}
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
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer"
          >
            Set Target
          </button>
        </div>

      </div>
    </div>
  )
}
