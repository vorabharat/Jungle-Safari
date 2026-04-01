import React from 'react';
import { useNavigate } from 'react-router-dom';

const parksData = [
  {
    id: 1,
    name: "Jim Corbett National Park",
    location: "Uttarakhand",
    image: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=400",
    features: [
      "India's oldest national park established in 1936",
      "Famous for Bengal Tigers and Asian Elephants",
      "Home to over 650 species of birds",
      "Beautiful river Ramganga flows through the park",
      "Best for jeep safari and elephant safari"
    ],
    bestTime: "November to June",
    area: "520.8 sq km"
  },
  {
    id: 2,
    name: "Ranthambore National Park",
    location: "Rajasthan",
    image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=400",
    features: [
      "One of the best places to spot Royal Bengal Tigers",
      "Historic Ranthambore Fort inside the park",
      "Famous for tigers like Machali and her lineage",
      "Unique combination of wildlife and history",
      "Padam Lake and Rajbagh Lake are major attractions"
    ],
    bestTime: "October to June",
    area: "392 sq km"
  },
  {
    id: 3,
    name: "Bandhavgarh National Park",
    location: "Madhya Pradesh",
    image: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224?w=400",
    features: [
      "Highest density of Royal Bengal Tigers in India",
      "Ancient Bandhavgarh Fort on hilltop",
      "White tigers were first discovered here",
      "Rich biodiversity with 37 species of mammals",
      "Beautiful grasslands and dense forests"
    ],
    bestTime: "October to June",
    area: "437 sq km"
  },
  {
    id: 4,
    name: "Kaziranga National Park",
    location: "Assam",
    image: "https://cdn.kimkim.com/files/a/images/f1cbf8a533adbc873e89095fcea490720c7a7dd8/original-a880e81d6f1c0a7f8706b3e08e159583.jpg",
    features: [
      "UNESCO World Heritage Site",
      "Home to two-thirds of world's Great One-horned Rhinoceros",
      "Highest density of tigers among protected areas",
      "Large breeding populations of elephants and wild water buffalo",
      "Important bird area with 478 species"
    ],
    bestTime: "November to April",
    area: "430 sq km"
  },
  {
    id: 5,
    name: "Sunderbans National Park",
    location: "West Bengal",
    image: "https://nationalparksassociation.org/wp-content/uploads/2024/02/Tiger-drinking-water-in-Sundarban-National-Park.jpg",
    features: [
      "World's largest mangrove forest",
      "UNESCO World Heritage Site",
      "Home to Royal Bengal Tigers that can swim",
      "Unique ecosystem of tidal halophytic mangroves",
      "Famous for saltwater crocodiles and Ganges river dolphins"
    ],
    bestTime: "September to March",
    area: "1,330.12 sq km"
  },
  {
    id: 6,
    name: "Gir National Park",
    location: "Gujarat",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&q=80",
    features: [
      "Only natural habitat of Asiatic Lions in the world",
      "Successfully revived lion population from 20 to 600+",
      "Home to 38 species of mammals and 300 species of birds",
      "Dry deciduous forest with teak and acacia trees",
      "Kamleshwar Dam is a major tourist attraction"
    ],
    bestTime: "December to March",
    area: "1,412 sq km"
  },
  {
    id: 7,
    name: "Periyar National Park",
    location: "Kerala",
    image: "https://www.indiatravelblog.net/wp-content/uploads/2010/04/Periyar-National-Park-1024x752.jpg",
    features: [
      "Famous for elephant and tiger reserve",
      "Beautiful Periyar Lake in the heart of the park",
      "Boat safari available for wildlife viewing",
      "Rich biodiversity in Western Ghats",
      "Home to rare lion-tailed macaques and Nilgiri tahr"
    ],
    bestTime: "September to April",
    area: "925 sq km"
  },
  {
    id: 8,
    name: "Tadoba National Park",
    location: "Maharashtra",
    image: "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?w=400",
    features: [
      "Maharashtra's oldest and largest national park",
      "Known as 'The Jewel of Vidarbha'",
      "Excellent tiger sighting opportunities",
      "Beautiful Tadoba Lake and Andhari River",
      "Rich flora with teak, bamboo, and salai trees"
    ],
    bestTime: "October to June",
    area: "625.4 sq km"
  },
  {
    id: 9,
    name: "Bandipur National Park",
    location: "Karnataka",
    image: "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?w=400",
    features: [
      "Part of Nilgiri Biosphere Reserve",
      "Famous for Asian Elephants and Gaurs",
      "Connects with Mudumalai and Wayanad sanctuaries",
      "Beautiful dry and moist deciduous forests",
      "Kabini River flows through the park"
    ],
    bestTime: "October to May",
    area: "874 sq km"
  },
  {
    id: 10,
    name: "Kanha National Park",
    location: "Madhya Pradesh",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=400",
    features: [
      "Inspiration for Rudyard Kipling's 'The Jungle Book'",
      "Excellent conservation success story",
      "Home to rare Barasingha (Swamp Deer)",
      "Beautiful meadows and dense sal forests",
      "One of the best-maintained parks in Asia"
    ],
    bestTime: "October to June",
    area: "940 sq km"
  }
];

const Parks: React.FC = () => {
  const navigate = useNavigate();

  const handleBookSafari = (parkName: string) => {
    navigate('/activities', { state: { parkName } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
            🌳 Top 10 Indian Jungle Safari Parks 🐅
          </h1>
          <p className="text-lg text-green-600 max-w-3xl mx-auto">
            Explore India's most magnificent wildlife sanctuaries and national parks. 
            Each park offers unique experiences and incredible biodiversity.
          </p>
        </div>

        {/* Parks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {parksData.map((park) => (
            <div 
              key={park.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              {/* Park Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={park.image} 
                  alt={park.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {park.location}
                </div>
              </div>

              {/* Park Info */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-green-800 mb-3">
                  {park.name}
                </h2>
                
                <div className="flex justify-between text-sm text-gray-600 mb-4">
                  <span className="flex items-center">
                    📅 Best Time: {park.bestTime}
                  </span>
                  <span className="flex items-center">
                    📐 {park.area}
                  </span>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-green-700 flex items-center">
                    ⭐ Key Features:
                  </h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {park.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Book Now Button */}
                <button 
                  onClick={() => handleBookSafari(park.name)}
                  className="mt-6 w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  🎫 Book Safari Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Info */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8 text-center">
          <h2 className="text-3xl font-bold text-green-800 mb-4">
            🌿 Plan Your Wildlife Adventure!
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            India's national parks offer incredible opportunities to witness majestic wildlife 
            in their natural habitats. Book your safari today and experience the magic of the wild!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-green-100 px-6 py-3 rounded-full">
              <span className="text-green-800 font-semibold">🦁 100+ Tiger Reserves</span>
            </div>
            <div className="bg-green-100 px-6 py-3 rounded-full">
              <span className="text-green-800 font-semibold">🐘 500+ Wildlife Species</span>
            </div>
            <div className="bg-green-100 px-6 py-3 rounded-full">
              <span className="text-green-800 font-semibold">🦜 1300+ Bird Species</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Parks;