import { Link } from "react-router-dom"
import { useState } from "react"

function Login(){

 const [username,setUsername] = useState("")
 const [password,setPassword] = useState("")
 const [error,setError] = useState("")

 const handleLogin = () => {

  if(username.trim() === "" || password.trim() === ""){
   setError("Please enter username and password")
   return
  }

  // ADMIN
  if(username === "admin" && password === "admin"){
   localStorage.setItem("role","admin")
   localStorage.setItem("username","admin")
   window.location.href = "/admin"
  }

  // USER
  else{
   localStorage.setItem("role","user")
   localStorage.setItem("username",username)
   window.location.href = "/"
  }

 }

 return(

  <div className="authPage">

   <div className="authCard">

    <h2>Login</h2>

    {error && <p style={{color:"red"}}>{error}</p>}

    <input 
     type="text"
     placeholder="Username"
     value={username}
     onChange={(e)=>setUsername(e.target.value)}
    />

    <input 
     type="password"
     placeholder="Password"
     value={password}
     onChange={(e)=>setPassword(e.target.value)}
    />

    <button onClick={handleLogin}>Login</button>

    <p>
     Don't have an account? 
     <Link to="/register"> Register</Link>
    </p>

   </div>

  </div>

 )

}

export default Login