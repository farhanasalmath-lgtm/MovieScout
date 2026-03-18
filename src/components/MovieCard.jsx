import { Link } from "react-router-dom"

function MovieCard({ movie }){

 const addToFavorites = (e) => {

  e.preventDefault()

  const username = localStorage.getItem("username")

  // ❗ check login
  if(!username){
   alert("Please login first")
   return
  }

  // ✅ get user-specific favorites
  const saved = JSON.parse(
   localStorage.getItem(`favorites_${username}`)
  ) || []

  // ❗ check duplicate
  const exists = saved.find((m)=>m.id === movie.id)

  if(exists){
   alert("Already in favorites ❤️")
   return
  }

  // ✅ add movie
  saved.push(movie)

  localStorage.setItem(
   `favorites_${username}`,
   JSON.stringify(saved)
  )

  alert("Added to favorites ❤️")
 }

 return(

  <Link to={`/movie/${movie.id}`}>

   <div className="movieCard">

    {/* ===== MOVIE POSTER ===== */}
    <img
     src={
      movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "https://via.placeholder.com/300"
     }
     alt={movie.title}
    />

    {/* ===== OVERLAY ===== */}
    <div className="movieOverlay">

     <h3>{movie.title}</h3>

     <p>{movie.release_date}</p>

     <button onClick={addToFavorites}>
      ❤️ Favorite
     </button>

    </div>

   </div>

  </Link>

 )

}

export default MovieCard