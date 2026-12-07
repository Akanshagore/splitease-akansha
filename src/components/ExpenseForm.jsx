import { useState } from 'react'

function ExpenseForm({ members, addExpense }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [paidBy, setPaidBy] = useState(members[0] || '')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!description.trim() || Number(amount) <= 0) {
      alert('Please enter valid expense details')
      return
    }

    addExpense({
      id: Date.now(),
      description: description,
      amount: Number(amount),
      paidBy: paidBy
    })

    setDescription('')
    setAmount('')
  }

  return (
    <div className="card">
      <h2>➕ Add Trip Expense</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Expense name (Hotel, Food...)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount in ₹"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <select
          value={paidBy}
          onChange={(e) => setPaidBy(e.target.value)}
          required
        >
          {members.map((member) => (
            <option key={member} value={member}>
              {member}
            </option>
          ))}
        </select>

        <button type="submit">
          Add Expense
        </button>
      </form>
    </div>
  )
}

export default ExpenseForm