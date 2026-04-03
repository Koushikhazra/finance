import { useFinance } from '@/contexts/finance-context'
import { Button } from '@/components/ui/button'

export function DashboardHeader() {
  const { userRole, setUserRole } = useFinance()

  return (
    <header className="border-b border-green-100 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/40 dark:to-emerald-950/40 dark:border-green-900/30">
      <div className="container mx-auto flex items-center justify-between px-4 py-4 md:px-6 md:py-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">💰 Finance Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
            Track your income, expenses, and financial insights
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Role:</label>
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value)}
              className="px-4 py-2 rounded-lg border border-green-200 dark:border-green-800 bg-white dark:bg-slate-800 text-gray-800 dark:text-white font-semibold cursor-pointer hover:border-green-400 dark:hover:border-green-600 transition-colors"
            >
              <option value="user">👤 User</option>
              <option value="admin">⚙️ Admin</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  )
}
