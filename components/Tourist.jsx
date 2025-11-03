import React, { useState } from "react";
import Abbeyfalls from '../assets/Tourist/AbbeyFalls.webp';
import DubareCamp from '../assets/Tourist/DubareCamp.jpg';
import GoldenTemple from '../assets/Tourist/GoldenTemple.jpg';
import HarangiReservoir from '../assets/Tourist/HarangiReservoir.jpg';
import MadikeriFort from '../assets/Tourist/madikerifort.jpg';
import Nisargadhama from '../assets/Tourist/Nisargadhama.jpg';
import OmkareshwaraTemple from '../assets/Tourist/OmkareshwaraTemple.jpg';
import RajaSeat from '../assets/Tourist/RajaSeat.jpg';
import TalakaveriTemple from '../assets/Tourist/talakaveri-Temple.jpg';
import Chakkli from '../assets/Tourist/chakliholle.jpeg';
import Mandalpatti from '../assets/Tourist/Mandalpatti_.jpeg';
import Bhagamandala from '../assets/Tourist/Bhagamandala.jpeg';

const tour = [
  { name: "Nisargadhama", image: Nisargadhama, km: "3.7 KM", info: "Island with bamboo forest", details: "Kaveri Nisargadhama is an island formed by river Kaveri near Kushalnagar. It is a 64-acre island, with lush foliage of thick bamboo groves, sandalwood and teak trees. The island is accessible through a hanging rope bridge. There are deer, rabbits, peacocks, and a children's playground as well as an orchidarium. Visitors are allowed to get into water at a few shallow and safe points along the river. Elephant rides and boating are some of the other attractions. The visitors Timing 9AM - 5PM." },
  { name: "Golden Temple", image: GoldenTemple, km: "8 KM", info: "Famous Buddhist monastery", details:"The Namdroling Monastery, popularly referred to as ‘The Golden Temple’ is one of the largest Tibetan settlements in India. The Golden Temple complex is home to about 16000 refugees and 600 monks. Namdroling Monastery’s main entrance is an attractive four story tower with a wheel portraying symbols of Buddhism. The main attractions inside the temple are the statues of Lord Buddha in the centre with statues of Lord Amitayus and Lord Padmasambhava on either sides. The Temple is open for visitors 9AM - 6PM. " },
  { name: "Harangi Reservoir", image: HarangiReservoir, km: "9.4 KM", info: "Dam & picnic spot", details:"The reservoir is formed by a masonry dam built across the river Harangi, a tributary of the Kaveri. The Harangi originates in the Pushpagiri Hills of Western Ghats in Kodagu. Heavy rainfall from the south-west monsoon is the source of water in the catchment area of Harangi river which is about 717 km2. The length of the Harangi from its origin to the confluence with the Kaveri river is 50 km. The visitors Timing 8AM - 6PM." },
  { name: "Dubare Camp", image: DubareCamp, km: "14 KM", info: "Elephant interaction & rafting", details:"Dubare is known for its elephant camp, a forest camp on the banks of the river Kaveri. It is an important base for the Karnataka Forest Department's elephants. The elephants for the Mysore Dussehra were trained at Dubare elephant camp. They have elephant rides too. The visitors Timing 9AM - 11AM and 4.30pm-5.30pm." },
  { name: "Chiklihole Reservoir", image: Chakkli, km: "15 KM", info: "Chiklihole dam", details:"The reservoir has been made on one of the tributaries of the River Cauvery. It offers some good moments to its visitors. For those looking for some seclusion and privacy away from the crowd, this is the place to visit. You are offered with worth capturing scenic beauty. " },
  { name: "Omkareshwara Temple", image: OmkareshwaraTemple, km: "30 KM", info: "19th-century Shiva temple", details:"Located in Madikeri, Omkareshwara temple was built in 1820 by King Lingarajendra II as act of penance. The temple was built in the Muhammadan style of architecture consisting of a dome in center. Its four corners are surrounded by four turrets. Near the entrance door of the temple, a linga has been installed. The Visiting Timing is 6.30AM-12PM and 5PM-8PM" },
  { name: "Madikeri Fort", image: MadikeriFort, km: "31 KM", info: "Historical hill fort", details:"Madikeri Fort, also called Mercara Fort, is a fort in Madikeri, in the Kodagu district of the Indian state of Karnataka, first built by Mudduraja in the second half of the 17th century. Mudduraja also built the palace within the fort. The visitors Timing 10AM - 5.30PM" },
  { name: "Raja's Seat Garden", image: RajaSeat, km: "31 KM", info: "Sunset point with gardens", details:"Raja's Seat is a culturally significant site and tourist attraction in Madikeri of Coorg District. It is 270km away from Bangalore, the capital of Karnataka. Raja's Seat is located in the middle of a garden called as Gandhi Mantap. The visitors Timing 5.30AM - 8PM " },
  { name: "Abbey Falls", image: Abbeyfalls, km: "35 KM", info: "Scenic waterfall in Madikeri", details:"Also known as Abbi Falls, Abbey Falls, located near Madikeri, is a perfect place to visit in Coorg not only for nature enthusiasts but for shutterbugs as well. It is also one of the most sought tourism place with our Coorg honeymoon packages The sight of water falling from a cliff with a height of 70 feet, surrounded by lush greenery is indeed a sight that will behold everyone’s attention. The visitors Timing 9AM - 5PM" },
  { name: "Mandalpatti", image: Mandalpatti, km: "47 KM", info: "Famous for its stunning views, especially at sunrise and sunset. ", details:"Mandalpatti - Things to know about - | TheTravelShotsMandalpatti is a scenic viewpoint in Coorg, Karnataka, India, known for its lush greenery, cool breeze, and panoramic views of the surrounding hills and valleys. It's a popular destination for nature lovers, offering a tranquil escape from city life. The visitors Timing 8AM - 5PM" },
  { name: "Bhagamandala", image: Bhagamandala, km: "65 KM", info: "Bhagandeshwara temple", details:"At this place, the Kaveri is joined by two tributaries, the Kannike and the mythical Sujyoti river.Also known as 'Triveni Sangama'. There is a famous temple known as Sri Bhagandeshwara temple, where Bhagandeshwara (Ishwara), Subramanya and Ganapati idols are installed. This place is also known as Bhagandeshwara Kshetra, from which the name Bhagamandala is derived. The visitors Timing 6.30AM - 1.30PM and 3PM - 8.30PM" },
  { name: "Talakaveri Temple", image: TalakaveriTemple, km: "70 KM", info: "Origin of River Kaveri", details:"Talakaveri is the place that is generally considered to be the source of the river Kaveri. It is located by Brahmagiri hill, near Bhagamandala in Kodagu district.A tank or kundike has been erected on a hillside by kodavas, at the place that is said to be the origin. It is also marked by a small temple, and the area is frequented by pilgrims mainly it is the worship place of kodavas." },
];

