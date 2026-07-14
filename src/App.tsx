/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import TopNav from './components/TopNav';
import SecondaryNav from './components/SecondaryNav';
import Hero from './components/Hero';
import FeatureCarousel from './components/FeatureCarousel';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f7] font-sans antialiased text-[#1d1d1f]">
      <TopNav />
      <SecondaryNav />
      
      <main>
        <Hero />
        <FeatureCarousel />
        
        {/* Placeholder for the white sections in the mockup */}
        <section className="bg-white py-32">
          <div className="max-w-[1200px] mx-auto px-4 flex justify-center">
            <div className="w-full h-96 rounded-[2rem] bg-[#f5f5f7] flex items-center justify-center text-[#86868b]">
              More features coming soon
            </div>
          </div>
        </section>
        
        <section className="bg-[#f5f5f7] py-32">
           <div className="max-w-[1200px] mx-auto px-4 flex justify-center">
            <div className="w-full h-96 rounded-[2rem] bg-white flex items-center justify-center text-[#86868b] shadow-sm">
              More features coming soon
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
