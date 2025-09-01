import {BrowserRouter,Routes,Route} from "react-router-dom";
import React, { useState } from 'react';
import './App.css';
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Page404 from "./pages/Page404";
import Movies from "./pages/Movies";
import MovieInfo from "./pages/MovieInfo";

function App() {
  const [movieName, setMovieName] = useState("black");

  return (
    <BrowserRouter>
      <Header movieName={movieName} setMovieName={setMovieName}/>
      <Routes>
        <Route path="/" element={<Home movieName={movieName}/>} />
        <Route path="/about" element={<About />} />
        <Route path="/movies" element={<Movies  movieName={movieName} />} />
        <Route path="/movies/:imdbID" element={<MovieInfo />} />
        {/* הגדרת עמוד 404  חייב להיות אחרון ברשימה */}
        <Route path="/*" element={<Page404 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// npm run build - לייצר אפליקציה שעובדת
// שאפשר לעלות לשרת בענן כגון ניטליפי