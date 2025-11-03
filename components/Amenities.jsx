import React from 'react';
import AC from '../assets/Icons/AC.png';
import Bath from '../assets/Icons/bath.png';
import Card from '../assets/Icons/cc.png';
import Doctor from '../assets/Icons/Doctor.png';
import Intercom from '../assets/Icons/intercome.png';
import RoomService from '../assets/Icons/RoomServices5.png';
import TourGuide from '../assets/Icons/tourguid.png';
import TV from '../assets/Icons/tv.png';
import Water from '../assets/Icons/Water.png';
import Wifi from '../assets/Icons/wifi.png';
import Parking from '../assets/Icons/parking.png';
import frontdesk from '../assets/Icons/frontdesk.png'

const amenityList = [
  { icon: AC, label: "Air Conditioner" },
  { icon: Wifi, label: "Free Wifi" },
  { icon: Bath, label: "24/7 Hot Water" },
  { icon: TV, label: "32\" LED TV with Satelite Connection" },
  { icon: Water, label: "Complimentary Water" },
  { icon: Intercom, label: "Intercom" },
  { icon: RoomService, label: "24hrs Room Service" },
  { icon: TourGuide, label: "Tour Guide" },
  { icon: Doctor, label: "Doctor on Call" },
  { icon: Parking, label: "Free Parking" },
  { icon: Card, label: "24/7 Security" },
  { icon: frontdesk, label: "24hrs Frontdesk Service" },
];

const Amenities = () => {
  return (
    <section id="amenities" className="max-w-7xl mx-auto py-16 px-4">
      <h2 className="text-5xl text-[#7e9bc0] font-FacultyGlyphic font-extrabold tracking-widest text-center mb-14 uppercase">Amenities</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {amenityList.map(({ icon, label }, index) => (
          <div key={index} className="flex flex-col items-center space-y-2 text-center">
            <img src={icon} alt={label} className="w-14 lg:w-20 h-14 lg:h-20 object-contain" />
            <span className="text-sm">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Amenities;
