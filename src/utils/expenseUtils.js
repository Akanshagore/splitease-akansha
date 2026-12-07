export const calculateTotal = (expenses) => {
  return expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  )
}

export const calculateEqualShare = (total, members) => {
  if (members.length === 0) {
    return 0
  }

  return total / members.length
}