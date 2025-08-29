import React from 'react';

const AirlineYears = ({ scrollY }) => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-warm-800 to-cocoa-700 flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Paper Plane GIF */}
          <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-cocoa-900 to-warm-900">
            <div className="absolute inset-0 flex items-center justify-center">
              <img 
                src="/paper-plane-stock-animation-96646-854x480.gif" 
                alt="Paper Plane Flying"
                className="w-full h-full object-contain filter sepia brightness-85 contrast-140 saturate-180 hue-rotate-25"
              />
            </div>
            
            {/* Very dark overlay to completely hide watermark */}
            <div className="absolute inset-0 bg-gradient-to-br from-cocoa-900/70 to-warm-900/60 mix-blend-multiply"></div>
            
            {/* Floating clouds effect */}
            <div className="absolute top-10 left-10 text-white text-4xl opacity-30 animate-float" style={{ animationDelay: '0s' }}>☁️</div>
            <div className="absolute top-20 right-20 text-white text-3xl opacity-40 animate-float" style={{ animationDelay: '2s' }}>☁️</div>
            <div className="absolute bottom-20 left-20 text-white text-5xl opacity-25 animate-float" style={{ animationDelay: '4s' }}>☁️</div>
          </div>

          {/* Right Side - Story Text */}
          <div className="text-white space-y-6">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-shadow">
              My Journey
            </h2>
            <h3 className="font-script text-2xl md:text-3xl text-kurtos-200">
              The Airline Years
            </h3>
            <div className="space-y-4 text-lg leading-relaxed">
              <p>
                For over a decade with Emirates Airlines, my office was the world. 
                From the bustling streets of Dubai, my home for 25 years, to the 
                historic avenues of Prague and Budapest, I was constantly searching 
                for that next unforgettable experience.
              </p>
              <p>
                Every flight was a new adventure, every destination a new story. 
                But little did I know that one of these journeys would change 
                everything forever.
              </p>
            </div>
            
            {/* Decorative elements */}
            <div className="flex space-x-4 mt-8">
              <div className="w-16 h-1 bg-warm-500 rounded-full"></div>
              <div className="w-8 h-1 bg-cocoa-400 rounded-full"></div>
              <div className="w-12 h-1 bg-kurtos-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AirlineYears; 