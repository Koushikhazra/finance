import { useFinance } from '@/contexts/finance-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, AlertTriangle, Lightbulb, Zap, Target, PieChart } from 'lucide-react'

export function InsightsSection() {
  const { transactions, getMonthlyStats, getSpendingByCategory } = useFinance()
  const { income, expenses } = getMonthlyStats()
  const spending = getSpendingByCategory()

  // Calculate insights
  const savingsRate = income > 0 ? ((income - expenses) / income * 100) : 0
  const topCategory = Object.entries(spending).sort((a, b) => b[1] - a[1])[0]
  const avgTransaction = transactions.length > 0 
    ? transactions.reduce((acc, t) => acc + t.amount, 0) / transactions.length 
    : 0
  const netSavings = income - expenses

  return (
    <div className="space-y-8">
      {/* Main Insights Card */}
      <Card className="bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 border-0 text-white shadow-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="text-3xl text-white">💡 Financial Overview</CardTitle>
          <CardDescription className="text-blue-100 text-base">This month's performance snapshot</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Key Stats Grid */}
          <div className="grid grid-cols-3 gap-5">
            <div className="bg-white/15 backdrop-blur-lg rounded-xl p-5 border border-white/20 hover:bg-white/20 transition-all">
              <p className="text-blue-100 text-sm font-semibold">💰 Income</p>
              <p className="text-white text-3xl font-bold mt-2">${income.toFixed(0)}</p>
            </div>
            <div className="bg-white/15 backdrop-blur-lg rounded-xl p-5 border border-white/20 hover:bg-white/20 transition-all">
              <p className="text-blue-100 text-sm font-semibold">📊 Expenses</p>
              <p className="text-white text-3xl font-bold mt-2">${expenses.toFixed(0)}</p>
            </div>
            <div className={`${netSavings >= 0 ? 'bg-emerald-500/30' : 'bg-red-500/40'} backdrop-blur-lg rounded-xl p-5 border ${netSavings >= 0 ? 'border-emerald-300/30' : 'border-red-300/30'} hover:opacity-90 transition-all`}>
              <p className={`${netSavings >= 0 ? 'text-emerald-100' : 'text-red-100'} text-sm font-semibold`}>🎯 Savings</p>
              <p className={`text-white text-3xl font-bold mt-2`}>${netSavings.toFixed(0)}</p>
            </div>
          </div>

          {/* Savings Rate */}
          <div className="bg-white/15 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-blue-100 text-sm font-semibold">Savings Rate</span>
              <span className="text-white font-bold text-2xl">{savingsRate.toFixed(1)}%</span>
            </div>
            <div className="bg-white/20 rounded-full h-3 overflow-hidden border border-white/10">
              <div 
                className={`h-full rounded-full transition-all duration-700 ${
                  savingsRate > 30 ? 'bg-emerald-400' : savingsRate > 10 ? 'bg-amber-400' : 'bg-red-400'
                }`}
                style={{ width: `${Math.min(savingsRate, 100)}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Smart Insights */}
      <div className="grid grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-950/60 dark:to-teal-950/60 border-emerald-200 dark:border-emerald-900/50 shadow-lg hover:shadow-xl transition-all">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/30 rounded-xl">
                <Zap className="h-5 w-5 text-emerald-700 dark:text-emerald-300" />
              </div>
              <CardTitle className="text-lg text-emerald-900 dark:text-emerald-100">Top Spending</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {topCategory ? (
              <>
                <p className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">{topCategory[0]}</p>
                <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-2">
                  ${topCategory[1].toFixed(2)} spent
                </p>
              </>
            ) : (
              <p className="text-sm text-emerald-700 dark:text-emerald-300">No expenses yet</p>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-950/60 dark:to-pink-950/60 border-purple-200 dark:border-purple-900/50 shadow-lg hover:shadow-xl transition-all">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-500/30 rounded-xl">
                <Target className="h-5 w-5 text-purple-700 dark:text-purple-300" />
              </div>
              <CardTitle className="text-lg text-purple-900 dark:text-purple-100">Avg Transaction</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">${avgTransaction.toFixed(2)}</p>
            <p className="text-sm text-purple-700 dark:text-purple-300 mt-2">
              {transactions.length} transactions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Summary Card - Enhanced Design */}
      <Card className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/40 dark:to-amber-950/40 border-orange-100 dark:border-orange-900/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-orange-500/20 rounded-lg">
              <PieChart className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <CardTitle className="text-lg text-gray-800 dark:text-white">Monthly Breakdown</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">Your spending distribution this month</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(spending).length > 0 ? (
              Object.entries(spending)
                .sort((a, b) => b[1] - a[1])
                .map(([category, amount]) => {
                  const percentage = expenses > 0 ? (amount / expenses) * 100 : 0
                  return (
                    <div key={category} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{category}</span>
                        <div className="text-right">
                          <p className="font-bold text-gray-900 dark:text-white">${amount.toFixed(2)}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{percentage.toFixed(1)}%</p>
                        </div>
                      </div>
                      <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  )
                })
            ) : (
              <p className="text-sm text-gray-600 dark:text-gray-300 text-center py-8">No expenses to display</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Smart Tips */}
      <Card className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/40 dark:to-blue-950/40 border-indigo-100 dark:border-indigo-900/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-500/20 rounded-lg">
              <Lightbulb className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <CardTitle className="text-lg text-gray-800 dark:text-white">Smart Tips</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {savingsRate > 30 ? (
            <div className="p-3 bg-emerald-500/10 border border-emerald-200 dark:border-emerald-800 rounded-lg">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                ✨ Excellent! You're saving {savingsRate.toFixed(1)}% of your income
              </p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Keep up this great habit!</p>
            </div>
          ) : savingsRate < 10 && income > 0 ? (
            <div className="p-3 bg-orange-500/10 border border-orange-200 dark:border-orange-800 rounded-lg">
              <p className="text-sm font-semibold text-orange-700 dark:text-orange-300">
                💡 Time to optimize! Only saving {savingsRate.toFixed(1)}%
              </p>
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">Try reducing expenses in {topCategory?.[0] || 'your categories'}</p>
            </div>
          ) : (
            <div className="p-3 bg-blue-500/10 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                📊 Good balance with {savingsRate.toFixed(1)}% savings rate
              </p>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">You're doing well! Keep tracking to improve further</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
