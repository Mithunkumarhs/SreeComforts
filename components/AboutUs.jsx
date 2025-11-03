import React from 'react'

const AboutUs = () => {
  return (
    <div className='mt-0 lg:mt-6'>
        <h1 className="text-3xl md:text-8xl text-[#500e0e] font-extrabold text-center tracking-widest uppercase custom-shadow">
        Welcome to Coorg
      <style> {`
       .custom-shadow {
          text-shadow: 2px 2px 2px rgba(0, 0, 0, 70);
        }
        @media (min-width: 1024px) {
          .custom-shadow {
          text-shadow: 4px 6px 3px rgba(0, 0, 0, 75);
          }
         }
    `   } </style>
       </h1>

      <div className="mx-2 mb-3 w-auto h-auto">
        <p className="min-w-full text-center font-poppins text-black tracking-wider mt-4 p-4 leading-loose text-xl">
          Coorg, also known as Kodagu, is a popular tourist destination in Karnataka, India, due to its stunning natural beauty, pleasant climate, and rich cultural heritage. It's often referred to as the "Scotland of India" or the "Kashmir of South India" for its picturesque hills, lush green landscapes, and misty weather, making it a favorite for those seeking a break from city life. 
        </p>
      </div>

      <h2 className="text-3xl md:text-7xl text-[#500e0e] font-extrabold text-center underline tracking-widest mt-8 lg:mt-10 font-FacultyGlyphic uppercase custom-shadow">
        SREE COMFORTS
      <style> {`
       .custom-shadow {
          text-shadow: 2px 2px 2px rgba(0, 0, 0, 70);
        }
        @media (min-width: 1024px) {
          .custom-shadow {
          text-shadow: 4px 6px 3px rgba(0, 0, 0, 75);
          }
         }
    `   } </style>
       </h2>


      <div className="bg-[#7e9bc0] flex lg:rounded-xl mb-2 p-4 lg:mx-2  mt-4 lg:mt-8 justify-center align-middle w-auto h-auto">
        <p className="text-xl text-black font-poppins text-center leading-relaxed ">
          Sree comforts is centrally located hotel in the exciting city of coorg, Which offers modern comforts at highly affordable rates that makes the stay a delightful one for guests. The Rooms are well furnished with all modern comforts and Amenities. Our hospitality and warmth distinguishes us from others which is maintained by a skilled and friendly staff.
        </p>
      </div>
    </div>
  )
}

export default AboutUs