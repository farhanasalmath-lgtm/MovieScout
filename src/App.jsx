import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"

import Home from "./pages/user/Home"
import Login from "./pages/user/Login"
import Register from "./pages/user/Register"
import Favorites from "./pages/user/Favorites"
import MovieDetails from "./pages/user/MovieDetails"

import AdminDashboard from "./pages/admin/AdminDashboard"
import Users from "./pages/admin/Users"


function App(){

 const role = localStorage.getItem("role")

 return(

  <BrowserRouter>

   <Navbar/>

   <Routes>

    {/* ===== USER ===== */}
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/favorites" element={<Favorites/>}/>
    <Route path="/movie/:id" element={<MovieDetails/>}/>

    {/* ===== ADMIN ===== */}
    <Route 
     path="/admin" 
     element={role === "admin" ? <AdminDashboard/> : <Login/>}
    />

    <Route 
     path="/admin/users" 
     element={role === "admin" ? <Users/> : <Login/>}
    />

   </Routes>

  </BrowserRouter>

 )
}

export default App