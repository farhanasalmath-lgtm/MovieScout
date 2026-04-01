import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function Users() {

  const [users, setUsers] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || []
    setUsers(storedUsers)
  }, [])

  const handleDelete = (id) => {

    if (!window.confirm("Delete this user?")) return

    const updatedUsers = users.filter((user) => user.id !== id)

    setUsers(updatedUsers)
    localStorage.setItem("users", JSON.stringify(updatedUsers))
  }

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(search.toLowerCase())
  )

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

        <h2>Registered Users</h2>

        {/* 🔍 SEARCH */}
        <input
          className="adminSearch"
          placeholder="Search users..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <h3>Total Users: {filteredUsers.length}</h3>

        {filteredUsers.length === 0 ? (
          <p>No users found</p>
        ) : (
          filteredUsers.map((user) => {

            const favCount =
              JSON.parse(localStorage.getItem(`favorites_${user.username}`))
                ?.length || 0

            return (
              <div key={user.id} className="userCard">

                {/* LEFT SIDE */}
                <div className="userInfo">
                  <h3>👤 {user.username}</h3>
                  <p>{user.email}</p>

                  <div className="userMeta">
                    <span>📅 {user.createdAt || "N/A"}</span>
                    <span>⭐ {favCount} favorites</span>
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <button
                  className="deleteBtn"
                  onClick={() => handleDelete(user.id)}
                >
                  🗑 Delete
                </button>

              </div>
            )
          })
        )}

      </div>

    </div>
  )
}

export default Users