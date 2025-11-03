import React from 'react';
import Air1 from '../assets/Guide/Air1.png';
import Bus from '../assets/Guide/Bus.png';
import Train from '../assets/Guide/Train.png';

const guide = [
  {
    name: "Airport",
    image: Air1,
    info:[
      "Bangalore International Airport (261 km), ", 
      "Mangalore International Airport (147 km), ", 
      "Mysore Airport (101 km)."

    ]
  },
  {
    name: "Bus Stand",
    image: Bus,
    info: ["Kushalnagara Bus Stand (500 m), ", 
           "Madikeri Bus Stand (31 Km)."]
  },
  {
    name: "Railway Station",
    image: Train,
    info: ["Mysore Railway Station (88 km), ", 
          "Bangalore Railway Station (219 Km)."]
  },
];

const Guide = () => {
  return (
    <section id="guide" className="py-14 px-6 md:px-10 mb-3">
  <h2 className="text-3xl text-[#7e9bc0] font-extrabold font-FacultyGlyphic tracking-wider text-center uppercase">
    Travel Guide
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-10 mt-14 justify-center">
    {guide.map((place, index) => (
      <div
        key={index}
        className="flex flex-col items-center p-6 text-center text-[#1e1b24] hover:scale-105 transition"
      >
        <img
          src={place.image}
          alt={place.name}
          className="w-auto h-56 object-contain mb-6"
        />

        <h3 className="text-3xl font-bold mb-2 text-slate-800">
          {place.name}
        </h3>

        {/* First info */}
        <p className="text-slate-950 text-md leading-relaxed">
          {place.info[0]}
        </p>

        {/* Rest below */}
        <div >
          {place.info.slice(1).map((extra, i) => (
            <p key={i} className="text-slate-950 text-md leading-relaxed">
              {extra}
            </p>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>

  );
};

export default Guide;
