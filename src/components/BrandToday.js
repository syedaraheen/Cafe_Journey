import React from 'react';

const BrandToday = ({ scrollY }) => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-cocoa-800 to-warm-900 flex items-center justify-center py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Kurtos Image */}
          <div className="relative mb-12">
            <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl mx-auto max-w-5xl">
              <img 
                src="/kurtos" 
                alt="Kurtos Bakery - Where every swirl tells a tale" 
                className="w-full h-full object-cover"
              />
              {/* Overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/60 via-transparent to-transparent"></div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-8 max-w-4xl mx-auto text-white">
            <h2 className="font-display text-4xl md:text-6xl font-bold text-shadow">
              The Brand Today
            </h2>
            
            <div className="space-y-6 text-lg md:text-xl leading-relaxed">
              <p className="text-2xl md:text-3xl font-semibold text-shadow">
                "Kurtós isn't just a dessert. It's my story, now shared with you."
              </p>
              <p>
                Now, after a lifetime of exploration, we've landed for good. 
                Kurtós isn't just a brand; it's a piece of my story. It's the 
                warmth of European tradition, perfected over centuries, now 
                shared with our city as its permanent home.
              </p>
              <p>
                We invited you to taste the world. You inspired us to stay. 
                Welcome to Kurtós, where every swirl tells a tale of passion, 
                tradition, and sweet success.
              </p>
            </div>

            {/* Final CTA Button */}
            <div className="mt-12">
              <button className="bg-kurtos-500 hover:bg-kurtos-600 text-white font-bold py-6 px-12 rounded-full text-xl md:text-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl animate-slide-up">
                Join Our Story – Taste the Tradition
              </button>
            </div>

            {/* Location Info */}
            <div className="mt-12 p-6 glass-effect rounded-2xl max-w-md mx-auto">
              <h3 className="font-script text-2xl mb-4 text-kurtos-200">Visit Us Today</h3>
              <p className="text-lg">Shop #5, Mosaic District</p>
              <p className="text-lg">I-8 Markaz, Islamabad</p>
              <p className="text-lg text-kurtos-300">0317 5818580</p>
            </div>

            {/* Decorative swirl pattern */}
            <div className="flex justify-center space-x-4 mt-12">
              <div className="w-20 h-1 bg-kurtos-400 rounded-full"></div>
              <div className="w-12 h-1 bg-kurtos-300 rounded-full"></div>
              <div className="w-16 h-1 bg-kurtos-200 rounded-full"></div>
              <div className="w-8 h-1 bg-kurtos-300 rounded-full"></div>
              <div className="w-14 h-1 bg-kurtos-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandToday; 