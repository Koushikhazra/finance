import React, { createContext, useContext, useState } from 'react'

const FinanceContext = createContext(undefined)

const mockTransactions = [
  {
    id: '1',
    description: 'Salary Deposit',
    amount: 5000,
    category: 'Income',
    date: new Date(2026, 3, 1),
    type: 'income',
  },
  {
    id: '2',
    description: 'Grocery Store',
    amount: 150,
    category: 'Food',
    date: new Date(2026, 3, 2),
    type: 'expense',
  },
  {
    id: '3',
    description: 'Gas Station',
    amount: 60,
    category: 'Transport',
    date: new Date(2026, 3, 3),
    type: 'expense',
  },
  {
    id: '4',
    description: 'Movie Tickets',
    amount: 30,
    category: 'Entertainment',
    date: new Date(2026, 3, 4),
    type: 'expense',
  },
  {
    id: '5',
    description: 'Electric Bill',
    amount: 120,
    category: 'Utilities',
    date: new Date(2026, 3, 5),
    type: 'expense',
  },
  {
    id: '6',
    description: 'Doctor Visit',
    amount: 100,
    category: 'Health',
    date: new Date(2026, 3, 6),
    type: 'expense',
  },
  {
    id: '7',
    description: 'Online Shopping',
    amount: 85,
    category: 'Shopping',
    date: new Date(2026, 3, 7),
    type: 'expense',
  },
  {
    id: '8',
    description: 'Restaurant Dinner',
    amount: 75,
    category: 'Food',
    date: new Date(2026, 3, 8),
    type: 'expense',
  },
  {
    id: '9',
    description: 'Freelance Project',
    amount: 800,
    category: 'Income',
    date: new Date(2026, 3, 10),
    type: 'income',
  },
  {
    id: '10',
    description: 'Gym Membership',
    amount: 50,
    category: 'Health',
    date: new Date(2026, 3, 12),
    type: 'expense',
  },
  {
    id: '11',
    description: 'Uber Ride',
    amount: 25,
    category: 'Transport',
    date: new Date(2026, 3, 14),
    type: 'expense',
  },
  {
    id: '12',
    description: 'Amazon Prime',
    amount: 15,
    category: 'Entertainment',
    date: new Date(2026, 3, 15),
    type: 'expense',
  },
  {
    id: '13',
    description: 'Coffee at Starbucks',
    amount: 6,
    category: 'Food',
    date: new Date(2026, 3, 18),
    type: 'expense',
  },
  {
    id: '14',
    description: 'Internet Bill',
    amount: 60,
    category: 'Utilities',
    date: new Date(2026, 3, 20),
    type: 'expense',
  },
  {
    id: '15',
    description: 'Bonus Payment',
    amount: 500,
    category: 'Income',
    date: new Date(2026, 3, 25),
    type: 'income',
  },
]

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(mockTransactions)
  const [userRole, setUserRole] = useState('user')

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
    }
    setTransactions([newTransaction, ...transactions])
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id))
  }

  const updateTransaction = (id, transaction) => {
    setTransactions(
      transactions.map((t) => (t.id === id ? { ...transaction, id } : t))
    )
  }

  const getCurrentBalance = () => {
    return transactions.reduce((acc, t) => {
      return t.type === 'income' ? acc + t.amount : acc - t.amount
    }, 0)
  }

  const getBalanceHistory = () => {
    const history = []
    let balance = 0
    const sortedTransactions = [...transactions].sort(
      (a, b) => a.date.getTime() - b.date.getTime()
    )

    sortedTransactions.forEach((t) => {
      balance = t.type === 'income' ? balance + t.amount : balance - t.amount
      const dateStr = t.date.toISOString().split('T')[0]
      history.push({ date: dateStr, balance })
    })

    return history
  }

  const getMonthlyStats = () => {
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()

    let income = 0
    let expenses = 0

    transactions.forEach((t) => {
      if (t.date.getMonth() === currentMonth && t.date.getFullYear() === currentYear) {
        if (t.type === 'income') {
          income += t.amount
        } else {
          expenses += t.amount
        }
      }
    })

    return { income, expenses }
  }

  const getSpendingByCategory = () => {
    const spending = {}

    transactions.forEach((t) => {
      if (t.type === 'expense') {
        spending[t.category] = (spending[t.category] || 0) + t.amount
      }
    })

    return spending
  }

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        userRole,
        setUserRole,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        getBalanceHistory,
        getCurrentBalance,
        getMonthlyStats,
        getSpendingByCategory,
      }}
    >
      {children}
    </FinanceContext.Provider>
  )
}

export function useFinance() {
  const context = useContext(FinanceContext)
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider')
  }
  return context
}
