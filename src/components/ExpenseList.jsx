function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div className="card">
      <h2>🧾 Trip Expenses</h2>

      {expenses.length === 0 ? (
        <p>No expenses added yet!</p>
      ) : (
        expenses.map((expense) => (
          <div className="expense-item" key={expense.id}>

            <div>
              <h3>{expense.description}</h3>
              <p>Paid by: {expense.paidBy}</p>
            </div>

            <div>
              <strong>₹{expense.amount.toFixed(2)}</strong>

              <button
                onClick={() => deleteExpense(expense.id)}
              >
                Delete
              </button>
            </div>

          </div>
        ))
      )}
    </div>
  )
}

export default ExpenseList