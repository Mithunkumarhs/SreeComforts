import React from "react";
import logo from "../assets/Logo/logo.png";
import {
  FaFacebook,
  FaInstagram,
  FaGoogle,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa6";
import logo1 from '../assets/Logo/makemytrip.png';
import logo2 from '../assets/Logo/agoda.png'
import logo3 from '../assets/Logo/goibibo.png'
import logo4 from '../assets/Logo/trip.png'
import logo5 from '../assets/Logo/yatra.png'
import logo6 from '../assets/Logo/Booking.png'

const bookingIcons = [logo1, logo2, logo3,logo4, logo5, logo6];

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#7e9bc0] rounded-t-6xl text-black py-12">
      <div className="max-w-9xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {/* Column 1: Address + Map */}
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <img src={logo} alt="Logo" className="h-10 object-contain" />
            <span className="text-xl font-extrabold text-[#c4271f]">SREE COMFORTS</span>
          </div>
          <p className="text-left text-black">
            DCM Enclave, By Pass Road, Kushalnagara,<br />
            Kodagu, Karnataka – 571234
          </p>

          {/* Google Maps Embed */}
          <div className="rounded-2xl mt-4 overflow-hidden">
            <iframe
              title="Sree Comforts Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3895.8696734813175!2d75.96043300000001!3d12.458399!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba509eca1210f71%3A0x38f8f7fd56807bda!2sSree%20Comforts!5e0!3m2!1sen!2sin!4v1751870232978!5m2!1sen!2sin"
              width="100%"
              height="200"
              style={{ border: 2 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Column 2: Contact Info */}
        <div className="grid grid-rows-4 gap-2 justify-center">
          <h4 className="font-bold tracking-wide mt-2 text-2xl">Contacts</h4>
          <p className="flex items-center text-black text-xl gap-4">
            <FaPhone /> 08276-450346
          </p>
          <p className="flex items-center text-black text-xl gap-4">
            <FaWhatsapp /> +91-9591574339
          </p>
          <p className="flex items-center text-black text-xl gap-4">
            <FaGoogle /> sreecomfortscoorg@gmail.com
          </p>
        </div>

        {/* Column 3: Social Icons */}
        <div className="flex flex-col items-center justify-center text-2xl">

            <h4 className="font-bold text-2xl tracking-wider mb-6">Booking Partners</h4>
            <div className="flex flex-wrap justify-center items-center gap-6 mb-10">
              {bookingIcons.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Partner ${index + 1}`}
                  className="h-10 w-auto object-contain  hover:grayscale-0 transition duration-300"
                />
              ))}
            </div>

          <h4 className="font-bold text-2xl tracking-wider mb-6">Follow Us</h4>
          <div className="flex gap-12 text-5xl">
  <a
    href="https://www.facebook.com/share/1CWa9KpYEy/"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-blue-700 transition-colors"
  >
    <FaFacebook />
  </a>

  <a
    href="https://www.instagram.com/sree_comforts?igsh=MjZqNjN4bmpqaWpo"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-red-700 transition-colors"
  >
    <FaInstagram />
  </a>

  <a
    href="https://g.co/kgs/nsSpUm5"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-white transition-colors"
  >
    <FaGoogle />
  </a>
</div>

        </div>
      </div>
    </footer>
  );
}
