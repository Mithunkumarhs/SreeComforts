import React from "react";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import villa1 from "../assets/TwoBHK/villa1.jpg";
import villa2 from "../assets/TwoBHK/villa2.jpg";
import villa3 from "../assets/TwoBHK/villa3.JPG";
import villa4 from "../assets/TwoBHK/villa4.jpg";
import vbr from "../assets/TwoBHK/Brr1.jpg"
import room1 from '../assets/SuperDelux/Room1.jpg'
import room2 from '../assets/SuperDelux/Room2.jpg'
import room3 from '../assets/SuperDelux/Room3.jpg'
import room4 from '../assets/SuperDelux/Room4.jpg'
import br1 from '../assets/SuperDelux/Bathroom1.jpg'
import br2 from '../assets/SuperDelux/Bathroom2.jpg'
import queen1 from '../assets/Delux/Queen1.jpg'
import queen2 from '../assets/Delux/Queen2.jpg'
import twin1 from '../assets/Delux/Twin1.jpg'
import twin2 from '../assets/Delux/Twin2.jpg'
import b1 from '../assets/Delux/Bathroom1.jpg'
import b2 from '../assets/Delux/Bathroom2.jpg'

const SD = [room1, room2, room3, room4, br1, br2];
const Delux = [queen1, queen2, twin1, twin2, b1, b2];
const BHK = [villa1, villa2, villa3, villa4, vbr];

