export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-[#1d1d1f] to-[#000000] text-white pt-16 pb-24 overflow-hidden relative">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col items-center text-center relative z-20">
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-[#f5f5f7] mb-2">
          visionOS 27 Preview
        </h2>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-4 leading-tight">
          Introducing Siri AI.<br />
          Truly helpful. Truly yours.
        </h1>
        <p className="text-lg md:text-xl text-[#86868b] max-w-2xl mb-12">
          visionOS 27 coming this fall.<br />
          Siri AI coming in English later this year.
        </p>

        {/* Spline 3D Integration */}
        <div className="w-full h-[60vh] md:h-[70vh] lg:h-[80vh] rounded-[2rem] overflow-hidden relative shadow-[0_0_100px_rgba(255,255,255,0.05)] border border-white/5">
          <div className="absolute inset-0 flex items-center justify-center bg-[#000]">
            <div className="animate-pulse text-[#86868b] text-sm">Loading 3D Experience...</div>
          </div>
          <iframe 
            src='https://my.spline.design/visionosiconsin3d-JEQE4qWcsajaRiPkHEiYXFLb/' 
            frameBorder='0' 
            width='100%' 
            height='100%'
            className="absolute inset-0 w-full h-full z-10"
            title="visionOS 3D Icons"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
