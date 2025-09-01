import MovieItem from '../components/MovieItem';
import React, { useState,useEffect  } from "react";

export default function Movies({ allMovies,movieName }) {
  const [title, setTitle] = useState("");
  
  useEffect(() => {
    if (allMovies.length !== 0) 
      setTitle(`${movieName} כל הסרטים בעלי השם`);    
  }, [allMovies, movieName]);

  return (
    <div className='container'>
      <h2 style={{ textAlign: "center" }}>{title}</h2>
      <br />
      <div className='row' style={{backgroundColor:"rgba(12, 41, 25, 1)"}}>
        { allMovies?.map(item => {
          return (
            <MovieItem key={item.imdbID} item={item} />
          )
        })}
      </div>
    </div>
  )
}
