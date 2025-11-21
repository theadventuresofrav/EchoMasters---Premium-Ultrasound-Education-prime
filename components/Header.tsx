
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 px-[5%] backdrop-blur-xl bg-white/5 border-b border-white/10 sticky top-0 z-50">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent tracking-tighter">
          EchoMasters
        </h1>
        <p className="mt-2 text-sm text-white/70 font-light tracking-[2px]">
          PREMIUM ULTRASOUND EDUCATION
        </p>
      </div>
    </header>
  );
};

export default Header;
