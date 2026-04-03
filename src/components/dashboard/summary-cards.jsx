import { useFinance } from '@/contexts/finance-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowUpRight, ArrowDownLeft, Wallet } from 'lucide-react'

export function SummaryCards() {
  const { getCurrentBalance, getMonthlyStats } = useFinance()
  const balance = getCurrentBalance()
  const { income, expenses } = getMonthlyStats()
  const savings = income - expenses

  const cards = [
    {
      title: 'Current Balance',
      value: `$${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: Wallet,
      color: 'primary',
      bgGradient: 'bg-gradient-to-br from-blue-400 to-cyan-500 dark:from-blue-600 dark:to-cyan-700',
      iconBg: 'bg-white/20 dark:bg-white/10',
      textColor: 'text-white',
    },
    {
      title: 'This Month Income',
      value: `$${income.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: ArrowUpRight,
      color: 'success',
      bgGradient: 'bg-gradient-to-br from-emerald-400 to-teal-500 dark:from-emerald-600 dark:to-teal-700',
      iconBg: 'bg-white/20 dark:bg-white/10',
      textColor: 'text-white',
    },
    {
      title: 'This Month Expenses',
      value: `$${expenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: ArrowDownLeft,
      color: 'danger',
      bgGradient: 'bg-gradient-to-br from-orange-400 to-red-500 dark:from-orange-600 dark:to-red-700',
      iconBg: 'bg-white/20 dark:bg-white/10',
      textColor: 'text-white',
    },
    {
      title: 'This Month Savings',
      value: `$${savings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: Wallet,
      color: 'secondary',
      bgGradient: 'bg-gradient-to-br from-violet-400 to-purple-500 dark:from-violet-600 dark:to-purple-700',
      iconBg: 'bg-white/20 dark:bg-white/10',
      textColor: 'text-white',
    },
  ]

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.title} className={`${card.bgGradient} overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className={`text-sm font-semibold ${card.textColor} opacity-95`}>
                {card.title}
              </CardTitle>
              <div className={`${card.iconBg} rounded-xl p-3 backdrop-blur-md`}>
                <Icon className={`h-6 w-6 ${card.textColor}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${card.textColor} tracking-tight`}>{card.value}</div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
