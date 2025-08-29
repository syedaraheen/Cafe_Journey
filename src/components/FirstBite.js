import React from 'react';

const FirstBite = ({ scrollY }) => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-warm-50 to-cocoa-50 flex items-center py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-6">
            <h2 className="font-display text-4xl md:text-6xl font-bold text-cocoa-800">
              The First Bite
            </h2>
            <h3 className="font-script text-2xl md:text-3xl text-kurtos-600">
              → The Dream
            </h3>
            
            <div className="space-y-6 text-lg md:text-xl leading-relaxed text-cocoa-700">
              <p className="text-2xl md:text-3xl font-semibold text-cocoa-800">
                "That first bite became a dream I carried across continents."
              </p>
              <p>
                In that moment, as the warm, golden pastry melted in my mouth, 
                I knew I had found something extraordinary. The perfect balance 
                of crispy exterior and soft, warm interior, crowned with the 
                cool sweetness of ice cream.
              </p>
              <p>
                It wasn't just about the taste—it was about the experience, 
                the tradition, the joy that this simple dessert brought to 
                everyone who tasted it. And I knew I had to share this magic 
                with my home.
              </p>
            </div>

            {/* Decorative swirl pattern */}
            <div className="flex space-x-4 mt-8">
              <div className="w-16 h-1 bg-kurtos-400 rounded-full"></div>
              <div className="w-8 h-1 bg-kurtos-300 rounded-full"></div>
              <div className="w-12 h-1 bg-kurtos-200 rounded-full"></div>
              <div className="w-6 h-1 bg-kurtos-300 rounded-full"></div>
              <div className="w-10 h-1 bg-kurtos-400 rounded-full"></div>
            </div>
          </div>

          {/* Right Side - Video of Man Eating Cake */}
          <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-cocoa-800 to-cocoa-900">
                          <video 
                className="absolute inset-0 w-full h-full object-cover filter sepia brightness-125 contrast-110 saturate-120 hue-rotate-15"
                autoPlay 
                muted 
                loop 
                playsInline
              >
              <source src="/man eating cake.mp4" type="video/mp4" />
              {/* Fallback for browsers that don't support video */}
              <div className="absolute inset-0 bg-gradient-to-br from-kurtos-300 to-warm-400">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🎥</div>
                    <p className="text-xl font-semibold text-white">Man Eating Cake Video</p>
                    <p className="text-sm opacity-75">The First Bite Experience</p>
                  </div>
                </div>
              </div>
                          </video>
              
              {/* Dark overlay to hide watermark and enhance colors */}
              <div className="absolute inset-0 bg-gradient-to-br from-cocoa-900/60 to-cocoa-800/50 mix-blend-multiply"></div>
              
              
          </div>
        </div>
      </div>
    </section>
  );
};

export default FirstBite; 