
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="py-16 px-[5%] text-center relative">
      <div className="mb-8 inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-6 py-3 rounded-full font-bold text-sm">
        <span>🏆</span>
        <span>LUXURY LEARNING EXPERIENCE</span>
      </div>
      <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent leading-tight">
        Master the Art of<br />Ultrasound Imaging
      </h1>
      <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 leading-relaxed">
        Experience our world-class curriculum with cutting-edge animated explainers and interactive simulations. Elevate your expertise with EchoMasters.
      </p>
    </section>
  );
};

export default Hero;
