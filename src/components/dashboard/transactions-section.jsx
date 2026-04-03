import { useState, useMemo } from 'react'
import { useFinance } from '@/contexts/finance-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TransactionModal } from './transaction-modal'
import { Trash2, Edit2, Search } from 'lucide-react'

export function TransactionsSection() {
  const { transactions, userRole, deleteTransaction } = useFinance()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [sortField, setSortField] = useState('date')
  const [sortOrder, setSortOrder] = useState('desc')
  const [editingId, setEditingId] = useState(null)

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          t.category.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesType = filterType === 'all' || t.type === filterType
        return matchesSearch && matchesType
      })
      .sort((a, b) => {
        let aVal = a[sortField]
        let bVal = b[sortField]

        if (sortField === 'date') {
          aVal = a.date.getTime()
          bVal = b.date.getTime()
        }

        if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1
        if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1
        return 0
      })
  }, [transactions, searchTerm, filterType, sortField, sortOrder])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('desc')
    }
  }

  return (
    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-100 dark:border-green-900/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl text-gray-800 dark:text-white">Transactions</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">Manage and track your transactions</CardDescription>
          </div>
          {userRole === 'admin' && (
            <TransactionModal mode="add" onSuccess={() => {}} />
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {['all', 'income', 'expense'].map((type) => (
              <Button
                key={type}
                variant={filterType === type ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterType(type)}
                className="capitalize"
              >
                {type === 'all' ? '📊 All' : type === 'income' ? '📈 Income' : '📉 Expenses'}
              </Button>
            ))}
          </div>
        </div>

        {/* Transactions List */}
        {filteredTransactions.length === 0 ? (
          <div className="flex h-32 items-center justify-center text-muted-foreground">
            <p>No transactions found</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-lg border border-green-100 dark:border-green-900/30 hover:shadow-md transition-shadow">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-lg ${
                      transaction.type === 'income' 
                        ? 'bg-emerald-100 dark:bg-emerald-900/30' 
                        : 'bg-orange-100 dark:bg-orange-900/30'
                    }`}>
                      <div className={`h-5 w-5 ${
                        transaction.type === 'income'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-orange-600 dark:text-orange-400'
                      }`}>
                        {transaction.type === 'income' ? '📥' : '📤'}
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-white text-sm">{transaction.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">{transaction.category}</Badge>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {transaction.date.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className={`font-bold text-lg ${
                    transaction.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-orange-600 dark:text-orange-400'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </p>
                  {userRole === 'admin' && (
                    <div className="flex gap-2">
                      <TransactionModal
                        mode="edit"
                        transaction={transaction}
                        onSuccess={() => setEditingId(null)}
                        trigger={<Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-lg"><Edit2 className="h-5 w-5 text-blue-600 dark:text-blue-400" /></Button>}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-10 w-10 p-0 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg"
                        onClick={() => deleteTransaction(transaction.id)}
                      >
                        <Trash2 className="h-5 w-5 text-red-600 dark:text-red-400" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="pt-4 text-sm text-muted-foreground border-t border-green-100 dark:border-green-900/30">
          Showing {filteredTransactions.length} of {transactions.length} transactions
        </div>
      </CardContent>
    </Card>
  )
}
