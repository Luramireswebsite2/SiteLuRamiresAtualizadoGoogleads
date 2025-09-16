import React from 'react';
import { CheckCircle, Zap, User, Heart } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/tracking';
import FormularioConsulta from './FormularioConsulta';

const HeroSection = () => {
  const cards = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Inovação que transforma",
      description: "Uma abordagem complementar aos tratamentos tradicionais. Conheça como a estimulação transcraniana por corrente contínua pode auxiliar no seu processo terapêutico com uma abordagem gentil e não invasiva."
    },
    {
      icon: <User className="w-8 h-8" />,
      title: "Tratamento personalizado",
      description: "Cada pessoa é única, e nossa abordagem também. Analisamos cuidadosamente seu caso e desenvolvemos um plano personalizado, considerando suas necessidades e objetivos terapêuticos."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Acompanhamento especializado",
      description: "Nossos pacientes relatam experiências positivas durante o processo terapêutico. Oferecemos suporte contínuo e monitoramento cuidadoso durante todo o tratamento."
    }
  ];

  return (
    <section id="inicio" className="pt-32 pb-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-8 mt-8">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Apoio especializado para sua <span className="text-[#2f6eb1]">jornada</span> de <span className="text-[#2f6eb1]">reabilitação neurológica</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Conheça como a neuromodulação, uma técnica gentil e não invasiva, pode auxiliar no processo de reabilitação da fala, memória e funções motoras.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/5567984123612?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20consulta"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('hero_primary_button')}
                data-cta="whatsapp"
                className="inline-flex items-center justify-center space-x-3 bg-[#2f6eb1] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#1e4f7a] transition-all duration-300 hover:scale-105"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                </svg>
                <span>Agendar Consulta</span>
              </a>
              
              <button 
                onClick={() => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center space-x-2 border-2 border-[#2f6eb1] text-[#2f6eb1] px-8 py-4 rounded-xl font-semibold hover:bg-[#2f6eb1] hover:text-white transition-all duration-300"
              >
                <span>Saiba Mais</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://i.ibb.co/V0pF838m/nova-imagem-sess-o-1.png" 
              alt="Neuromodulação tDCS - Tratamento inovador"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>

        {/* Cards informativos */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2f6eb1] to-[#1e4f7a] rounded-xl flex items-center justify-center text-white mb-6">
                {card.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {card.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Formulário de consulta */}
        <div className="mt-20">
          <FormularioConsulta />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;