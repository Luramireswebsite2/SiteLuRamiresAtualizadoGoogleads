import React from 'react';
import { Star, Quote } from 'lucide-react';
import { trackCTAClick } from '../utils/tracking';

const TestemunhosSection = () => {
  const testemunhosImagens = [
    "https://i.ibb.co/wFQJKDWk/1.jpg",
    "https://i.ibb.co/8LdgNdCD/2.jpg",
    "https://i.ibb.co/d4qYVdbg/3.jpg",
    "https://i.ibb.co/Fq5JZbyC/4.jpg"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6">
            O Que Os <span className="text-[#2f6eb1]">Pacientes</span> Dizem
          </h2>
          <p className="text-xl text-gray-600">
            Histórias reais de transformação e recuperação
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testemunhosImagens.map((imagem, index) => (
            <div key={index} className="overflow-hidden">
              <img 
                src={imagem} 
                alt={`Depoimento ${index + 1}`}
                className="w-full h-auto object-contain"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Faça parte das histórias de sucesso da nossa clínica
          </p>
          <a 
            href="https://wa.me/5567984123612?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20consulta"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCTAClick('testemunhos_contact_button', 'secondary_cta')}
            data-cta="whatsapp"
            className="inline-flex items-center space-x-3 bg-[#2f6eb1] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#1e4f7a] transition-all duration-300 hover:scale-105"
          >
            <span>Agende sua consulta</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestemunhosSection;