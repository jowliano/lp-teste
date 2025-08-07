import React from 'react';
import { tw } from '@twind/core';
import TextPressure from '../TextPressure';
import FallingText from '../FallingText';
import ASCIIText from '../ASCIIText';
import CountUp from '../CountUp'

const TextTestSection = () => {
  return (
    <section
      id="text-test"
      className={tw`min-h-screen flex items-center justify-center py-20`}
      style={{
        backgroundColor: 'rgba(243, 244, 246, 0.9)'
      }}
    >
      <div className={tw`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className={tw`text-center mb-16`}>
          <h2 className={tw`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4`}>
            Área de Teste de Efeitos de Texto
          </h2>
          <p className={tw`text-xl text-gray-600 max-w-3xl mx-auto mb-12`}>
            Use esta seção para testar diferentes componentes e efeitos de texto.
          </p>
                 </div>

         {/* Container para seus testes */}
         <div className={tw`bg-white rounded-2xl shadow-lg p-12 min-h-[400px] flex flex-col items-center justify-center`}>
           <div className={tw`text-center`}>
             <h3 className={tw`text-2xl font-bold text-gray-700 mb-8`}>
               Área de Teste
             </h3>
             
             {/* Aqui você pode adicionar seus componentes de teste */}
             <div className={tw`space-y-8`}>
               
               {/* Exemplo de área para teste 1 */}
               <div className={tw`bg-black border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[100px] flex items-center justify-center`}>
                 <TextPressure
                   text="teste 1"
                   flex={true}
                   alpha={false}
                   stroke={false}
                   width={true}
                 />
               </div>

               {/* Exemplo de área para teste 2 */}
               <div className={tw`border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[100px] flex items-center justify-center`}>
                 <p className={tw`text-gray-500`}>Área de Teste 2 - Adicione seus efeitos aqui</p>
               </div>

               {/* Exemplo de área para teste 3 */}
               <div className={tw`border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[200px] flex items-center justify-center overflow-hidden`}>
                 <div style={{width: '100%', height: '150px', position: 'relative'}}>
                   <ASCIIText
                     text='Teste 3'
                     enableWaves={true}
                     asciiFontSize={2}
                   />
                 </div>
                               
               </div>
               {/* Exemplo de área para teste 2 */}
               <div className={tw`border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[100px] flex items-center justify-center`}>
               <CountUp
                    from={0}
                    to={86}
                    separator=","
                    direction="up"
                    duration={1}
                    className="count-up-text"
                    />%
               </div>
               {/* Exemplo de área para teste 2 */}
               <div className={tw`border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[100px] flex items-center justify-center`}>
                 <p className={tw`text-gray-500`}>Área de Teste 2 - Adicione seus efeitos aqui</p>
               </div>                
               
             </div>
           </div>
         </div>
        

        {/* Instruções */}
        <div className={tw`mt-8 text-center`}>
          <p className={tw`text-sm text-gray-500`}>
            
            💡 Dica: Adicione seus componentes TextPressure, TextTrail ou outros efeitos nas áreas demarcadas acima
          </p>
          
        </div>
        
      </div>
      
    </section>
    
    
  );
};

export default TextTestSection;