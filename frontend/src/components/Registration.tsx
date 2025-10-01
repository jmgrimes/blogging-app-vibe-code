import React, { useState } from "react"
import { User } from "../types"

interface RegistrationProps {
  onRegister: (user: User) => void
}

const Registration: React.FC<RegistrationProps> = ({ onRegister }) => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!firstName.trim() || !lastName.trim()) {
      alert("First name and last name are required")
      return
    }
    try {
      const response = await fetch("http://localhost:3001/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
        }),
      })
      if (!response.ok) {
        throw new Error("Failed to register user")
      }
      const userData = await response.json()
      onRegister(userData)
      setFirstName("")
      setLastName("")
    } catch (error: any) {
      alert("Error registering user: " + error.message)
    }
  }

  return (
    <div className="row">
      <div className="col-md-6">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">First Name:</label>
            <input
              type="text"
              className="form-control"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Last Name:</label>
            <input
              type="text"
              className="form-control"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Register
          </button>
        </form>
      </div>
    </div>
  )
}

export default Registration
