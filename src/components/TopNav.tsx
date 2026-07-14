import { Search, ShoppingBag, Menu } from 'lucide-react';

export default function TopNav() {
  return (
    <nav className="bg-[#1d1d1f]/90 backdrop-blur-md sticky top-0 z-50 text-[#f5f5f7] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-11">
          <a href="#" className="opacity-80 hover:opacity-100 transition-opacity flex items-center">
            {/* Apple Logo SVG */}
            <svg viewBox="0 0 14 18" className="fill-current w-[14px] h-[18px]">
              <path d="M7.747,3.136c0.518-0.643,0.852-1.463,0.768-2.285c-0.751,0.034-1.637,0.521-2.179,1.155C5.83,2.57,5.438,3.41,5.539,4.218 C6.38,4.275,7.229,3.78,7.747,3.136 M9.773,9.456c-0.016-2.091,1.722-3.088,1.798-3.139c-0.963-1.41-2.456-1.611-3.003-1.635 c-1.282-0.124-2.502,0.768-3.15,0.768c-0.648,0-1.666-0.748-2.73-0.725C1.298,4.743,0.228,5.556-0.457,6.721 C-1.859,9.155,0.264,12.753,1.603,14.717c0.668,0.966,1.45,2.029,2.493,1.996c1.009-0.032,1.402-0.644,2.62-0.644 c1.201,0,1.558,0.644,2.62,0.627c1.096-0.015,1.776-0.966,2.427-1.932c0.751-1.101,1.066-2.177,1.082-2.234 C12.83,12.506,9.789,11.353,9.773,9.456" />
            </svg>
          </a>
          
          <div className="hidden md:flex space-x-8">
            {['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'Vision', 'AirPods', 'TV & Home', 'Entertainment', 'Accessories', 'Support'].map((item) => (
              <a key={item} href="#" className="opacity-80 hover:opacity-100 transition-opacity">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-6">
            <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
              <Search size={14} />
            </a>
            <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
              <ShoppingBag size={14} />
            </a>
            <button className="md:hidden opacity-80 hover:opacity-100 transition-opacity">
              <Menu size={16} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
