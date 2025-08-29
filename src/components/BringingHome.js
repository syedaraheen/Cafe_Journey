import React from 'react';

const BringingHome = ({ scrollY }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video 
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay 
        muted 
        loop 
        playsInline
        preload="auto"
      >
        <source src="/bringing it home (2).mp4" type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-800 to-green-600">
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="text-6xl mb-4">🎪</div>
              <p className="text-lg">Islamabad Food Festival Video</p>
              <p className="text-sm opacity-75">Taste Fest 2023</p>
            </div>
          </div>
        </div>
      </video>

      {/* Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`,
          backgroundImage: 'linear-gradient(45deg, rgba(34, 139, 34, 0.2), rgba(0, 100, 0, 0.2))'
        }}
      ></div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="bg-warm-50/85 rounded-3xl p-8 md:p-12 backdrop-blur-md border border-warm-200/50 shadow-2xl">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 text-cocoa-800 drop-shadow-lg">
            Bringing It Home
          </h2>
          <h3 className="font-script text-2xl md:text-3xl mb-8 text-kurtos-600 drop-shadow-lg">
            Islamabad Launch
          </h3>
          
          <div className="space-y-6 text-lg md:text-xl leading-relaxed">
            <p className="text-2xl md:text-3xl font-semibold text-cocoa-800 drop-shadow-lg">
              "In 2023, we introduced <span className="text-kurtos-600 font-bold">Kurtós</span> to Islamabad — and your love <span className="text-kurtos-600 font-bold">inspired us to stay.</span>"
            </p>
            <p className="text-cocoa-700 drop-shadow-md">
              The Taste Fest was our moment of truth. With trembling hands and 
              hopeful hearts, we presented our European treasure to the people 
              of Islamabad. The response was beyond anything we could have imagined.
            </p>
            <p className="text-cocoa-700 drop-shadow-md">
              Your smiles, your joy, your love for our chimney cakes—it was the 
              final sign we needed. The dream that began on a European street 
              corner had found its home in the heart of Pakistan.
            </p>
          </div>


        </div>
      </div>


    </section>
  );
};

export default BringingHome; 