import React from 'react';
import Slider from 'react-slick';
import main_1 from '../assets/Main/main_1.jpg';
import main_2 from '../assets/Main/main_2.jpg';
import main_3 from '../assets/Main/main_3.jpg';
import main_4 from '../assets/Main/main_4.jpg';
import main_5 from '../assets/Main/main_5.jpg';
import main_6 from '../assets/Main/main_6.jpg';
import main_7 from '../assets/Main/main_7.png';
import main_8 from '../assets/Main/main_8.png';

const images = [main_1, main_2, main_3, main_4, main_5, main_6, main_7, main_8];

const Hero = () => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true, // fixed typo
    autoplaySpeed: 6000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: false,
  };

  return (
    <section className="mt-2  p-3 lg:p-0 mr-0 lg:mr-10 w-full overflow-hidden">
      <div className="mx-auto w-full lg:w-[1500px] h-[300px] lg:h-[750px] rounded-3xl">
        <Slider {...settings}>
          {images.map((img, index) => (
            <div key={index} className="px-1"> 
              <img
                src={img}
                alt={`Slide ${index + 1}`}
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Hero;
