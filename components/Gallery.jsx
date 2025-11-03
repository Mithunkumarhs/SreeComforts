import React from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

import villa1 from "../assets/TwoBHK/villa1.jpg";
import villa2 from "../assets/TwoBHK/villa2.jpg";
import villa3 from "../assets/TwoBHK/villa3.JPG";
import villa4 from "../assets/TwoBHK/villa4.jpg";
import vbr from "../assets/TwoBHK/Brr1.jpg"

import room1 from '../assets/SuperDelux/Room1.jpg';
import room2 from '../assets/SuperDelux/Room2.jpg';
import room3 from '../assets/SuperDelux/Room3.jpg';
import room4 from '../assets/SuperDelux/Room4.jpg';
import br1 from '../assets/SuperDelux/Bathroom1.jpg';
import br2 from '../assets/SuperDelux/Bathroom2.jpg';

import queen1 from '../assets/Delux/Queen1.jpg';
import queen2 from '../assets/Delux/Queen2.jpg';
import twin1 from '../assets/Delux/Twin1.jpg';
import twin2 from '../assets/Delux/Twin2.jpg';
import b1 from '../assets/Delux/Bathroom1.jpg';
import b2 from '../assets/Delux/Bathroom2.jpg';

const map = {
  "2bhk": {
    title: "2BHK Rooms",
    Images: [villa1, villa2, villa3, villa4, vbr],
  },
  "super": {
    title: "Deluxe AC Rooms",
    Images: [room1, room2, room3, room4, br1, br2],
  },
  "delux": {
    title: "Deluxe Non-AC Room",
    Images: [queen1, queen2, twin1, twin2, b1, b2],
  },
};

const Gallery = () => {
  const { roomType } = useParams();
  const gallery = map[roomType?.toLowerCase()];

  if (!gallery) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-2xl font-bold">
         Invalid Room Type
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-300 py-12 px-6">
        <div className='flex mt-4 lg:mt-16 justify-center '> 
            <h1 className='text-6xl font-FacultyGlyphic font-extrabold'>Gallery</h1>
        </div>

        <div className="flex justify-start mb-6">
        <div className="flex justify-start mb-6 relative z-10">
          <Link to="/#rooms" className="text-black hover:bg-[#a31f1a] transition px-4 py-2 rounded-md">
          ⬅ Back to Rooms
          </Link>
        </div>
    </div>
        
      <h1 className="text-4xl font-bold text-center mt-10 lg:mt-14 text-[#500e0e] mb-10 underline">
        {gallery.title}
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {gallery.Images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Room ${index + 1}`}
            className="rounded-xl shadow-lg hover:scale-105 transition duration-300 object-cover"
          />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
