import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Register() {

  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleRegister = (e) => {
    e.preventDefault()

    const existingUsers = JSON.parse(localStorage.getItem("users")) || []

    const userExists = existingUsers.find(
      (user) => user.username === username || user.email === email
    )

    if (userExists) {
      alert("Username or Email already exists ❌")
      return
    }

    const newUser = {
      id: Date.now(),
      username,
      email,
      password,
      role: "user",
      createdAt: new Date().toLocaleDateString()
    }

    existingUsers.push(newUser)
    localStorage.setItem("users", JSON.stringify(existingUsers))

    alert("Registered successfully ✅")

    navigate("/login")
  }

  return (
    <div className="authPage">
      <form className="authCard" onSubmit={handleRegister} autoComplete="off">

        <h2>Register</h2>

        {/* Hidden trick inputs */}
        <input type="text" name="fakeuser" style={{display:"none"}} />
        <input type="password" name="fakepass" style={{display:"none"}} />

        <input
          type="text"
          name="realusername"
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          autoComplete="off"
          required
        />

        <input
          type="email"
          name="realemail"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          autoComplete="off"
          required
        />

        <input
          type="password"
          name="realpassword"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          autoComplete="new-password"
          required
        />

        <button type="submit">Register</button>

      </form>
    </div>
  )
}

export default Register