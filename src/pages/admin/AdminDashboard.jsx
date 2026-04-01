import { Link } from "react-router-dom"
import { useEffect, useState } from "react"

function AdminDashboard() {

  const [users, setUsers] = useState([])
  const [favorites, setFavorites] = useState(0)

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || []
    setUsers(storedUsers)

    // ✅ COUNT ALL FAVORITES FROM ALL USERS
    let totalFav = 0

    storedUsers.forEach((user) => {
      const userFav =
        JSON.parse(localStorage.getItem(`favorites_${user.username}`)) || []

      totalFav += userFav.length
    })

    setFavorites(totalFav)
  }, [])

  return (
    <div className="adminContainer">

      {/* Sidebar */}
      <div className="adminSidebar">
        <h2>👑 Admin</h2>
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/users">Users</Link>
      </div>

      {/* Content */}
      <div className="adminContent">

        <h1>Admin Dashboard</h1>
        <p>Welcome Admin</p>

        <div className="statsRow">
          <div className="adminCard">👤 Users: {users.length}</div>
          <div className="adminCard">⭐ Favorites: {favorites}</div>
        </div>

      </div>

    </div>
  )
}

export default AdminDashboard