import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Amenities from './components/Amenities';
import Rooms from './components/Rooms';
import Tourist from './components/Tourist';
import Footer from './components/Footer';
import Contact from './components/Contact';
import Gallery from './components/Gallery';
import Guide from './components/Guide';

function App() {
  return (
    
<div className="pt-14 min-h-screen bg-slate-300 overflow-x-hidden scroll-smooth">
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <section id="home"><Hero /></section>
                <section id="about"><AboutUs /></section>
                <section id="amenities"><Amenities /></section>
                <section id="rooms"><Rooms /></section>
                <section id="tourist"><Tourist /></section>
                <section id="Guide"><Guide /> </section>
                <section id="contact"><Contact /></section>
                <section id="footer"><Footer /></section>
              </>
            }
          />
          <Route path="/gallery/:roomType" element={<Gallery />} />
        </Routes>
      </div>
  );
}

export default App;
