

import React, { useState, useEffect, useRef } from 'react';
import Button from '../components/Button';

const Home = () => {
  const [showElements, setShowElements] = useState(false);
  const [titleClicked, setTitleClicked] = useState(false);
  const [taglineClicked, setTaglineClicked] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Responsive utilities
  const isMobile = () => window.innerWidth <= 768;
  const isTablet = () => window.innerWidth > 768 && window.innerWidth <= 1024;

  useEffect(() => {
    const handleResize = () => {
      // Handle responsive behavior
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowElements(true), 500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => {
              const newSet = new Set(prev);
              newSet.add(entry.target.id);
              return newSet;
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const isVisible = (id: string) => visibleSections.has(id);

  const animals = [
    { emoji: '🐅', name: 'Royal Bengal Tiger', desc: 'The majestic king of the jungle, a rare and powerful predator.' },
    { emoji: '🦁', name: 'Asiatic Lion', desc: 'Pride of Gir, the only wild population of Asiatic lions.' },
    { emoji: '🐘', name: 'Indian Elephant', desc: 'Gentle giants roaming through lush green forests.' },
    { emoji: '🦚', name: 'Indian Peacock', desc: 'The national bird, dancing in vibrant colors of nature.' },
    { emoji: '🐆', name: 'Indian Leopard', desc: 'Stealthy and swift, the ghost of the forest.' },
    { emoji: '🦌', name: 'Spotted Deer', desc: 'Graceful herds spotted across open grasslands.' },
  ];

  const stats = [
    { number: '500+', label: 'Wildlife Species', icon: '🦜' },
    { number: '50,000+', label: 'Happy Visitors', icon: '😊' },
    { number: '1,200+', label: 'Acres of Jungle', icon: '🌳' },
    { number: '100+', label: 'Safari Routes', icon: '🛤️' },
  ];

  const experiences = [
    { title: 'Morning Safari 🌅', desc: 'Witness the jungle wake up. Golden light, misty trails, and early bird calls make this an unforgettable experience.', gradient: 'from-orange-500 to-yellow-500' },
    { title: 'Night Safari 🌙', desc: 'Explore the jungle under the stars. Spot nocturnal creatures and hear the symphony of the wild night.', gradient: 'from-indigo-600 to-purple-600' },
    { title: 'Bird Watching 🦅', desc: 'Over 200 species of exotic birds. A paradise for bird lovers and nature photographers.', gradient: 'from-green-500 to-teal-500' },
    { title: 'Jungle Camping 🏕️', desc: 'Sleep under the stars, surrounded by nature. Bonfire, stories, and the raw beauty of the wild.', gradient: 'from-amber-600 to-red-600' },
  ];

return (
    <div className="w-full">

      {/* ===================== HERO SECTION ===================== */}
      <div className="relative w-full min-h-screen-mobile overflow-hidden bg-black">
        {/* VIDEO BACKGROUND */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          style={{ minWidth: '100%', minHeight: '100%', maxHeight: '100vh' }}
        >
          <source src="/videos/jungle1.mp4" type="video/mp4" />
        </video>

        {/* LIGHT OVERLAY */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* CONTENT */}
        <div className="relative z-10 flex items-center justify-center min-h-screen-mobile text-center text-white px-4">
          <div>
            <h1
              onClick={() => setTitleClicked(!titleClicked)}
              className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 cursor-pointer select-none
                transition-all duration-700 ease-in-out
                ${showElements ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                ${titleClicked
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 scale-110 drop-shadow-[0_0_30px_rgba(255,200,0,0.8)]'
                  : 'text-white hover:text-yellow-200 hover:scale-105 hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]'
                }
              `}
            >
              National Jungle Safari 🐅
            </h1>

            <p
              onClick={() => setTaglineClicked(!taglineClicked)}
              className={`text-lg md:text-2xl mb-8 cursor-pointer select-none
                transition-all duration-700 ease-in-out
                ${taglineClicked
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-emerald-400 to-teal-500 scale-110 tracking-widest drop-shadow-[0_0_20px_rgba(0,255,150,0.7)]'
                  : 'text-green-200 hover:text-green-100 hover:scale-105 hover:tracking-wide hover:drop-shadow-[0_0_10px_rgba(0,255,100,0.4)]'
                }
              `}
            >
              Explore the wild. Feel the nature. Live the adventure 🌿
            </p>

            <div className="space-x-4">
              <Button onClick={() => window.location.href = '/parks'}>
                Book Safari
              </Button>
              <Button onClick={() => window.location.href = '/about'}>
                Learn More
              </Button>
            </div>

            {/* Scroll down indicator */}
            <div className="mt-12 animate-bounce">
              <span className="text-white/70 text-3xl">↓</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== STATS SECTION ===================== */}
      <div
        id="stats"
        ref={(el) => { sectionRefs.current['stats'] = el; }}
        className="relative bg-gradient-to-r from-green-900 via-emerald-900 to-green-900 py-8 md:py-12"
      >
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`text-center transition-all duration-700 delay-${i * 150}
                ${isVisible('stats') ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-90'}
              `}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="text-5xl mb-3">{stat.icon}</div>
              <div className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
                {stat.number}
              </div>
              <div className="text-green-200 text-sm md:text-lg mt-2 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ===================== WILDLIFE SECTION ===================== */}
      <div
        id="wildlife"
        ref={(el) => { sectionRefs.current['wildlife'] = el; }}
        className="bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 py-12 md:py-16 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <h2
            className={`text-2xl md:text-4xl font-bold text-center mb-4 transition-all duration-1000
              ${isVisible('wildlife') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
            `}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400">
              Meet Our Wildlife
            </span> 🦁
          </h2>
          <p className={`text-center text-gray-400 mb-8 text-sm md:text-base transition-all duration-1000`}>
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {animals.map((animal, i) => (
              <div
                key={i}
                className={`group bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 md:p-8
                  hover:bg-gradient-to-br hover:from-green-900/40 hover:to-emerald-900/40 hover:border-green-500/50
                  hover:shadow-[0_0_40px_rgba(0,255,100,0.15)] hover:scale-105
                  transition-all duration-500 cursor-pointer
                  ${isVisible('wildlife') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}
                `}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="text-6xl mb-4 group-hover:scale-125 group-hover:rotate-6 transition-all duration-500">
                  {animal.emoji}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-green-300 transition-colors duration-300">
                  {animal.name}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {animal.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================== EXPERIENCES SECTION ===================== */}
      <div
        id="experiences"
        ref={(el) => { sectionRefs.current['experiences'] = el; }}
        className="bg-gradient-to-b from-gray-950 to-black py-20 md:py-28 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <h2
            className={`text-3xl md:text-5xl font-bold text-center mb-4 transition-all duration-1000
              ${isVisible('experiences') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
            `}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-pink-400">
              Safari Experiences
            </span> ✨
          </h2>
          <p className={`text-center text-gray-400 mb-12 text-lg md:text-xl transition-all duration-1000 delay-200
            ${isVisible('experiences') ? 'opacity-100' : 'opacity-0'}
          `}>
            Choose your adventure — every moment is breathtaking
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl p-8 md:p-10
                  bg-gradient-to-br ${exp.gradient} bg-opacity-10
                  border border-white/10 hover:border-white/30
                  hover:shadow-[0_0_60px_rgba(255,255,255,0.1)] hover:scale-[1.03]
                  transition-all duration-500 cursor-pointer
                  ${isVisible('experiences') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}
                `}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all duration-500"></div>

                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:scale-105 transition-transform duration-300">
                    {exp.title}
                  </h3>
                  <p className="text-gray-200 text-base md:text-lg leading-relaxed">
                    {exp.desc}
                  </p>
                  <div className="mt-6 text-white/60 group-hover:text-white group-hover:translate-x-2 transition-all duration-300 text-lg">
                    Explore →
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================== WHY CHOOSE US SECTION ===================== */}
      <div
        id="whychoose"
        ref={(el) => { sectionRefs.current['whychoose'] = el; }}
        className="bg-gradient-to-b from-black via-green-950/30 to-gray-950 py-20 md:py-28 px-4"
      >
        <div className="max-w-5xl mx-auto text-center">
          <h2
            className={`text-3xl md:text-5xl font-bold mb-16 transition-all duration-1000
              ${isVisible('whychoose') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
            `}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400">
              Why Choose Us?
            </span> 🏆
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🛡️', title: '100% Safe Safari', desc: 'Trained guides, secure vehicles, and safety protocols that ensure a worry-free experience.' },
              { icon: '📸', title: 'Best Photo Spots', desc: 'Exclusive routes designed for wildlife photographers to capture once-in-a-lifetime shots.' },
              { icon: '🌱', title: 'Eco Friendly', desc: 'We believe in sustainable tourism. Every safari supports conservation and local communities.' },
            ].map((item, i) => (
              <div
                key={i}
                className={`bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8
                  hover:bg-green-900/30 hover:border-green-500/40 hover:shadow-[0_0_40px_rgba(0,200,100,0.15)]
                  hover:-translate-y-2 transition-all duration-500
                  ${isVisible('whychoose') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}
                `}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                <div className="text-5xl mb-5">{item.icon}</div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================== TESTIMONIAL SECTION ===================== */}
      <div
        id="testimonials"
        ref={(el) => { sectionRefs.current['testimonials'] = el; }}
        className="bg-gradient-to-b from-gray-950 to-black py-20 md:py-28 px-4"
      >
        <div className="max-w-5xl mx-auto">
          <h2
            className={`text-3xl md:text-5xl font-bold text-center mb-14 transition-all duration-1000
              ${isVisible('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
            `}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">
              What Visitors Say
            </span> 💬
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'Rahul Sharma', text: 'Best safari experience ever! Spotted a tiger within the first hour. The guides were incredibly knowledgeable. Will definitely come back! 🐅', rating: '⭐⭐⭐⭐⭐' },
              { name: 'Priya Patel', text: 'A magical experience! The night safari was absolutely breathtaking. The sounds of the jungle under the stars — unforgettable! 🌙', rating: '⭐⭐⭐⭐⭐' },
              { name: 'Amit Kumar', text: 'Took my family here and everyone loved it. Kids were thrilled to see elephants up close. Great safety measures too! 🐘', rating: '⭐⭐⭐⭐⭐' },
              { name: 'Sarah Johnson', text: 'As a wildlife photographer, this is paradise! The photo spots are incredible and the early morning light is pure magic. 📸', rating: '⭐⭐⭐⭐⭐' },
            ].map((review, i) => (
              <div
                key={i}
                className={`bg-gradient-to-br from-gray-900 to-gray-800/50 border border-gray-700/50 rounded-2xl p-8
                  hover:border-purple-500/30 hover:shadow-[0_0_30px_rgba(150,100,255,0.15)]
                  transition-all duration-500
                  ${isVisible('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                `}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="text-2xl mb-3">{review.rating}</div>
                <p className="text-gray-300 italic text-base md:text-lg mb-5">"{review.text}"</p>
                <div className="text-white font-bold text-lg">— {review.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================== CTA SECTION ===================== */}
      <div
        id="cta"
        ref={(el) => { sectionRefs.current['cta'] = el; }}
        className="relative bg-gradient-to-r from-green-900 via-emerald-800 to-green-900 py-24 md:py-32 px-4 overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 text-8xl animate-pulse">🌿</div>
          <div className="absolute bottom-10 right-10 text-8xl animate-bounce">🍃</div>
          <div className="absolute top-1/2 left-1/4 text-6xl animate-pulse">🦋</div>
          <div className="absolute top-1/3 right-1/4 text-6xl animate-bounce">🐾</div>
        </div>

        <div className={`max-w-4xl mx-auto text-center relative z-10 transition-all duration-1000
          ${isVisible('cta') ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}
        `}>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Ready for the Adventure of a Lifetime? 🌍
          </h2>
          <p className="text-lg md:text-2xl text-green-200 mb-10 max-w-2xl mx-auto">
            Book your safari today and create memories that will last forever. The jungle is calling! 🐅
          </p>
          <div className="space-x-4">
            <Button onClick={() => window.location.href = '/booking'}>
              🎫 Book Now
            </Button>
            <Button onClick={() => window.location.href = '/contact'}>
              📞 Contact Us
            </Button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;
