import { useEffect, useState } from 'react'
import'./App.css'

import Header from './components/Header'
import GroupSetup from './components/GroupSetup'
import SummaryCards from './components/SummaryCards'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import BalanceList from './components/BalanceList'

import {
  calculateTotal,
  calculateEqualShare
} from './utils/expenseUtils'

function App() {
  const [members, setMembers] = useState(() => {
    const savedMembers = localStorage.getItem('spliteasy_members')
    return savedMembers
      ? JSON.parse(savedMembers)
      : ['Akansha', 'Riya', 'Karan']
  })

  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem('spliteasy_expenses')
    return savedExpenses
      ? JSON.parse(savedExpenses)
      : []
  })

  useEffect(() => {
    localStorage.setItem(
      'spliteasy_members',
      JSON.stringify(members)
    )
  }, [members])

  useEffect(() => {
    localStorage.setItem(
      'spliteasy_expenses',
      JSON.stringify(expenses)
    )
  }, [expenses])

  const addExpense = (newExpense) => {
    setExpenses([...expenses, newExpense])
  }

  const deleteExpense = (id) => {
    setExpenses(
      expenses.filter((expense) => expense.id !== id)
    )
  }

  const totalSpent = calculateTotal(expenses)
  const equalShare = calculateEqualShare(totalSpent, members)

  return (
    <div className="app">
      <Header />

      <h1 className="main-title">
        Goa Trip Expense Splitter
      </h1>

      <p className="subtitle">
        Manage and split your trip expenses easily!
      </p>

      <SummaryCards
        totalSpent={totalSpent}
        equalShare={equalShare}
        members={members}
      />

      <GroupSetup
        members={members}
        setMembers={setMembers}
      />

      <ExpenseForm
        members={members}
        addExpense={addExpense}
      />

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
      />

      <BalanceList
        members={members}
        expenses={expenses}
        equalShare={equalShare}
      />

    </div>
  )
}

export default App