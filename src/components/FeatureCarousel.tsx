import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function FeatureCarousel() {
  return (
    <section className="bg-[#000000] text-white py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-12">
          Explore what's new for visionOS 27.
        </h2>

        <div className="relative">
          {/* Carousel Track */}
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
            
            {/* Feature Card 1 */}
            <div className="snap-center shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-[4/3] rounded-[2rem] overflow-hidden relative flex flex-col justify-end p-8 md:p-12 group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              {/* Fake image representation for the UI */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1622737133809-d95047b9e673?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700 ease-in-out"></div>
              
              <div className="relative z-20 text-center max-w-lg mx-auto">
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3 text-shadow-sm">
                  New Siri AI. An even more capable AI assistant with expanded intelligence to be more helpful every day.<sup className="text-sm">1</sup>
                </h3>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="snap-center shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-[4/3] rounded-[2rem] overflow-hidden relative flex flex-col justify-end p-8 md:p-12 group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700 ease-in-out"></div>
              
              <div className="relative z-20 text-center max-w-lg mx-auto">
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3 text-shadow-sm">
                  Immersive Environments. Step into completely new worlds with breathtaking detail.
                </h3>
              </div>
            </div>
            
             {/* Feature Card 3 */}
             <div className="snap-center shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-[4/3] rounded-[2rem] overflow-hidden relative flex flex-col justify-end p-8 md:p-12 group bg-[#2d2d2f]">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              
              <div className="relative z-20 text-center max-w-lg mx-auto">
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3 text-shadow-sm">
                  Spatial Audio Pro. Hear sound all around you with unprecedented clarity.
                </h3>
              </div>
            </div>

          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-end gap-4 mt-6">
            <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-md">
              <ChevronLeft size={20} />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-md">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
