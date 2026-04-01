import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

function Navbar(){

 const navigate = useNavigate()

 const [role,setRole] = useState("")
 const [username,setUsername] = useState("")

 useEffect(()=>{
  setRole(localStorage.getItem("role"))
  setUsername(localStorage.getItem("username"))
 },[])

 const handleLogout = () => {
  // ✅ ONLY remove login info
  localStorage.removeItem("role")
  localStorage.removeItem("username")

  navigate("/") // better than reload
 }

 return(

  <nav>

   <h2>MovieScout</h2>

   <div>

    <Link to="/">Home</Link>
    <Link to="/favorites">Favorites</Link>

    {!role && (
      <>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </>
    )}

    {role === "user" && (
      <>
        <span style={{marginLeft:"20px"}}>Hi, {username}</span>
        <button onClick={handleLogout}>Logout</button>
      </>
    )}

    {role === "admin" && (
      <>
        <Link to="/admin">Admin</Link>
        <span style={{marginLeft:"20px"}}>Hi, {username}</span>
        <button onClick={handleLogout}>Logout</button>
      </>
    )}

   </div>

  </nav>

 )
}

export default Navbar