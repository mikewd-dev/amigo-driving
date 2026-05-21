import Home from "./Home";
import About from "./About";
import Prices from "./Prices";
import LessonAreas from "./LessonAreas";
import Bookings from "./Bookings";
import Terms from "./Terms";
import Reviews from "./Reviews";
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';



export default function App() {


  return (
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/prices" element={<Prices />} />
        <Route path="/lesson-areas" element={<LessonAreas />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/reviews" element={<Reviews />} />
      </Routes>
    </BrowserRouter>
  )
}

