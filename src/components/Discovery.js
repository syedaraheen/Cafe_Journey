import React from 'react';

const Discovery = ({ scrollY }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video 
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay 
        muted 
        loop 
        playsInline
      >
        <source src="/european_street_corner.mp4" type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-800 to-orange-700">
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="text-6xl mb-4">🏛️</div>
              <p className="text-lg">Prague/Budapest Street Video</p>
              <p className="text-sm opacity-75">European Street Corner</p>
            </div>
          </div>
        </div>
      </video>

      {/* Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
          backgroundImage: 'linear-gradient(45deg, rgba(139, 69, 19, 0.3), rgba(160, 82, 45, 0.3))'
        }}
      ></div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <div className="bg-cocoa-800/60 backdrop-blur-md rounded-3xl p-10 md:p-16 shadow-2xl border border-cocoa-600/20 relative overflow-hidden">
          {/* Blurred corner overlays for smudged effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cocoa-800/40 via-transparent to-transparent rounded-3xl blur-sm"></div>
          <div className="absolute inset-0 bg-gradient-to-tl from-cocoa-800/40 via-transparent to-transparent rounded-3xl blur-sm"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-cocoa-800/30 via-transparent to-transparent rounded-3xl blur-md"></div>
          <div className="absolute inset-0 bg-gradient-to-bl from-cocoa-800/30 via-transparent to-transparent rounded-3xl blur-md"></div>
          
          {/* Content wrapper */}
          <div className="relative z-10">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 text-white">
            The Discovery
          </h2>
          <h3 className="font-script text-2xl md:text-3xl mb-8 text-kurtos-200">
            Europe Street Corner
          </h3>
          <p className="text-xl md:text-2xl leading-relaxed text-white font-semibold">
            On a charming street corner, I found not just a dessert, but joy.
          </p>
          <p className="text-lg md:text-xl mt-6 text-white/90 leading-relaxed">
            The warm, sweet aroma of freshly baked Kurtós Kalacs, spiraled into a 
            golden chimney and crowned with a decadent swirl of ice cream. It was 
            more than a dessert; it was a moment of pure, unadulterated joy—a 
            masterpiece of texture and taste.
          </p>
          </div>
        </div>
      </div>

      {/* Floating elements for ambiance */}
      <div className="absolute top-20 left-20 text-white text-3xl opacity-40 animate-float">🏰</div>
      <div className="absolute bottom-20 right-20 text-white text-4xl opacity-30 animate-float" style={{ animationDelay: '2s' }}>🌆</div>
      <div className="absolute top-1/2 left-10 text-white text-2xl opacity-50 animate-float" style={{ animationDelay: '4s' }}>☕</div>
    </section>
  );
};

export default Discovery; 