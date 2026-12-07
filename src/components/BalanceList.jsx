function BalanceList({ members, expenses, equalShare }) {
  const getBalance = (member) => {
    const paid = expenses
      .filter((expense) => expense.paidBy === member)
      .reduce((total, expense) => total + expense.amount, 0)

    return paid - equalShare
  }

  return (
    <div className="card">
      <h2>💸 Member Balances</h2>

      {members.map((member) => {
        const balance = getBalance(member)

        return (
          <div className="balance-item" key={member}>
            <h3>{member}</h3>

            {balance > 0 ? (
              <p className="positive">
                Gets ₹{balance.toFixed(2)}
              </p>
            ) : balance < 0 ? (
              <p className="negative">
                Owes ₹{Math.abs(balance).toFixed(2)}
              </p>
            ) : (
              <p>Settled ₹0.00</p>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default BalanceList