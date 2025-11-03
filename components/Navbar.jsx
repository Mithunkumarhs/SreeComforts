import React, { useEffect, useState } from "react";
import logo from "../assets/Logo/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full h-14 z-50 transition-all duration-300 
        ${isScrolled ? "shadow-md bg-[#7e9bc0]" : "bg-[#7e9bc0]"}`}
    >
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 h-full">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center space-x-3"
          onClick={handleLinkClick}
        >
          <img src={logo} alt="Logo" className="h-12 object-contain" />
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-[#c4271f]">
              SREE COMFORTS
            </span>
            <span className="text-sm font-semibold italic text-slate-800">
              Come In As Guests. Leave As Family
            </span>
          </div>
        </a>

        {/* Nav Links */}
        <ul
          className={`lg:flex lg:static absolute top-14 left-0 w-full lg:w-auto bg-[#7e9bc0] lg:bg-transparent 
            flex-col lg:flex-row text-sm gap-6 lg:gap-10 font-extrabold text-black 
            transition-all duration-300 overflow-hidden 
            ${isOpen ? "max-h-[500px] py-4 opacity-100" : "max-h-0 opacity-0 lg:max-h-full lg:opacity-100"}`}
        >
          {[
            { label: "Home", id: "home" },
            { label: "About Us", id: "about" },
            { label: "Service", id: "amenities" },
            { label: "Rooms", id: "rooms" },
            { label: "In and Around", id: "tourist" },
            { label: "Travel Guide", id: "guide" },
            { label: "Contact Us", id: "contact" },
          ].map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={handleLinkClick}
                className="block px-4 py-2 text-base opacity-70 hover:text-white hover:opacity-100 transition"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="text-3xl"
          >
            <i className={`ri-menu-line transition ${isOpen ? "rotate-90" : ""}`} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
