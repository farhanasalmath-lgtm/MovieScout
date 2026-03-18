import { useState, useEffect } from "react"
import SearchBar from "../../components/SearchBar"
import MovieList from "../../components/MovieList"

function Home(){

 const [movies,setMovies] = useState([])
 const [topRated,setTopRated] = useState([])

 // 🔍 SEARCH MOVIES
 const searchMovies = async(title)=>{

  const url = `https://api.themoviedb.org/3/search/movie?api_key=20d537bc6a0bba7fc21a41cad37fbaeb&query=${title}`

  const response = await fetch(url)
  const data = await response.json()

  setMovies(data.results || [])
 }

 // ⭐ TOP RATED MOVIES
 const fetchTopRated = async()=>{

  const res = await fetch(
   `https://api.themoviedb.org/3/movie/top_rated?api_key=20d537bc6a0bba7fc21a41cad37fbaeb`
  )

  const data = await res.json()

  setTopRated(data.results || [])
 }

 // LOAD WHEN PAGE OPENS
 useEffect(()=>{
  fetchTopRated()
 },[])

 return(

  <div>

   {/* ===== HERO ===== */}
   <div className="hero">
    <div className="heroContent">
     <h1>MovieScout</h1>
     <p>Discover your favorite movies instantly</p>
     <SearchBar searchMovies={searchMovies}/>
    </div>
   </div>

   {/* ===== SEARCH RESULTS ===== */}
   {movies.length > 0 && (
    <>
     <h2 className="sectionTitle">Search Results</h2>
     <MovieList movies={movies}/>
    </>
   )}

   {/* ===== TOP RATED ===== */}
   <h2 className="sectionTitle">⭐ Top Rated Movies</h2>
   <MovieList movies={topRated}/>

  </div>

 )
}

export default Home