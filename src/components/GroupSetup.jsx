import { useState } from 'react'

function GroupSetup({ members, setMembers }) {
  const [name, setName] = useState('')

  const addMember = () => {
    const newName = name.trim()

    if (!newName) return

    if (members.length >= 6) {
      alert('Maximum 6 members allowed')
      return
    }

    if (members.some(
      (member) => member.toLowerCase() === newName.toLowerCase()
    )) {
      alert('Member already exists')
      return
    }

    setMembers([...members, newName])
    setName('')
  }

  return (
    <div className="card">
      <h2>✈️ Trip Group Setup</h2>

      <p>Add your trip members (2–6 people)</p>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter member name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={addMember}>
          Add Member
        </button>
      </div>

      <h3>Group Members</h3>

      {members.map((member, index) => (
        <p key={index}>👤 {member}</p>
      ))}
    </div>
  )
}

export default GroupSetup