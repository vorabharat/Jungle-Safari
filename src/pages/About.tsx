import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-green-800 mb-4">About National Jungle Safari</h1>
          <p className="text-gray-600 text-lg">
            Discover the wonders of wildlife and nature conservation
          </p>
        </div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 animate-fade-in">
          <div>
            <h2 className="text-2xl font-bold text-green-600 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We are dedicated to preserving wildlife habitats and providing educational experiences that connect people with nature. Our safari tours are designed to be both thrilling and environmentally responsible.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Through guided tours, conservation programs, and community engagement, we strive to create a sustainable future for wildlife and local communities.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-green-600 mb-4">Wildlife Conservation</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our conservation efforts focus on protecting endangered species, restoring natural habitats, and supporting anti-poaching initiatives. A portion of every safari booking goes directly to conservation projects.
            </p>
            <ul className="text-gray-700 space-y-2">
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Tiger Conservation Program
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Elephant Habitat Protection
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Bird Sanctuary Management
              </li>
            </ul>
          </div>
        </div>

<div className="bg-green-100 rounded-lg p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-green-600 mb-6 text-center">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-white rounded-lg shadow-md">
              <div className="text-3xl font-bold text-green-600 mb-3">100%</div>
              <h3 className="font-semibold mb-2">Eco-Friendly</h3>
              <p className="text-gray-600 text-sm">Sustainable tourism practices</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-md">
              <div className="text-3xl font-bold text-green-600 mb-3">24/7</div>
              <h3 className="font-semibold mb-2">Support</h3>
              <p className="text-gray-600 text-sm">Expert guides and assistance</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-md">
              <div className="text-3xl font-bold text-green-600 mb-3">50+</div>
              <h3 className="font-semibold mb-2">Species</h3>
              <p className="text-gray-600 text-sm">Diverse wildlife to discover</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;