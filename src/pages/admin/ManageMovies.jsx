import { useState, useEffect } from "react"

function ManageMovies(){

 const [movies,setMovies] = useState([])
 const [title,setTitle] = useState("")
 const [poster,setPoster] = useState("")

 useEffect(()=>{
  const stored = JSON.parse(localStorage.getItem("admin_movies")) || []
  setMovies(stored)
 },[])

 const addMovie = () => {

  const newMovie = {
   id: Date.now(),
   title,
   poster
  }

  const updated = [...movies, newMovie]

  setMovies(updated)
  localStorage.setItem("admin_movies", JSON.stringify(updated))

  setTitle("")
  setPoster("")
 }

 const deleteMovie = (id) => {
  const updated = movies.filter(m => m.id !== id)
  setMovies(updated)
  localStorage.setItem("admin_movies", JSON.stringify(updated))
 }

 return(
  <div style={{padding:"40px"}}>

   <h1>Manage Movies</h1>

   <input placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
   <input placeholder="Poster URL" value={poster} onChange={(e)=>setPoster(e.target.value)} />

   <button onClick={addMovie}>Add Movie</button>

   <div style={{marginTop:"20px"}}>

    {movies.map(movie=>(
     <div key={movie.id}>
      {movie.title}
      <button onClick={()=>deleteMovie(movie.id)}>Delete</button>
     </div>
    ))}

   </div>

  </div>
 )
}

export default ManageMovies