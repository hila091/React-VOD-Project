import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';

export default function MovieInfo() {
  const [item, setItem] = useState({});
  const [loading, setLoading] = useState(false);
  const params = useParams();
  
  useEffect(() => {
  const doApi = async () => {
    const url =`https://www.omdbapi.com/?i=${params.imdbID}&apikey=5a292f28`
    try {
      setLoading(true)
      const resp = await axios.get(url);
      // resp.data = בבקשת אקסיוס המידע הסופי מופיע במאפיין דאטא
      // console.log(resp.data.items)
      // const filter_ar = resp.data.items.filter(item => {
      // find -> דומה לפילטר , אבל מחזיר רק את האובייקט הראשון שמוצא
      setItem(resp.data); // כאן נשמר האובייקט המלא של הסרט
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);

    }

  };
    doApi();
  }, [params.imdbID])


  return (
    <div className='container text-center' style={{ padding:"2vh"}}>
      {/* להציג טעינה */}
      {loading && <h2 className='text-danger'>Loading...</h2>}
      <div className="d-flex justify-content-between position-relative">
        <Link to="/" className='btn btn-danger mt-3 start-0'>Back to list</Link>
        <h2  className="position-absolute start-50 translate-middle-x">{item.Title}</h2>
      </div>
      
      
      <div style={{marginTop:"4vh", display:"flex"}}>
      
      <div style={{width:"70%", textAlign:"left"}}>
      <p>Genre type - {item.Genre} | Suitable for {item.Rated?.substring(3)}+  | {item.Runtime} | Release date: {item.Released} </p>
      <hr />
      <p>{item.Plot}</p>
      <hr />
      <span>Director: {item.Director} |  Writer: {item.Writer}</span>
      <span>Actors: {item.Actors} </span>
      <span>Language: {item.Language} | Produced in {item.Country}</span>
      <span>{item.Awards}</span>
      <br /> <br />    
      <span>Ratings: {item.Ratings?.map(rating => `${rating.Source}: ${rating.Value}`).join(" , ")}</span>
      <span>Metas Score: {item.Metascore} ,IMDb Score: {item.imdbRating} from {item.imdbVotes} voters.</span>
      <br /> 
      <span>Box office revenue: {item.BoxOffice}</span>
      </div>
      
      <div style={{width:"80vh", height:"100vh"}}>
      <img src={item.Poster} style={{width:"100%", height:"100%",objectFit: "contain"}} alt={item.Title} />
      </div>

      
      </div>
      
    </div>
  )
}

// לפי האיי די שקיבלנו בפארמס בעמוד
// תציגו את המידע של הסרט שכרגע מופיע
// תציגו את
// OVERVIEW , TITLE , backdrop_path,
// vote_average, vote_count
// כפתור חזור