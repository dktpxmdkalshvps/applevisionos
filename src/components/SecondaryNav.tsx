export default function SecondaryNav() {
  const items = ['Overview', 'iOS', 'macOS', 'iPadOS', 'watchOS', 'visionOS', 'Apple Intelligence'];
  
  return (
    <div className="bg-[#1d1d1f] border-b border-[#424245] py-3 text-sm">
      <div className="max-w-4xl mx-auto px-4 flex justify-center flex-wrap gap-2 md:gap-4">
        {items.map((item) => (
          <a
            key={item}
            href="#"
            className={`px-3 py-1.5 rounded-full transition-colors flex items-center ${
              item === 'visionOS' 
                ? 'bg-[#f5f5f7] text-[#1d1d1f] font-medium' 
                : 'text-[#f5f5f7] hover:text-white'
            }`}
          >
            {item === 'Apple Intelligence' && (
              <span className="inline-block mr-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </span>
            )}
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}
