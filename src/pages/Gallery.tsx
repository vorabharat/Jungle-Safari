import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const parksGallery = [
  {
    id: 1,
    name: "Jim Corbett",
    fullName: "Jim Corbett National Park",
    location: "Uttarakhand",
    mapLink: "https://www.google.com/maps/search/Jim+Corbett+National+Park+Uttarakhand",
    images: [
      { url: "https://images7.alphacoders.com/131/thumb-1920-1315361.jpeg", title: "Dense Forest Landscape" },
      { url: "https://hikerwolf.com/wp-content/uploads/2020/03/CORBETT-NATIONAL-PARK.jpg", title: "Royal Bengal Tiger" },
      { url: "https://www.epiconictravel.com/wp-content/uploads/2020/02/Jim-Corbett-National-Park-Ramnagar-nanital-uttrakhand-epiconic-travel-India.jpg", title: "Wild Elephants Herd" },
      { url: "https://tse3.mm.bing.net/th/id/OIP.2GGLu186qGC3StqF0aA_DAHaE2?rs=1&pid=ImgDetMain&o=7&rm=3", title: "Safari Jeep Adventure" },
      { url: "https://www.rajasthantourplanner.com/images/Jim-Corbett.webp", title: "Spotted Deer" },
      { url: "https://travelmelodies.com/wp-content/uploads/2020/11/travel-melodies-ramganga-river-corbett-tiger-reserve-ramnagar-uttarakhand.jpg", title: "Ramganga River View" }
    ]
  },
  {
    id: 2,
    name: "Ranthambore",
    fullName: "Ranthambore National Park",
    location: "Rajasthan",
    mapLink: "https://www.google.com/maps/search/Ranthambore+National+Park+Rajasthan",
    images: [
      { url: "https://preview.redd.it/1r9ai3ulnoz41.jpg?auto=webp&s=7c0ac5168bd870433afb54dbf84df0be90c03dbb", title: "Tiger at Ranthambore Fort" },
      { url: "https://img.peapix.com/9d21f2a6cf9d42228f68efa486895473.jpg?attachment&modal", title: "Majestic Tiger Portrait" },
      { url: "https://www.tourmyindia.com/blog/wp-content/uploads/2020/12/Padma-Lake-Ranthambore.jpg", title: "Padam Lake Serenity" },
      { url: "https://www.muchbetteradventures.com/magazine/content/images/2022/07/ranthambore-fort--1-.jpg", title: "Historic Ranthambore Fort" },
      { url: "https://www.francisjtaylor.co.uk/wp-content/uploads/2021/08/73I2788-950x633.jpg", title: "Leopard in Dry Forest" },
      { url: "https://previews.123rf.com/images/sourabhbharti/sourabhbharti2009/sourabhbharti200900031/155361774-male-sambar-deer-or-rusa-unicolor-with-long-horn-or-stag-in-natural-green-background-with-reflection.jpg", title: "Sambar Deer at Lake" }
    ]
   
  },
  {
    id: 3,
    name: "Bandhavgarh",
    fullName: "Bandhavgarh National Park",
    location: "Madhya Pradesh",
    mapLink: "https://www.google.com/maps/search/Bandhavgarh+National+Park+Madhya+Pradesh",
    images: [
      { url: "https://www.nativeplanet.com/img/2014/07/25-bandhavgarhnationalpark1.jpg", title: "White Tiger Territory" },
      { url: "https://www.bandhavgarh-national-park.com/images/packages-images/Tiger-walking.jpg", title: "Tiger Walking Path" },
      { url: "https://d3sftlgbtusmnv.cloudfront.net/blog/wp-content/uploads/2024/09/Bandhavgarh-Fort.jpg", title: "Ancient Bandhavgarh Fort" },
      { url: "https://www.savaari.com/blog/wp-content/uploads/2023/03/Grasslands_of_Bandhavgarh_National_Park_11zon.jpg", title: "Grassland Safari" },
      { url: "https://www.asianadventures.net/sites/default/files/cocoon/Tigers.jpg", title: "Wild Tiger Family" },
      { url: "https://currentaffairs.adda247.com/wp-content/uploads/multisite/sites/5/2025/07/18115719/In-Which-State-is-Gorumara-National-Park-Located.png", title: "Dense Sal Forest" }
    ]
  },
  {
    id: 4,
    name: "Kaziranga",
    fullName: "Kaziranga National Park",
    location: "Assam",
    mapLink: "https://www.google.com/maps/search/Kaziranga+National+Park+Assam",
    images: [
      { url: "https://i.pinimg.com/originals/fb/62/91/fb62910905e3da08efd4bd9f3802731e.jpg", title: "One-horned Rhinoceros" },
      { url: "https://wallpaperaccess.com/full/6349671.jpg", title: "Rhino in Wetlands" },
      { url: "https://wallpaperaccess.com/full/6349653.jpg", title: "Wild Elephant Herd" },
      { url: "https://www.bontravelindia.com/wp-content/uploads/2021/11/View-of-Brahmaputra-River-from-Agnigarh.jpg", title: "Brahmaputra River View" },
      { url: "https://th.bing.com/th/id/R.9197d7f66638c5371e9faa37ef9c0a9c?rik=rZV64mxiauQPIA&riu=http%3a%2f%2fres.cloudinary.com%2froundglass%2fimage%2fupload%2ff_auto%2cc_crop%2cx_0%2cy_1%2cw_1920%2ch_1080%2far_16%3a9%2cc_fill%2cw_auto%2fg_auto%2cq_auto%2fv1719926441%2frg%2fcollective%2fmedia%2fbarasingha-swamp-deer-dhritiman-mukherjee_lh5vm9_mzwsc0.jpg&ehk=B7q7wOVKf6wzUAG1HW%2bC1rgz3RRzpk%2b%2fNcB4RXQ7HZc%3d&risl=&pid=ImgRaw&r=0", title: "Swamp Deer (Barasingha)" },
      { url: "https://cdn.kimkim.com/files/a/images/f1cbf8a533adbc873e89095fcea490720c7a7dd8/original-a880e81d6f1c0a7f8706b3e08e159583.jpg", title: "Tropical Grasslands" }
    ]
  },
  {
    id: 5,
    name: "Sunderbans",
    fullName: "Sunderbans National Park",
    location: "West Bengal",
    mapLink: "https://www.google.com/maps/search/Sunderbans+National+Park+West+Bengal",
    images: [
      { url: "https://imgs.mongabay.com/wp-content/uploads/sites/30/2023/02/13100559/Middle_point_of_Sundarban-1199x800.jpg", title: "Mangrove Forest Aerial" },
      { url: "https://res.cloudinary.com/roundglass/image/upload/v1596111471/roundglass/sustain/sundarbans-bengal-tiger-swimming-soumyajit-nandy_wnyvhr.jpg", title: "Swimming Royal Bengal Tiger" },
      { url: "https://tourdesundarbans.com/wp-content/uploads/2024/08/Sundarban-onsite-Aug-2.0.jpg", title: "Saltwater Crocodile" },
      { url: "https://tripjive.com/wp-content/uploads/2024/11/Sundarbans-boat-trip-1068x610.jpg", title: "Boat Safari Adventure" },
      { url: "https://www.animalspot.net/wp-content/uploads/2016/04/Amazon-River-Dolphin.jpg", title: "Ganges River Dolphin" },
      { url: "https://as2.ftcdn.net/v2/jpg/08/70/34/35/1000_F_870343539_mflNlXo4WiAsDmZR5XbHhCRpnoCV6y86.jpg", title: "Tidal Creek Ecosystem" }
    ]
  },
  {
    id: 6,
    name: "Gir",
    fullName: "Gir National Park",
    location: "Gujarat",
    mapLink: "https://www.google.com/maps/search/Gir+National+Park+Gujarat",
    images: [
      { url: "https://s-media-cache-ak0.pinimg.com/originals/e5/43/aa/e543aa56450b73c2a8c16be17379bdd2.jpg", title: "Asiatic Lion Pride" },
      { url: "https://www.girnationalpark.in/blog/wp-content/uploads/2020/05/Asiatic-Lions.jpg", title: "Male Lion King" },
      { url: "https://www.francisjtaylor.co.uk/wp-content/uploads/2023/05/Q7A8904.jpg", title: "Lioness Hunting" },
      { url: "https://hblimg.mmtcdn.com/content/hubble/img/sasan_gir/mmt/activities/m_Kamleshwar%20Dam-2_l_480_640.jpg", title: "Kamleshwar Dam View" },
      { url: "https://media.cntraveller.in/wp-content/uploads/amp-stories/how-to-safari-in-gir-national-park-gujarat-india/assets/1.jpeg", title: "Four-horned Antelope" },
      { url: "https://bigcatswildcats.com/wp-content/uploads/2024/09/gir-national-forest.jpg", title: "Dry Deciduous Forest" }
    ]
  },
  {
    id: 7,
    name: "Periyar",
    fullName: "Periyar National Park",
    location: "Kerala",
    mapLink: "https://www.google.com/maps/search/Periyar+National+Park+Kerala",
    images: [
      { url: "https://d27k8xmh3cuzik.cloudfront.net/wp-content/uploads/2017/04/Landscape-of-Periyar-National-Parkss11042017.jpg", title: "Periyar Lake Paradise" },
      { url: "https://www.periyarnationalparkonline.in/images/wildlife-wonders-periyar.jpg", title: "Elephants at Lake" },
      { url: "https://springdaleheritage.in/blog-admin/upload/periyar-national-park.jpg", title: "Tiger in Western Ghats" },
      { url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/f1/46/5b/periyar-lake.jpg?w=1200&h=-1&s=1", title: "Boat Safari Experience" },
      { url: "https://organikos.net/wp-content/uploads/2014/01/lion-tailed1.jpg", title: "Lion-tailed Macaque" },
      { url: "https://www.keralatourism.org/images/picture/large/NIlgiri_Tahr_Eravikulam_National_Park_2066.jpg", title: "Nilgiri Tahr Habitat" }
    ]
  },
  {
    id: 8,
    name: "Tadoba",
    fullName: "Tadoba National Park",
    location: "Maharashtra",
    mapLink: "https://www.google.com/maps/search/Tadoba+National+Park+Maharashtra",
    images: [
      { url: "https://as2.ftcdn.net/v2/jpg/02/72/63/43/1000_F_272634321_Ky2aTARxAuaw01f7hBsId3Xr8T4iAsFK.jpg", title: "Tiger at Tadoba Lake" },
      { url: "https://tanushreecabs.com/wp-content/uploads/2025/01/Tadoba-Andhari-Tiger-Reserve.webp", title: "Jewel of Vidarbha" },
      { url: "https://www.bontravelindia.com/wp-content/uploads/2025/04/Tadoba-National-Park-Maharashtra.jpg", title: "Teak Forest Landscape" },
      { url: "https://www.waghobaecolodge.com/images/wildlifeat-tadoba-elephant.jpg", title: "Wild Elephants Safari" },
      { url: "https://tse1.mm.bing.net/th/id/OIP.4q-a6rDSf59hwsNq8AGjfgHaEx?rs=1&pid=ImgDetMain&o=7&rm=3", title: "Andhari River View" },
      { url: "https://tse2.mm.bing.net/th/id/OIP.5eZGf0K8J6nvavOEceVkcwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3", title: "Sloth Bear Territory" }
    ]
  },
  {
    id: 9,
    name: "Bandipur",
    fullName: "Bandipur National Park",
    location: "Karnataka",
    mapLink: "https://www.google.com/maps/search/Bandipur+National+Park+Karnataka",
    images: [
      { url: "https://images.fineartamerica.com/images/artworkimages/mediumlarge/1/asian-elephant-herd-samanvitha-rao.jpg", title: "Asian Elephants Herd" },
      { url: "https://img.freepik.com/premium-photo/portrait-gaur-standing-grass-bandipur-national-park_1048944-10044359.jpg", title: "Gaur (Indian Bison)" },
      { url: "https://media1.thrillophilia.com/filestore/eg0215n1awu3x928wrk3kl4jdpvp_Nilgiri_thar_1.jpg?w=1440&dpr=2", title: "Nilgiri Biosphere View" },
      { url: "https://res.cloudinary.com/dyiffrkzh/image/upload/v1693225089/bbj/xtx72itgkyiyu30yeehm.jpg", title: "Tiger in Bamboo Forest" },
      { url: "https://www.vacationindia.com/wp-content/uploads/2023/06/1-boat-ride-Kabini-River-1024x683.jpg", title: "Kabini River Safari" },
      { url: "https://images.moneycontrol.com/static-mcnews/2025/11/20251110102222_1-dholes-wild-dog-in-india.jpg", title: "Dhole (Wild Dogs)" }
    ]
  },
  {
    id: 10,
    name: "Kanha",
    fullName: "Kanha National Park",
    location: "Madhya Pradesh",
    mapLink: "https://www.google.com/maps/search/Kanha+National+Park+Madhya+Pradesh",
    images: [
      { url: "https://breathedreamgo.com/wp-content/uploads/2016/04/Neelima-Kanha_0224-sm.jpg", title: "Jungle Book Landscape" },
      { url: "https://indiaforbeginners.com/wp-content/uploads/2020/02/Adobe-tigers-Bandhavgarh.jpg", title: "Tiger in Sal Forest" },
      { url: "https://live.staticflickr.com/65535/49386492298_17e474b94d_b.jpg", title: "Rare Barasingha Deer" },
      { url: "https://www.steppestravel.com/app/uploads/2019/06/kanha-national-park-india-1024x768.jpeg", title: "Bamboo Meadows" },
      { url: "https://www.trawell.in/admin/images/upload/145067964Kanha_Safari_Main.jpg", title: "Kanha Meadows Safari" },
      { url: "https://www.grantordelheide.com/images/xl/Ordelheide_20240315-_K5A1069_kanhaleopard.jpg", title: "Indian Leopard" }
    ]
  }
];

const Gallery: React.FC = () => {
  const [selectedPark, setSelectedPark] = useState(0);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900">
      {/* Hero Header */}
      <div className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-64 h-64 bg-yellow-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-emerald-400 rounded-full blur-3xl" />
        </div>
        
        <motion.div 
          className="relative max-w-7xl mx-auto px-4 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            🦁 Wildlife Gallery 🐅
          </h1>
          <p className="text-xl text-emerald-200 max-w-2xl mx-auto">
            Explore stunning HD photographs from India's top 10 national parks
          </p>
        </motion.div>
      </div>

      {/* Park Tabs */}
      <div className="sticky top-0 z-40 bg-gradient-to-r from-green-800 to-emerald-800 shadow-xl">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto py-4 gap-2 scrollbar-hide">
            {parksGallery.map((park, index) => (
              <motion.button
                key={park.id}
                onClick={() => {
                  setSelectedPark(index);
                  setSelectedImage(null);
                }}
                className={`flex-shrink-0 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  selectedPark === index
                    ? 'bg-yellow-400 text-green-900 shadow-lg shadow-yellow-400/50'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {park.name}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedPark}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Park Header */}
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold text-white mb-2">
                {parksGallery[selectedPark].fullName}
              </h2>
              <a 
                href={parksGallery[selectedPark].mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 text-lg flex items-center justify-center gap-2 hover:text-yellow-400 transition-colors cursor-pointer group"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {parksGallery[selectedPark].location}
                <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {parksGallery[selectedPark].images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl shadow-2xl cursor-pointer active:scale-[0.97] transition-transform duration-150"
                  onClick={() => setSelectedImage(index)}
                  onTouchStart={(e) => e.currentTarget.classList.add('scale-[0.98]')}
                  onTouchEnd={(e) => e.currentTarget.classList.remove('scale-[0.98]')}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={image.url}
                      alt={image.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {image.title}
                      </h3>
                      <p className="text-emerald-300 text-sm">
                        {parksGallery[selectedPark].fullName}
                      </p>
                    </div>
                  </div>

                  {/* Zoom Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={parksGallery[selectedPark].images[selectedImage].url}
                alt={parksGallery[selectedPark].images[selectedImage].title}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                <h3 className="text-2xl font-bold text-white mb-1">
                  {parksGallery[selectedPark].images[selectedImage].title}
                </h3>
                <p className="text-emerald-300">
                  {parksGallery[selectedPark].fullName}, {parksGallery[selectedPark].location}
                </p>
              </div>

              {/* Navigation Arrows */}
              {selectedImage > 0 && (
                <button
                  onClick={() => setSelectedImage(selectedImage - 1)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}
              
              {selectedImage < parksGallery[selectedPark].images.length - 1 && (
                <button
                  onClick={() => setSelectedImage(selectedImage + 1)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Section */}
      <div className="bg-black/30 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-yellow-400 mb-2">10</div>
              <div className="text-emerald-200">National Parks</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400 mb-2">60</div>
              <div className="text-emerald-200">HD Photos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400 mb-2">100+</div>
              <div className="text-emerald-200">Wildlife Species</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400 mb-2">∞</div>
              <div className="text-emerald-200">Memories</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;