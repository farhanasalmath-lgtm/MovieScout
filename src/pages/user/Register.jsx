import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

function Register(){

 const [username,setUsername] = useState("")
 const [email,setEmail] = useState("")
 const [password,setPassword] = useState("")

 const navigate = useNavigate()

 const handleRegister = () => {

  if(!username || !email || !password){
   alert("Fill all fields")
   return
  }

  const users = JSON.parse(localStorage.getItem("users")) || []

  const newUser = {
   id: Date.now(),
   username,
   email,
   password
  }

  users.push(newUser)

  localStorage.setItem("users", JSON.stringify(users))

  alert("Registered successfully!")
  navigate("/login")
 }

 return(
  <div className="authPage">
   <div className="authCard">
    <h2>Create Account</h2>

    <input placeholder="Username" onChange={(e)=>setUsername(e.target.value)} />
    <input placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
    <input placeholder="Password" type="password" onChange={(e)=>setPassword(e.target.value)} />

    <button onClick={handleRegister}>Register</button>

    <p>Already have an account? <Link to="/login">Login</Link></p>
   </div>
  </div>
 )
}

export default Register