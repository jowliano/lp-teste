import React from 'react';
import { tw } from '@twind/core';

const AboutSection = () => {
  const features = [
    {
      icon: '🚀',
      title: 'Performance',
      description: 'Soluções otimizadas para máxima velocidade e eficiência.'
    },
    {
      icon: '💡',
      title: 'Inovação',
      description: 'Tecnologias de ponta para criar experiências únicas.'
    },
    {
      icon: '🎯',
      title: 'Precisão',
      description: 'Foco nos detalhes para entregar resultados excepcionais.'
    }
  ];

  return (
    <section
      id="sobre"
      className={tw`py-20 bg-gray-50`}
    >
      <div className={tw`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className={tw`text-center mb-16`}>
          <h2 className={tw`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4`}>
            Sobre Nós
          </h2>
          <p className={tw`text-xl text-gray-600 max-w-3xl mx-auto`}>
            Somos uma equipe apaixonada por tecnologia, dedicada a criar soluções 
            digitais que fazem a diferença no mundo dos negócios.
          </p>
        </div>

        <div className={tw`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16`}>
          {features.map((feature, index) => (
            <div
              key={index}
              className={tw`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}
            >
              <div className={tw`text-4xl mb-4 text-center`}>
                {feature.icon}
              </div>
              <h3 className={tw`text-xl font-semibold text-gray-900 mb-3 text-center`}>
                {feature.title}
              </h3>
              <p className={tw`text-gray-600 text-center`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className={tw`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
          <div>
            <h3 className={tw`text-2xl md:text-3xl font-bold text-gray-900 mb-6`}>
              Nossa Missão
            </h3>
            <p className={tw`text-gray-600 mb-6 leading-relaxed`}>
              Transformar ideias em realidade digital. Acreditamos que a tecnologia 
              deve ser uma ferramenta para simplificar e melhorar a vida das pessoas.
            </p>
            <p className={tw`text-gray-600 mb-8 leading-relaxed`}>
              Com anos de experiência no mercado, nossa equipe está preparada para 
              enfrentar os desafios mais complexos e entregar soluções que superam 
              as expectativas.
            </p>
            <div className={tw`flex items-center space-x-8`}>
              <div className={tw`text-center`}>
                <div className={tw`text-3xl font-bold text-primary-600`}>50+</div>
                <div className={tw`text-gray-600`}>Projetos</div>
              </div>
              <div className={tw`text-center`}>
                <div className={tw`text-3xl font-bold text-primary-600`}>5+</div>
                <div className={tw`text-gray-600`}>Anos</div>
              </div>
              <div className={tw`text-center`}>
                <div className={tw`text-3xl font-bold text-primary-600`}>100%</div>
                <div className={tw`text-gray-600`}>Satisfação</div>
              </div>
            </div>
          </div>
          <div className={tw`relative`}>
            <div className={tw`bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 text-white`}>
              <h4 className={tw`text-xl font-semibold mb-4`}>
                Pronto para começar?
              </h4>
              <p className={tw`mb-6 opacity-90`}>
                Entre em contato conosco e descubra como podemos ajudar 
                seu negócio a crescer.
              </p>
              <button className={tw`bg-white text-primary-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300`}>
                Fale Conosco
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;