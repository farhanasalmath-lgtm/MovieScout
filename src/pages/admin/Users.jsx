function Users(){

 const users = ["user1", "user2", "user3"]

 return(

  <div style={{padding:"40px"}}>

   <h1>Users List</h1>

   {users.map((user,index)=>(
    <p key={index}>{user}</p>
   ))}

  </div>

 )

}

export default Users