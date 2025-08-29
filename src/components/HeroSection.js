import React from 'react';

const HeroSection = ({ scrollY }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video 
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay 
        muted 
        loop 
        playsInline
      >
        <source src="/chimney_cake.mp4" type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        <div className="absolute inset-0 bg-gradient-to-br from-warm-800 to-cocoa-700">
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="text-6xl mb-4">🎥</div>
              <p className="text-lg">Chimney Cake Baking Video</p>
            </div>
          </div>
        </div>
      </video>
      
      {/* Video Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="font-display text-6xl md:text-8xl font-bold mb-6 text-shadow animate-fade-in">
          WHERE EVERY SWIRL TELLS A TALE!
        </h1>
        <p className="font-script text-2xl md:text-3xl mb-8 text-shadow animate-slide-up">
          From the Runways of the World to the Heart of Islamabad
        </p>
        <button className="bg-kurtos-500 hover:bg-kurtos-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg animate-slide-up">
          Taste Our Story
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 