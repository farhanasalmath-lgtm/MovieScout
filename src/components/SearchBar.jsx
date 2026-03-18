import { useState } from "react"

function SearchBar({ searchMovies }){

 const [title,setTitle] = useState("")

 const handleSubmit = (e) => {

  e.preventDefault()

  if(!title.trim()) return

  searchMovies(title)

 }

 return(

  <form className="searchBox" onSubmit={handleSubmit}>

   <input
    type="text"
    placeholder="Search movies..."
    value={title}
    onChange={(e)=>setTitle(e.target.value)}
   />

   <button type="submit">
    Search
   </button>

  </form>

 )

}

export default SearchBar    