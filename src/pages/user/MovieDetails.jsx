import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"

function MovieDetails(){

 const { id } = useParams()

 const [movie,setMovie] = useState(null)
 const [trailer,setTrailer] = useState(null)
 const [cast,setCast] = useState([])

 useEffect(()=>{

  const fetchMovie = async()=>{

   // ===== MOVIE DETAILS =====
   const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=20d537bc6a0bba7fc21a41cad37fbaeb`
   )

   const data = await res.json()
   setMovie(data)

   // ===== TRAILER =====
   const videoRes = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/videos?api_key=20d537bc6a0bba7fc21a41cad37fbaeb`
   )

   const videoData = await videoRes.json()

   const trailerVideo = videoData.results.find(
    (vid)=>vid.type==="Trailer" && vid.site==="YouTube"
   )

   setTrailer(trailerVideo)

   // ===== CAST =====
   const castRes = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/credits?api_key=20d537bc6a0bba7fc21a41cad37fbaeb`
   )

   const castData = await castRes.json()
   setCast(castData.cast.slice(0,10))

  }

  fetchMovie()

 },[id])

 if(!movie) return <p>Loading...</p>

 return(

  <div className="movieDetailsPage">

   {/* ===== BACKDROP HEADER ===== */}

   <div
    className="movieBackdrop"
    style={{
     backgroundImage:`url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
    }}
   >

    <div className="backdropOverlay">

     <div className="movieInfo">

      <img
       src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
       alt={movie.title}
      />

      <div>

       <h1>{movie.title}</h1>

       <p><strong>⭐ Rating:</strong> {movie.vote_average}</p>

       <p><strong>Release:</strong> {movie.release_date}</p>

       <p className="overview">{movie.overview}</p>

      </div>

     </div>

    </div>

   </div>


   {/* ===== TRAILER SECTION ===== */}

   {trailer && (

    <div className="trailerSection">

     <h2>Trailer</h2>

     <div className="trailerWrapper">

      <iframe
       src={`https://www.youtube.com/embed/${trailer.key}`}
       title="Movie Trailer"
       allowFullScreen
      ></iframe>

     </div>

    </div>

   )}


   {/* ===== CAST SECTION ===== */}

   <div className="castSection">

    <h2>Cast</h2>

    <div className="castContainer">

     {cast.map(actor => (

      <div key={actor.id} className="actorCard">

       <img
        src={
         actor.profile_path
         ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
         : "https://via.placeholder.com/200x300"
        }
        alt={actor.name}
       />

       <p>{actor.name}</p>

      </div>

     ))}

    </div>

   </div>

  </div>

 )

}

export default MovieDetails