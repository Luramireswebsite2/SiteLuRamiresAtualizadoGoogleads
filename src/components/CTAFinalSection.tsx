import React from 'react';
import { ArrowRight, Phone, Clock, MapPin } from 'lucide-react';
import { trackCTAClick } from '../utils/tracking';

const CTAFinalSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#2f6eb1] via-[#2559a0] to-[#1e4f7a] relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-48 translate-y-48"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6">
            Agende Sua <span className="text-blue-200">Avaliação</span> Hoje Mesmo!
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Conheça como a neuromodulação tDCS pode auxiliar em seu processo terapêutico. Entre em contato hoje mesmo e agende sua consulta de avaliação. Nossa equipe está pronta para esclarecer suas dúvidas e apresentar nossas opções de acompanhamento.
          </p>
        </div>

        <div className="flex flex-col items-center space-y-8">
          <a 
            href="https://wa.me/5567984123612?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20consulta"
            target="_blank"
            rel="noopener noreferrer"
           onClick={() => trackCTAClick('final_cta_button', 'final_cta')}
           data-cta="whatsapp"
            className="inline-flex items-center space-x-4 bg-white text-[#2f6eb1] px-10 py-5 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-3xl group"
          >
            <Phone className="w-6 h-6 group-hover:animate-pulse" />
            <span>Quero uma avaliação</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </a>

          <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-4xl">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center border border-white/20">
              <Clock className="w-8 h-8 text-white mx-auto mb-4" />
              <h3 className="font-bold text-white mb-2">Horário de Atendimento</h3>
              <p className="text-blue-100 text-sm">
                Segunda à Sexta: 8h às 18h<br />
                Sábado: 8h às 12h
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center border border-white/20">
              <Phone className="w-8 h-8 text-white mx-auto mb-4" />
              <h3 className="font-bold text-white mb-2">WhatsApp</h3>
              <p className="text-blue-100 text-sm">
                (67) 9 8412-3612<br />
                Resposta rápida
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center border border-white/20">
              <MapPin className="w-8 h-8 text-white mx-auto mb-4" />
              <h3 className="font-bold text-white mb-2">Localização</h3>
              <p className="text-blue-100 text-sm">
                Campo Grande - MS<br />
                Fácil acesso
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-blue-100 mb-4">
              ✨ Atendimento personalizado • 🏆 Profissional premiada • 💙 Mais de 25 anos de experiência
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-blue-200">
              <span>• Primeira consulta: Avaliação completa</span>
              <span>• Tratamento individualizado</span>
              <span>• Acompanhamento especializado</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTAFinalSection;