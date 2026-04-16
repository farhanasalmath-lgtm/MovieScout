import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

function Navbar(){

  const navigate = useNavigate()

  const [role,setRole] = useState("")
  const [username,setUsername] = useState("")

  useEffect(() => {

    const updateUser = () => {
      setRole(localStorage.getItem("role"))
      setUsername(localStorage.getItem("username"))
    }

    updateUser()

    window.addEventListener("storage", updateUser)

    return () => {
      window.removeEventListener("storage", updateUser)
    }

  }, [])

  const handleLogout = () => {
    localStorage.removeItem("role")
    localStorage.removeItem("username")

    navigate("/")

    setRole("")
    setUsername("")
  }

  return(

    <nav>

      <h2>MovieScout</h2>

      <div style={{display:"flex", alignItems:"center", gap:"15px"}}>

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
          <div style={{display:"flex", alignItems:"center", gap:"10px"}}>
            <span>Hi, {username}</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}

        {/* ADMIN */}
        {role === "admin" && (
          <div style={{display:"flex", alignItems:"center", gap:"10px"}}>
            <Link to="/admin">Admin</Link>
            <span>Hi, {username}</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}

      </div>

    </nav>

  )
}

export default Navbar