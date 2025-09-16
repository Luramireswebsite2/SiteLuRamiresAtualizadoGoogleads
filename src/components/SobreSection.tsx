import React from 'react';
import { Award, Star, Users } from 'lucide-react';

const SobreSection = () => {
  return (
    <section id="sobre" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-tight">
                Cuidado Especializado e <span className="text-[#2f6eb1]">Acompanhamento</span> Personalizado na
                <br /><span className="text-[#2f6eb1]">Clínica Fono Neuro Saúde</span>
              </h2>
              
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  Com mais de <strong className="text-[#2f6eb1]">25 anos de experiência</strong> ajudando pacientes a reconquistar o bem-estar e a superar desafios de comunicação, a fonoaudióloga <strong>Dra. Luciana Ramires</strong> é uma referência na aplicação da Neuromodulação em Mato Grosso do Sul.
                </p>
                
                <p>
                  Sua abordagem combina profundo conhecimento técnico com um atendimento humano e acolhedor, buscando sempre o melhor resultado para a qualidade de vida de cada paciente.
                </p>
                
                <p>
                  Reconhecida por sua competência e comprometimento, é premiada como a <strong className="text-[#2f6eb1]">melhor profissional da área de atendimento fonoaudiologia neurológica em 2025</strong>, em Campo Grande (MS), com uma visão 100% focada no paciente.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#2f6eb1] to-[#1e4f7a] rounded-xl flex items-center justify-center text-white mx-auto mb-3">
                  <Users className="w-8 h-8" />
                </div>
                <div className="text-2xl font-bold text-gray-900">25+</div>
                <div className="text-sm text-gray-600">Anos de Experiência</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#2f6eb1] to-[#1e4f7a] rounded-xl flex items-center justify-center text-white mx-auto mb-3">
                  <Award className="w-8 h-8" />
                </div>
                <div className="text-2xl font-bold text-gray-900">2025</div>
                <div className="text-sm text-gray-600">Melhor Profissional</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#2f6eb1] to-[#1e4f7a] rounded-xl flex items-center justify-center text-white mx-auto mb-3">
                  <Star className="w-8 h-8" />
                </div>
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Foco no Paciente</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-[#2f6eb1] to-[#1e4f7a] rounded-2xl p-8 text-white">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold">L</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Dra. Luciana Ramires</h3>
                    <p className="text-blue-100">Fonoaudióloga Especialista</p>
                    <p className="text-blue-200 text-sm">CRFa 5-2093-6</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Especialista em Neuromodulação</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Fonoaudiologia Neurológica</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Estimulação Transcraniana (tDCS)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Reabilitação Neurológica</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/20">
                  <div className="flex items-center space-x-2 text-yellow-300">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-blue-100 text-sm mt-2">
                    Melhor Profissional de Fonoaudiologia Neurológica 2025
                  </p>
                </div>
              </div>
            </div>
            
            {/* Elementos decorativos */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200 rounded-full opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-300 rounded-full opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SobreSection;