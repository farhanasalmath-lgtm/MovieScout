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
  localStorage.clear()
  window.location.href = "/"
 }

 return(

  <nav>

   <h2>MovieScout</h2>

   <div>

    <Link to="/">Home</Link>
    <Link to="/favorites">Favorites</Link>

    {/* NOT LOGGED */}
    {!role && (
      <>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </>
    )}

    {/* USER */}
    {role === "user" && (
      <>
        <span style={{marginLeft:"20px"}}>Hi, {username}</span>
        <button onClick={handleLogout}>Logout</button>
      </>
    )}

    {/* ADMIN */}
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