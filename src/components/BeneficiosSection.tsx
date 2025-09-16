import React from 'react';
import { Brain, MessageCircle, Heart, Zap, Moon, BookOpen, Activity, Target } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/tracking';

const BeneficiosSection = () => {
  const beneficios = [
    {
      icon: <Brain className="w-8 h-8" />,
      subtitle: "Suporte e Qualidade de Vida na Jornada com",
      title: "Parkinson",
      description: "Compreendemos os desafios que o diagnóstico de Parkinson pode trazer para o dia a dia. A Estimulação Transcraniana por Corrente Contínua (tDCS) pode ser uma ferramenta de apoio no processo terapêutico, com foco no suporte à função motora e bem-estar geral. Nosso objetivo é oferecer um acompanhamento que possa contribuir para sua qualidade de vida."
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Comunicação com Mais Fluidez e Confiança",
      description: "A afasia pode impactar a comunicação em diversas situações. A neuromodulação não invasiva é uma ferramenta que pode auxiliar no processo de reabilitação da fala. Através de estímulos personalizados, buscamos apoiar o desenvolvimento de uma comunicação mais funcional, contribuindo para suas interações sociais."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Apoiando o Desenvolvimento e a Comunicação no TEA",
      description: "O Transtorno do Espectro Autista (TEA) apresenta características únicas de aprendizado e interação. A Estimulação Transcraniana por Corrente Contínua (tDCS) pode ser uma ferramenta de apoio para alguns dos desafios associados ao TEA, como comunicação e interações sociais. Nosso foco é oferecer suporte terapêutico respeitando a individualidade de cada pessoa."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Apoio no Manejo da Dor Crônica",
      description: "Viver com dor crônica é um desafio que pode afetar diversos aspectos da vida. A neuromodulação oferece uma abordagem complementar para o manejo da dor, atuando em áreas neurais relacionadas à sua percepção. O objetivo é oferecer suporte terapêutico que possa contribuir para o bem-estar durante as atividades diárias."
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Cuidado e Estímulo para a Memória e o Bem-Estar",
      description: "O diagnóstico de Alzheimer impacta não apenas a memória, mas toda a dinâmica familiar. A Estimulação Transcraniana por Corrente Contínua (tDCS) é uma abordagem de suporte que pode auxiliar no processo terapêutico das funções cognitivas. Nosso acompanhamento é focado em estímulos estruturados que possam contribuir para o bem-estar do paciente e da família."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Apoio para Atenção e Foco no TDAH",
      description: "O TDAH pode apresentar desafios na concentração e organização. A Estimulação Transcraniana por Corrente Contínua (tDCS) é uma técnica que pode auxiliar no processo terapêutico da atenção e controle inibitório. Nosso acompanhamento visa apoiar as funções executivas, contribuindo para o bem-estar nas atividades diárias."
    },
    {
      icon: <Moon className="w-8 h-8" />,
      title: "Apoio para Qualidade do Sono",
      description: "A qualidade do sono é importante para o bem-estar geral. Distúrbios como a insônia podem afetar o humor e a energia. A Estimulação Transcraniana por Corrente Contínua (tDCS) pode auxiliar no processo terapêutico dos padrões do sono. Nosso acompanhamento visa oferecer suporte para uma melhor qualidade de descanso."
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Distúrbio de Aprendizagem",
      description: "Dificuldades no processo de aprendizagem podem gerar desafios. Com a neuromodulação não invasiva, buscamos apoiar as redes neurais relacionadas ao aprendizado e à memória. Nosso objetivo é oferecer suporte terapêutico que possa auxiliar no processo de desenvolvimento acadêmico e nas atividades que exigem concentração."
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Recuperação e Autonomia Após um AVC",
      description: "O período pós-AVC é uma fase de adaptação e reabilitação. A neuromodulação não invasiva pode atuar como ferramenta de apoio no processo de reabilitação, estimulando áreas cerebrais relacionadas à motricidade e fala. Nosso objetivo é auxiliar no processo de recuperação, contribuindo para as atividades diárias durante a reabilitação."
    }
  ];

  return (
    <section id="beneficios" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Quem Pode <span className="text-[#2f6eb1]">Considerar</span> a Neuromodulação?
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          <div className="space-y-8">
            <h3 className="text-3xl font-semibold text-gray-900 mb-8">
              Condições que Podem ser Auxiliadas com Neuromodulação
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              A neuromodulação é uma técnica complementar que pode auxiliar no suporte terapêutico de diversas condições neurológicas, oferecendo uma abordagem personalizada e não invasiva para cada paciente.
            </p>
          </div>
          
          <div>
            <img 
              src="https://i.ibb.co/G3vzf2NH/nova-imagem.png" 
              alt="Quem pode se beneficiar da neuromodulação"
              className="w-full h-auto rounded-2xl max-w-md mx-auto lg:max-w-lg"
            />
          </div>
        </div>

        {/* Botão WhatsApp */}
        <div className="text-center mb-16">
          <a 
            href="https://wa.me/5567984123612?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20consulta"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('beneficios_whatsapp_button')}
            data-cta="whatsapp"
            className="inline-flex items-center space-x-3 bg-[#2f6eb1] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#1e4f7a] transition-all duration-300 hover:scale-105"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
            </svg>
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {beneficios.map((beneficio, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2f6eb1] to-[#1e4f7a] rounded-xl flex items-center justify-center text-white mb-6">
                {beneficio.icon}
              </div>
              {beneficio.subtitle && (
                <p className="text-sm text-[#2f6eb1] font-medium mb-2">
                  {beneficio.subtitle}
                </p>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {beneficio.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {beneficio.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeneficiosSection;