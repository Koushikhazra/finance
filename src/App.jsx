import { FinanceProvider } from '@/contexts/finance-context'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { SummaryCards } from '@/components/dashboard/summary-cards'
import { BalanceTrendChart } from '@/components/dashboard/balance-trend-chart'
import { SpendingBreakdownChart } from '@/components/dashboard/spending-breakdown-chart'
import { InsightsSection } from '@/components/dashboard/insights-section'
import { TransactionsSection } from '@/components/dashboard/transactions-section'

function App() {
  return (
    <FinanceProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <DashboardHeader />
        <div className="container mx-auto px-4 py-8 space-y-8">
          <SummaryCards />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <BalanceTrendChart />
            <SpendingBreakdownChart />
          </div>
          <InsightsSection />
          <TransactionsSection />
        </div>
      </div>
    </FinanceProvider>
  )
}

export default App
