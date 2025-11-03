import React, { useRef } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
} from '../config'

export default function ContactForm() {
  const form = useRef();
  

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      EMAILJS_SERVICE_ID,     
      EMAILJS_TEMPLATE_ID,    
      form.current,
      EMAILJS_PUBLIC_KEY      
    ).then(
      () => {
        alert('✅ Message sent successfully! Auto-reply has been sent to your email.');
        form.current.reset();
      },
      (error) => {
        alert('❌ Something went wrong. Please try again.');
        console.error(error);
      }
    );
  };

  return (
    <section
      id="contact"
      className="bg-slate-300 gap-10 p-2 lg:p-0  flex-row lg:flex mb-10 lg:mb-0 lg:py-20  text-center"
    >
      <h2 className="text-4xl ml-14 text-left text-green-600 font-bold font-FacultyGlyphic tracking-wide mb-8">
        GET IN<br />TOUCH WITH US
      </h2>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="w-full h-auto  lg:h-40 bg-slate-300 grid-rows-3 lg:grid-rows-2 lg:gap-4  items-center p-4 border border-gray-500 rounded-xl max-w-5xl "
      >

        <div className='lg:flex lg:flex-auto lg:gap-20'>
          <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="bg-white px-10 mb-2 lg:mr-4 py-2 rounded-lg text-sm w-full sm:w-auto"
        />

        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="bg-white px-10 py-2 mb-2 lg:mr-4 rounded-lg text-sm w-full sm:w-auto"
        />

        <input
          type="tel"
          name="user_phone"
          placeholder="Phone Number"
          required
          className="bg-white px-10 py-2 mb-2 rounded-lg text-sm w-full sm:w-auto"
        />
        </div>
          
        <div className='lg:flex lg:flex-auto lg:justify-between'>
          <textarea
          name="message"
          placeholder="Your Message"
          rows={4}
          required
          className="bg-white px-10 lg:px-10 py-2 lg:py-2   lg:w-[700px] mb-2 lg:mb-0 lg:h-20 rounded-lg text-sm w-full sm:w-auto"
        />
        

        {/* Hidden fields for timestamp */}
        <input
          type="hidden"
          name="time"
          value={new Date().toLocaleTimeString()}
        />
        <input
          type="hidden"
          name="date"
          value={new Date().toLocaleDateString()}
        />

        
        <button
          type="submit"
          className="bg-[#4a5869] text-white px-4 h-12 w-12 rounded-xl hover:bg-[#7e9bc0] transition"
        >
          <FaPaperPlane />
        </button>
        </div>

        
        
          
        

        </form>
    </section>
  );
}
