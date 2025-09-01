import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Movies from './Movies'
import RamdomKarosel from '../components/RamdomKarosel';

/* אוקיי אז כאן היתה לי בעיה כי הקומפוננטת קרוסלה היתה צריכה לקבל את הרשימת סרטים
   מנגד גם הקומפוננטת סרטים שמציגה את הסרטים גם צריכה את רשימת הסרטים והיא עושה ייבוא לעצמה עם api מתאים
   אבל, ובעתיד זה גם יותר נכון ככה לדעתי אם ארצה להשתמש בעוד רכיבים שצריכים את הרשימת סרטים הזאת 
   יהיה לי יותר נוח לייבא אותה כאן ואז לתת את הרשימת סרטים כפרמטר לקומפוננטות שצריכות אותה
*/


export default function Home({ movieName }) {
  const [allMovies, setMovies] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
     const fetchMovies = async () => {
      try {
        const url = `https://www.omdbapi.com/?s=${movieName}&apikey=5a292f28`;
        const resp = await axios.get(url);

        if (resp.data.Response === "False") {
          setMovies([]);
          setError(`${movieName} לא נמצאו סרטים עם השם`);
        } else {
          setMovies(resp.data.Search);
          setError('');
        }
      } catch (err) {
        setMovies([]);
        setError("אירעה שגיאה בשרת. נסה שוב מאוחר יותר.");
      }
    }
    fetchMovies();
  }, [movieName]);

  return (
    <div className='Home' style={{position: "relative",top:"20vh"}}>
      {error && <h5 className='text-danger' style={{textAlign:"right"}}>{error}</h5>}
      <RamdomKarosel allMovies={allMovies} />
      <br />
      <hr />
      <Movies allMovies={allMovies} movieName={movieName}/>
    </div>
  )
}