export default function PlacesGallery() {
  const [selectedPlace, setSelectedPlace] = useState(null);

  const openModal = (place) => setSelectedPlace(place);
  const closeModal = () => setSelectedPlace(null);

  return (
    <section id="places" className="py-14 px-6 md:px-10 mb-3">
      <h2 className="text-3xl text-[#7e9bc0] font-extrabold font-FacultyGlyphic tracking-wider text-center uppercase">
        Tourist Attractions
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-10 mt-14 justify-center">
        {tour.map((place, index) => (
          <div key={index} className="relative group shadow-xl shadow-neutral-900 rounded-4xl overflow-hidden">
            <img
              src={place.image}
              alt={place.name}
              className="w-full h-80 object-cover rounded-4xl transition-transform duration-500 group-hover:scale-105"
            />

            {/* Hover Content */}
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-center px-4">
              <h3 className="text-4xl font-FacultyGlyphic tracking-wider font-bold">{place.name}</h3>
              <p className="text-lg italic">{place.info}</p>
              <span className="mt-2 text-xl font-semibold">{place.km}</span>
              <button
                onClick={() => openModal(place)}
                className="mt-4 px-6 py-2 bg-[#e4a976] text-[#1e1b24] rounded-full font-semibold hover:bg-[#f5b97e] transition"
              >
                Explore
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedPlace && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
        >
          <div
            className="bg-white max-w-md w-full rounded-lg p-6 text-center relative z-60"
            onClick={(e) => e.stopPropagation()} // prevent modal from closing when clicking inside
          >
            <img
              src={selectedPlace.image}
              alt={selectedPlace.name}
              className="w-full h-60 object-cover rounded-lg mb-4"
            />
            <h2 className="text-2xl font-bold mb-2 text-[#1e1b24]">{selectedPlace.name}</h2>
            <p className="text-gray-700 mb-4">{selectedPlace.details}</p>
            <p className="text-gray-600 font-semibold">{selectedPlace.km} from resort</p>

            <button
              onClick={closeModal}
              className="mt-6 px-6 py-2 bg-[#e4a976] text-[#1e1b24] rounded-full font-semibold hover:bg-[#f5b97e] transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
