import { Link } from "react-router-dom"

function AdminDashboard(){

 const users = ["user1", "user2", "user3"]

 return(

  <div style={{padding:"40px"}}>

   <h1>Admin Dashboard 👑</h1>

   <p>Welcome Admin</p>

   <h3>Total Users: {users.length}</h3>

   <div style={{marginTop:"20px"}}>
    <Link to="/admin/users">View Users</Link>
   </div>

  </div>

 )

}

export default AdminDashboard