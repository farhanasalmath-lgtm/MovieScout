import { useEffect, useState } from "react"
import MovieCard from "../../components/MovieCard"

function Favorites(){

 const [movies,setMovies] = useState([])

 useEffect(()=>{

  const username = localStorage.getItem("username")

  if(!username) return

  const stored = JSON.parse(
   localStorage.getItem(`favorites_${username}`)
  ) || []

  setMovies(stored)

 },[])

 return(

  <div>

   <h2 className="sectionTitle">My Favorites</h2>

   <div className="movieContainer">

    {movies.length === 0 ? (
      <p style={{textAlign:"center"}}>No favorites yet</p>
    ) : (
      movies.map(movie=>(
        <MovieCard key={movie.id} movie={movie}/>
      ))
    )}

   </div>

  </div>

 )

}

export default Favorites