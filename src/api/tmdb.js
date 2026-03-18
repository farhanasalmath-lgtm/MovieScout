const API_KEY = "20d537bc6a0bba7fc21a41cad37fbaeb"
const BASE_URL = "https://api.themoviedb.org/3"

// SEARCH MOVIES
export const searchMovies = async (title) => {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${title}`
  )
  const data = await res.json()
  return data.results
}

// TRENDING MOVIES
export const getTrendingMovies = async () => {
  const res = await fetch(
    `${BASE_URL}/trending/movie/day?api_key=${API_KEY}`
  )
  const data = await res.json()
  return data.results
}

// MOVIE DETAILS
export const getMovieDetails = async (id) => {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
  )
  const data = await res.json()
  return data
}

// MOVIE TRAILER
export const getMovieTrailer = async (id) => {
  const res = await fetch(
    `${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`
  )
  const data = await res.json()
  return data.results
}

// MOVIE CAST
export const getMovieCast = async (id) => {
  const res = await fetch(
    `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`
  )
  const data = await res.json()
  return data.cast
}

// GENRES
export const getGenres = async () => {
  const res = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
  )
  const data = await res.json()
  return data.genres
}