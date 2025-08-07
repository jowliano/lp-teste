import React from 'react';
import { tw } from '@twind/core';

const ServicesSection = () => {
  const services = [
    {
      title: 'Desenvolvimento Web',
      description: 'Criamos sites e aplicações web modernas, responsivas e otimizadas para todos os dispositivos.',
      features: ['React/Vue.js', 'Node.js', 'Design Responsivo', 'SEO Otimizado'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Design UI/UX',
      description: 'Desenvolvemos interfaces intuitivas e experiências de usuário que convertem visitantes em clientes.',
      features: ['Prototipagem', 'Wireframes', 'Design System', 'Testes de Usabilidade'],
      color: 'from-green-500 to-teal-600'
    },
    {
      title: 'Consultoria Digital',
      description: 'Oferecemos consultoria especializada para transformação digital e estratégias de crescimento online.',
      features: ['Análise de Mercado', 'Estratégia Digital', 'Otimização', 'Métricas'],
      color: 'from-orange-500 to-red-600'
    }
  ];

  return (
    <section
      id="serviços"
      className={tw`py-20 bg-white`}
    >
      <div className={tw`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className={tw`text-center mb-16`}>
          <h2 className={tw`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4`}>
            Nossos Serviços
          </h2>
          <p className={tw`text-xl text-gray-600 max-w-3xl mx-auto`}>
            Oferecemos uma gama completa de serviços digitais para atender 
            todas as necessidades do seu negócio.
          </p>
        </div>

        <div className={tw`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16`}>
          {services.map((service, index) => (
            <div
              key={index}
              className={tw`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 overflow-hidden`}
            >
              {/* Gradient Background */}
              <div className={tw`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <div className={tw`relative p-8`}>
                {/* Icon */}
                <div className={tw`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <svg
                    className={tw`w-8 h-8 text-white`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>

                <h3 className={tw`text-xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:${service.color} transition-all duration-300`}>
                  {service.title}
                </h3>

                <p className={tw`text-gray-600 mb-6 leading-relaxed`}>
                  {service.description}
                </p>

                <ul className={tw`space-y-2`}>
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className={tw`flex items-center text-sm text-gray-500`}
                    >
                      <svg
                        className={tw`w-4 h-4 text-green-500 mr-2 flex-shrink-0`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className={tw`mt-6 w-full bg-gradient-to-r ${service.color} text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300`}>
                  Saiba Mais
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className={tw`text-center bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 text-white`}>
          <h3 className={tw`text-2xl md:text-3xl font-bold mb-4`}>
            Pronto para transformar sua ideia em realidade?
          </h3>
          <p className={tw`text-xl mb-8 opacity-90 max-w-2xl mx-auto`}>
            Entre em contato conosco hoje mesmo e descubra como podemos 
            ajudar seu projeto a alcançar o sucesso.
          </p>
          <div className={tw`flex flex-col sm:flex-row gap-4 justify-center items-center`}>
            <button className={tw`bg-white text-primary-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105`}>
              Solicitar Orçamento
            </button>
            <button className={tw`border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-primary-600 transition-all duration-300`}>
              Ver Portfolio
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;