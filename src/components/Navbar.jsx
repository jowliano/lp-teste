import React, { useState, useEffect } from 'react';
import { tw } from '@twind/core';
import TextPressure from '../TextPressure';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={tw`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className={tw`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className={tw`flex justify-between items-center h-16`}>
          {/* Logo */}
          <div className={tw`flex-shrink-0`}>
            <h1 className={tw`text-2xl font-bold ${
              scrolled ? 'text-gray-900' : 'text-white'
            } transition-colors duration-300`}>
              Logo
            </h1>
          </div>
          <div style={{width: '300px', height: '60px', margin: '0 auto'}}>
             <TextPressure
               text="Bem Vindo"
               flex={true}
               alpha={false}
               stroke={false}
               width={true}
               weight={true}
               italic={true}
               textColor="#ffffff"
               strokeColor="#ff0000"
               minFontSize={16}
             />
           </div>

          {/* Navigation Links */}
          <div className={tw`hidden md:block`}>
            <div className={tw`ml-10 flex items-baseline space-x-8`}>
              {['Home', 'Sobre', 'Serviços', 'Contato'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={tw`${
                    scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-gray-200'
                  } px-3 py-2 text-sm font-medium transition-colors duration-300`}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className={tw`md:hidden`}>
            <button
              className={tw`${
                scrolled ? 'text-gray-700' : 'text-white'
              } hover:text-primary-600 transition-colors duration-300`}
            >
              <svg
                className={tw`h-6 w-6`}
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;