import React from "react";
import {Routes,Route,} from "react-router-dom";
import Home from "./pages/Home.jsx"
import Navbar from "./pages/Navbar.jsx";
import Watchlist from "./pages/Watchlist.jsx"

function App() {
  return (
    <>
      
    <Navbar/>
    <Routes>  
      <Route path="/" element={<Home/>}/>
      <Route path="/Watchlist" element={<Watchlist/>}/>
    </Routes>
      
    </>
  )
}

export default App;

