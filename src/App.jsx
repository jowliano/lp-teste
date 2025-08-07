import React from 'react';
import { install, tw } from '@twind/core';
import config from './twind.config.js';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TextTestSection from './components/TextTestSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';


// Install Twind
install(config);

function App() {
  return (
    <div className={tw`min-h-screen relative`}>

        <Navbar />
        <main>
          <HeroSection />
          <TextTestSection />
          <AboutSection />
          <ServicesSection />
        </main>
      
      {/* Footer */}
      <footer className={tw`bg-gray-900 text-white py-12`}>
        <div className={tw`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}>
          <div className={tw`grid grid-cols-1 md:grid-cols-4 gap-8`}>
            <div className={tw`col-span-1 md:col-span-2`}>
              <h3 className={tw`text-2xl font-bold mb-4`}>Logo</h3>
              <p className={tw`text-gray-400 mb-6 max-w-md`}>
                Transformando ideias em realidade digital. Criamos experiências 
                incríveis que fazem a diferença.
              </p>

              
              <div className={tw`flex space-x-4`}>
                {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                  <button
                    key={social}
                    className={tw`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-300`}
                  >
                    <svg className={tw`w-5 h-5`} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className={tw`text-lg font-semibold mb-4`}>Links Rápidos</h4>
              <ul className={tw`space-y-2`}>
                {['Home', 'Sobre', 'Serviços', 'Portfolio', 'Contato'].map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className={tw`text-gray-400 hover:text-white transition-colors duration-300`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className={tw`text-lg font-semibold mb-4`}>Contato</h4>
              <div className={tw`space-y-2 text-gray-400`}>
                <p>email@exemplo.com</p>
                <p>+55 (11) 99999-9999</p>
                <p>São Paulo, SP</p>
              </div>
            </div>
          </div>
          
          <div className={tw`border-t border-gray-800 mt-12 pt-8 text-center`}>
            <p className={tw`text-gray-400`}>
              © 2024 Landing Page. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;