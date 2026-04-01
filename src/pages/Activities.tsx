import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface Activity {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  icon: string;
  image: string;
}

const activities: Activity[] = [
  {
    id: 'jeep-safari',
    name: 'Jeep Safari',
    description: 'Explore the jungle in a 4x4 jeep with expert guides',
    duration: '3-4 hours',
    price: 1500,
    icon: '🚙',
    image: 'https://www.trawell.in/admin/images/upload/294298337Madhai_Jeep_Safari.jpg'
  },
  {
    id: 'elephant-safari',
    name: 'Elephant Safari',
    description: 'Ride on elephant back for a unique wildlife experience',
    duration: '2-3 hours',
    price: 2500,
    icon: '🐘',
    image: 'https://images.unsplash.com/photo-1581852017103-68ac65514cf7?w=800&q=80'
  },
  {
    id: 'camel-ride',
    name: 'Camel Ride',
    description: 'Enjoy a traditional camel safari through the desert',
    duration: '1-2 hours',
    price: 800,
    icon: '🐪',
    image: 'https://www.tourmyindia.com/states/ladakh/imagess/camel-adventure.jpg'
  },
  {
    id: 'horse-ride',
    name: 'Horse Ride',
    description: 'Experience the wilderness on horseback',
    duration: '1-2 hours',
    price: 1000,
    icon: '🐎',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=800&q=80'
  },
  {
    id: 'boat-safari',
    name: 'Boat Safari',
    description: 'Cruise through rivers and spot aquatic wildlife',
    duration: '2-3 hours',
    price: 1200,
    icon: '🚤',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80'
  },
  {
    id: 'bird-watching',
    name: 'Bird Watching Tour',
    description: 'Guided tour to spot exotic bird species',
    duration: '3-4 hours',
    price: 900,
    icon: '🦜',
    image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=800&q=80'
  },
  {
    id: 'night-safari',
    name: 'Night Safari',
    description: 'Experience nocturnal wildlife in their natural habitat',
    duration: '2-3 hours',
    price: 2000,
    icon: '🌙',
    image: 'https://th.bing.com/th/id/OIP.IeTYF_IiWvbfA2RtWkWSKgHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  {
    id: 'photography-tour',
    name: 'Photography Tour',
    description: 'Special tour for wildlife photography enthusiasts',
    duration: '5-6 hours',
    price: 3000,
    icon: '📸',
    image: 'https://tse3.mm.bing.net/th/id/OIP.bt7h08flelfxIcEwRigR5QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3'
  }
];

const Activities: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const parkName = location.state?.parkName || 'National Park';
  const [selectedActivities, setSelectedActivities] = useState<Activity[]>([]);

  const handleActivitySelect = (activity: Activity) => {
    setSelectedActivities((prev) => {
      const isSelected = prev.find((a) => a.id === activity.id);
      if (isSelected) {
        return prev.filter((a) => a.id !== activity.id);
      } else {
        return [...prev, activity];
      }
    });
  };

  const calculateTotal = () => {
    return selectedActivities.reduce((total, activity) => total + activity.price, 0);
  };

  const handleProceedToBooking = () => {
    if (selectedActivities.length > 0) {
      navigate('/booking', { 
        state: { 
          activities: selectedActivities,
          parkName: parkName
        } 
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
            🎯 Choose Your Adventure
          </h1>
          <p className="text-lg text-green-600 max-w-3xl mx-auto">
            Select an activity for <span className="font-semibold">{parkName}</span>
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {activities.map((activity) => (
            <div
              key={activity.id}
              onClick={() => handleActivitySelect(activity)}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                selectedActivities.find((a) => a.id === activity.id)
                  ? 'ring-4 ring-green-500 shadow-2xl'
                  : 'hover:shadow-xl'
              }`}
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={activity.image}
                  alt={activity.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 text-4xl">
                  {activity.icon}
                </div>
                {selectedActivities.find((a) => a.id === activity.id) && (
                  <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    ✓ Selected
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-green-800 mb-2">
                  {activity.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {activity.description}
                </p>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">
                    ⏱️ {activity.duration}
                  </span>
                  <span className="text-green-600 font-bold text-lg">
                    ₹{activity.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Activities & Proceed Button */}
        {selectedActivities.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t-4 border-green-500 p-6 animate-slide-up">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {selectedActivities.slice(0, 3).map((activity) => (
                    <div key={activity.id} className="text-4xl bg-white rounded-full p-1 shadow-md">
                      {activity.icon}
                    </div>
                  ))}
                  {selectedActivities.length > 3 && (
                    <div className="text-lg bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold shadow-md">
                      +{selectedActivities.length - 3}
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-green-800">
                    {selectedActivities.length} Activity{selectedActivities.length > 1 ? 'ies' : ''} Selected
                  </h3>
                  <p className="text-gray-600">
                    Total: ₹{calculateTotal().toLocaleString()}
                  </p>
                </div>
              </div>
              <button
                onClick={handleProceedToBooking}
                className="w-full md:w-auto bg-gradient-to-r from-green-600 to-green-700 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Proceed to Booking 🎫
              </button>
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/parks')}
            className="text-green-600 hover:text-green-800 font-semibold flex items-center justify-center gap-2 mx-auto"
          >
            ← Back to Parks
          </button>
        </div>
      </div>
    </div>
  );
};

export default Activities;