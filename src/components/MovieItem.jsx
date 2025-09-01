import React from 'react'
import { Link } from 'react-router-dom'
import './MovieItem.css';


export default function MovieItem({item}) {
  return (
    <div className='col-lg-3 border p-2 movie-card'>
      <img src={item.Poster} className="movie-image" alt={`the movie ${item.Title} is not found`} />
      <h4>{item.Title}</h4>
      <div>Release date: {item.Year}</div>

      <Link to={`/movies/${item.imdbID}`} className='btn btn-dark mt-2 overlay-btn'>More info</Link>
    </div>
  )
}





// netlify.com - להרשם