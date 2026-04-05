import { AppProvider, useApp } from './context/AppContext'
import { Topbar }       from './layout/Topbar'
import { Overview }     from './pages/Overview'
import { Transactions } from './pages/Transactions'
import { Insights }     from './pages/Insights'

// Reads activeTab and renders the correct page
function AppContent() {
  const { activeTab } = useApp()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#131722]">
      <Topbar />
      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'overview'     && <Overview />}
        {activeTab === 'transactions' && <Transactions />}
        {activeTab === 'insights'     && <Insights />}
      </main>
    </div>
  )
}

// Wraps everything in the context provider
export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
