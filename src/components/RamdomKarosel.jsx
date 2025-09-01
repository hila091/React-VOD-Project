import React from 'react';
/* כאן רציתי לעשות קומפוננטה שהיא תציג בדף בית קרוסלה \
   הקומפוננטה מקבלת את הרשימת סרטים ובוחרת חמישה מתוכםם ומציגה רק את התמונות שלהן
   בהמשך אפשר לשנות את זה לחמשת הסרטים האחרונים שיצאו או הסרטים הכי נצפים וכו וכו
*/
export default function MovieCarousel({ allMovies }) {
  if (!allMovies || allMovies.length === 0) return null;
  const fiveRandoms= []; let alreadySelected=[]; let randomIndex;
  for (let i=0; i< 5; i++){
    randomIndex= Math.floor(Math.random() * allMovies.length);
    while (alreadySelected.includes(randomIndex))
        randomIndex= Math.floor(Math.random() * allMovies.length);
    fiveRandoms.push(allMovies[randomIndex]);
    alreadySelected.push(randomIndex);
  }

  return (
    <div id="movieCarousel" className="carousel slide" data-bs-ride="carousel" >
   
    <div  className="carousel-inner">  {fiveRandoms.map((movie, index) => (
    <div key={movie.imdbID} className={`carousel-item ${index === 0 ? 'active' : ''}`} style={{textAlign: "center", marginTop:"5vh"}}>
      <img src={movie.Poster} alt={`the movie ${movie.Title} is not found`} 
           style={{ maxWidth: "80%",maxHeight: "70vh", objectFit: "contain",display: "inline-block", margin: "0 auto", marginBottom:"90px"}}/>
    <div className="carousel-caption d-none d-md-block"> <h4>{movie.Title}</h4></div> 
    </div>
    ))}
    </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#movieCarousel" data-bs-slide="prev" >
        <span className="carousel-control-prev-icon" aria-hidden="true" ></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#movieCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
  
    </div>
  );
}
