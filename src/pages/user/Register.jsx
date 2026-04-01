import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Register() {

  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleRegister = (e) => {
    e.preventDefault()

    // ✅ Get old users
    const existingUsers = JSON.parse(localStorage.getItem("users")) || []

    // ✅ New user object
   const newUser = {
  id: Date.now(),
  username,
  email,
  password,
  role: "user",
  createdAt: new Date().toLocaleDateString() // ✅ ADD THIS
}

    // ✅ Add user
    existingUsers.push(newUser)

    // ✅ Save to localStorage
    localStorage.setItem("users", JSON.stringify(existingUsers))

    alert("Registered successfully ✅")

    navigate("/login")
  }

  return (
    <div className="authPage">
      <form className="authCard" onSubmit={handleRegister}>

        <h2>Register</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>

      </form>
    </div>
  )
}

export default Register