export default function Rooms() {
const navigate = useNavigate();

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: false,
  };

  return (
    <section
      className="flex justify-center bg-gradient-to-t from-[#7e9bc0] via-slate-950 to-[#7e9bc0] text-[#b0c2d0] py-12  w-auto"
      id="rooms"
    >
      <div className="max-w-7xl mx-auto grid gap-12">
        <h5 className="text-4xl font-FacultyGlyphic tracking-wider text-center text-[#500e0e] underline">
          Explore Hotel Sree-Comforts, 
          <br /> Kushalnagara. 
        </h5>
        <p className="text-lg p-6 lg:p-0 text-center text-[#500e0e] font-semibold">
          Hotel Sree comforts Kushalnagara offers budget-friendly accommodations
          with modern amenities, including 2BHK House, Deluxe Ac Rooms and
          Deluxe Non-Ac Rooms.
        </p>
        
        {/* Super Deluxe Room */}
        <div className="flex flex-col lg:flex-row-reverse mx-2 items-center gap-6 bg-[#4a5869] rounded-6xl shadow-2xl shadow-black p-6">
          <div className="lg:w-1/2">
            <h3 className="flex text-4xl text-shadow-lg text-black font-bold mb-4 justify-center ">Deluxe AC</h3>
            <p className="leading-relaxed font-FiraSans font-semibold text-lg p-6 lg:p-0 text-center text-[#7e9bc0]">
              Indulge in elevated comfort with our Deluxe Ac Rooms — a perfect blend of modern elegance and serene Coorg charm. 
              Thoughtfully designed with warm interiors, plush bedding, and ambient lighting, each room offers a ideal for relaxation. 
              Enjoy stunning views of the lush surroundings, premium amenities like flat-screen TV, complimentary Wi-Fi, wardrobe space, 
              and spotless bathrooms with 24/7 hot water. Whether you're traveling for leisure or business, 
              our Deluxe AC rooms promise a luxurious and restful stay in the heart of Kushalnagara.
            </p>
            <div className="flex justify-center align-middle">
              <button
               onClick={() => navigate('/gallery/super')}
              className="flex justify-center mt-6 bg-[#7e9bc0] text-white px-10 py-2 rounded-full text-lg font-semibold shadow-lg hover:bg-slate-300 transition duration-300"
              >
                Explore
              </button>
            </div>
          </div>
          {/* Slider section */}
          <div className="lg:w-[600px] w-96">
            <Slider {...settings}>
              {SD.map((img, index) => (
                <div key={index} className="p-2 mr-10">
                  <img
                    src={img}
                    alt={`Super Delux Room ${index + 1}`}
                    className="w-fit h-[300px] md:h-[400px] object-cover lg:rounded-tl-10xl lg:rounded-br-10xl shadow-xl shadow-gray-700 cursor-pointer"
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>

        {/* Deluxe Non-AC Room */}
        <div className="flex flex-col lg:flex-row mx-2 items-center gap-6 bg-[#4a5869] rounded-6xl shadow-2xl shadow-black p-6">
          <div className="lg:w-1/2">
            <h3 className="flex text-4xl text-shadow-lg text-black font-bold mb-4 justify-center ">Deluxe Non‑AC</h3>
            <p className="leading-relaxed font-FiraSans font-semibold text-lg p-6 lg:p-0 text-center text-[#7e9bc0]">
              Designed for comfort and affordability, our Deluxe Non-AC Rooms offer a relaxing stay without compromising on 
              convenience. Perfect for families, solo travelers, or small groups, these rooms are available with your choice of a 
              cozy queen-size bed or twin beds. Thoughtfully furnished with clean interiors, and essential amenities, 
              every room provides a peaceful retreat after a day exploring Coorg. Enjoy a comfortable night’s rest, 24/7 hot water, 
              LED TV, and attentive housekeeping — all at a budget-friendly rate.
            </p>
            <div className="flex justify-center align-middle">
              <button
               onClick={() => navigate('/gallery/delux')}
               className="flex justify-center mt-6 bg-[#7e9bc0] text-white px-10 py-2 rounded-full text-lg font-semibold shadow-lg hover:bg-slate-300 transition duration-300"
              >
               Explore
              </button>
            </div>
          </div>

          {/* Slider section */}
          <div className="lg:w-[600px] w-96">
            <Slider {...settings}>
              {Delux.map((img, index) => (
                <div key={index} className="p-2 mr-10">
                  <img
                    src={img}
                    alt={`Delux Room ${index + 1}`}
                    className="w-fit h-[300px] md:h-[400px] object-cover lg:rounded-tr-10xl lg:rounded-bl-10xl shadow-xl shadow-gray-700 cursor-pointer"
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>

        {/* 2BHK Room with Slider */}
        <div className="flex flex-col lg:flex-row justify-center mx-2 gap-6 bg-[#4a5869] rounded-4xl shadow-2xl shadow-black p-6">
          <div className="lg:w-1/2">
            <h3 className="flex text-shadow-lg text-black text-4xl font-bold mb-4 justify-center ">
              2‑BHK VILLA
            </h3>
            <p className="leading-relaxed font-FiraSans font-semibold text-lg text-center text-[#7e9bc0]">
               Step into your private escape with our spacious 2-BHK Villa — the perfect blend of homely comfort and 
               scenic charm. Designed for families and groups, this villa offers the privacy you crave, complete with cozy living spaces. 
               Whether you're sipping morning coffee with a view or enjoying a quiet evening under the stars, our villa delivers a relaxing and memorable stay. Ideal for both luxury seekers and 
               budget-conscious travelers looking to explore Coorg in comfort and style.</p>
            <div className="flex justify-center align-middle">
              <button
               onClick={() => navigate('/gallery/2bhk')}
               className="flex justify-center mt-6 bg-[#7e9bc0] text-white px-10 py-2 rounded-full text-lg font-semibold shadow-lg hover:bg-slate-300 transition duration-300"
              >
               Explore
              </button>
            </div>
            
          </div>

          {/* Slider section */}
          <div className="lg:w-[600px] w-96">
            <Slider {...settings}>
              {BHK.map((img, index) => (
                <div key={index} className="p-2 mr-10">
                  <img
                    src={img}
                    alt={`2BHK Room ${index + 1}`}
                    className=" w-fit h-[300px] md:h-[400px] object-cover lg:rounded-tr-10xl lg:rounded-bl-10xl shadow-xl shadow-gray-700 cursor-pointer"
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>


      </div>
    </section>
  );
}
