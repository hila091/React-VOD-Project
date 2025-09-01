import { Link } from 'react-router-dom';
import React from "react";


export default function Header({ movieName, setMovieName }) {

function showResult(){
    const value = document.getElementById("searchBox").value;
    if(value!=="")
      setMovieName(value);
  }

  return (
    <header className='container-fluid d-flex justify-content-between align-items-center' 
    style={{backgroundColor:"rgba(36, 113, 71, 1)", position:"fixed", zIndex:"1000",height: "10vh"}}>
      
    <div className="d-flex align-items-center">
      <img src="/searchIcon.png" alt="searchingIcon" style={{width:"6vh", height:"6vh"}} onClick={showResult} />
      <input id='searchBox' type="text"  placeholder="חפש שם סרט"
      style={{width:"40vh", height:"7vh",backgroundColor:"rgba(108, 216, 78, 1)", marginLeft:"3vh", borderRadius:"15px", textAlign:"right"}}/>
    </div>


      <div className='d-flex align-items-center'>
        {/* nav - הלינקים שיופיעו בו 
        חשובים למנועי חיפוש ול AI */}
        <nav>
          {/* list-inline - דואג להוריד את הנקודות
          h-100 - נותן את הגובה של האבא */}
          <ul className='list-inline d-flex h-100 align-items-center mb-0'>
            <li><Link to="/movies" >כל הסרטים</Link></li>
            <li><Link to="/about" >אודות</Link></li>
            <li><Link to="/" >ראשי</Link></li>
          </ul>
        </nav>

        <div className='logo me-3'>
        <img src="/logo.ico" alt="לוגו" style={{width:"12vh", height:"12vh"}} />
        </div>

      </div>
    </header>
  )
}
