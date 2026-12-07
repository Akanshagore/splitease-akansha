function SummaryCards({ totalSpent, equalShare, members }) {
  return (
    <div className="summary-container">

      <div className="summary-card">
        <h3>💰 Total Spent</h3>
        <h2>₹{totalSpent.toFixed(2)}</h2>
      </div>

      <div className="summary-card">
        <h3>👥 Equal Share</h3>
        <h2>₹{equalShare.toFixed(2)}</h2>
      </div>

      <div className="summary-card">
        <h3>✈️ Total Members</h3>
        <h2>{members.length}</h2>
      </div>

    </div>
  )
}

export default SummaryCards