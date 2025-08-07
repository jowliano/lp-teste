import React from 'react';
import { tw } from '@twind/core';
import Magnet from '../Magnet'
import SplashCursor from '../SplashCursor'
import Threads from '../Threads'




const HeroSection = () => {
  return (
    <section
      id="home"
      className={tw`relative min-h-screen flex items-center justify-center text-white overflow-hidden`}
    >
      {/* Background Threads - Fixed behind all content */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none'
      }}>
        <Threads
          amplitude={1}
          distance={0}
          enableMouseInteraction={true}
        />
      </div>

      {/* Background Overlay */}
      <div 
        className={tw`absolute inset-0`}
        style={{
          background: 'linear-gradient(135deg, rgba(72, 59, 246, 0.44) 0%, rgba(29, 79, 216, 0.83) 100%)',
          zIndex: 2
        }}
      />

      <SplashCursor />


      <div className={tw`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center`} style={{ zIndex: 10 }}>
        <h1 className={tw`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight`}>
          Bem-vindo ao
          <span className={tw`block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500`}>
            Futuro Digital
          </span>

        </h1>
        
        <p className={tw`text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-blue-100`}>
          Criamos experiências digitais incríveis que transformam ideias em realidade. 
          Descubra como podemos levar seu negócio para o próximo nível.
        </p>



        <div className={tw`flex flex-col sm:flex-row gap-4 justify-center items-center`}>
          <Magnet padding={500} disabled={false} magnetStrength={20}>
          <button className={tw`bg-white text-primary-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg`}>
            Começar Agora
          </button>            
            
          </Magnet>
          <button className={tw`border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-primary-600 transition-all duration-300`}>
            Saiba Mais
          </button>

        </div>
        
      </div>



      {/* Scroll Indicator */}
      <div className={tw`absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce`} style={{ zIndex: 10 }}>
        <svg
          className={tw`w-6 h-6 text-white`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;