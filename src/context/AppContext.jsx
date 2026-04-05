import { createContext, useContext, useState, useMemo, useEffect } from 'react'
import { SEED_TRANSACTIONS, CATEGORY_COLORS } from '../data/transactions'
import { getTotals, getMonthlyData, getCategoryData } from '../utils/helpers'


const AppContext = createContext(null)

export function AppProvider({ children }) {

  // First visit — save seed data immediately so localStorage is never empty
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('fd_transactions')
      if (saved) {
        return JSON.parse(saved)
      } else {
        localStorage.setItem('fd_transactions', JSON.stringify(SEED_TRANSACTIONS))
        return SEED_TRANSACTIONS
      }
    } catch {
      return SEED_TRANSACTIONS
    }
  })

  // Savings target — load from localStorage
  const [savingsTarget, setSavingsTarget] = useState(() => {
    try {
      const saved = localStorage.getItem('fd_savings_target')
      return saved ? Number(saved) : 20
    } catch { return 20 }
  })

  const [activeTab, setActiveTab] = useState('overview')
  const [role,      setRole]      = useState('admin')
  const [isDark,    setIsDark]    = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('fd_transactions', JSON.stringify(transactions))
    } catch (err) {
      console.error('Could not save transactions:', err)
    }
  }, [transactions])

  // Save savings target to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('fd_savings_target', String(savingsTarget))
    } catch (err) {
      console.error('Could not save savings target:', err)
    }
  }, [savingsTarget])



  function toggleTheme() {
    setIsDark(prev => !prev)
  }


  function addTransaction(formData) {
    const newTx = {
      ...formData,
      id: Date.now(),
      amount: parseFloat(formData.amount),
    }
    setTransactions(prev => [...prev, newTx])
  }

  function editTransaction(id, formData) {
    setTransactions(prev =>
      prev.map(t => t.id === id
        ? { ...formData, id, amount: parseFloat(formData.amount) }
        : t
      )
    )
  }

  function deleteTransaction(id) {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }


  // ── Derived data using Usememo ───────────────────────────────────────────────────────
  const totals       = useMemo(() => getTotals(transactions),                        [transactions])
  const monthlyData  = useMemo(() => getMonthlyData(transactions),                   [transactions])
  const categoryData = useMemo(() => getCategoryData(transactions, CATEGORY_COLORS), [transactions])

  const savingsRate = totals.income > 0 ? parseFloat(((totals.balance / totals.income) * 100).toFixed(1)) : 0



  const value = {
    // Data
    transactions,
    totals,
    monthlyData,
    categoryData,
    savingsRate,
    savingsTarget,
    setSavingsTarget,
    // Actions
    addTransaction,
    editTransaction,
    deleteTransaction,
    // UI
    activeTab,
    setActiveTab,
    role,
    setRole,
    isDark,
    toggleTheme,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
