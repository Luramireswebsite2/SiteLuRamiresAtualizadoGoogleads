import React from 'react';
import { CheckCircle, Users, Calendar } from 'lucide-react';
import FormularioConsulta from './FormularioConsulta';

const ComoFuncionaSection = () => {
  const etapas = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Avaliação personalizada",
      description: "Realizamos uma avaliação detalhada e personalizada. Nesta etapa inicial, entendemos seu histórico, analisamos suas necessidades e definimos objetivos terapêuticos. É o primeiro passo para um acompanhamento verdadeiramente personalizado.",
      image: "https://i.ibb.co/xKKwdcRP/avalia-o-personalizada.png"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Planejamento do tratamento",
      description: "Desenvolvemos um plano terapêutico personalizado, explicamos cada etapa do processo, garantindo que você se sinta confiante e bem informado sobre o acompanhamento.",
      image: "https://i.ibb.co/nNq0gTKr/planejamento-do-tratametno.png"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Sessões de neuromodulação",
      description: "Aplicamos estímulos suaves e controlados durante as sessões terapêuticas. Cada sessão é monitorada cuidadosamente, e ajustamos o protocolo conforme necessário para personalizar seu acompanhamento.",
      image: "https://i.ibb.co/Tq0fXngS/sess-es-de-neuromodula-es.png"
    }
  ];

  return (
    <>
      <section id="como-funciona" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-semibold text-gray-900">
                Como Funciona a <span className="text-[#2f6eb1]">Neuromodulação</span>
              </h2>
              <p className="text-xl text-gray-600">
                Conheça o Passo-a-Passo da Nossa Abordagem Terapêutica Especializada
              </p>
            </div>
            
            <div>
              <img 
                src="https://i.ibb.co/xtFybPf1/Imagem-sess-o-como-funciona-a-neuromodula-o.png" 
                alt="Como funciona a neuromodulação"
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {etapas.map((etapa, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative">
                <div className="mb-6">
                  <img 
                    src={etapa.image} 
                    alt={etapa.title}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                </div>
                
                <div className="w-16 h-16 bg-gradient-to-br from-[#2f6eb1] to-[#1e4f7a] rounded-xl flex items-center justify-center text-white mb-6">
                  {etapa.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {etapa.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {etapa.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FormularioConsulta />
    </>
  );
};

export default ComoFuncionaSection;