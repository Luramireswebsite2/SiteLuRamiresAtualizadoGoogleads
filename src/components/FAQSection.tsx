import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/tracking';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      pergunta: "Aceita convênio?",
      resposta: "Trabalhamos com diversos convênios médicos. Entre em contato conosco para verificar se o seu plano está incluído em nossa rede credenciada. Também oferecemos opções de pagamento particular com condições especiais."
    },
    {
      pergunta: "É fácil agendar uma avaliação?",
      resposta: "Sim, é muito simples! Você pode agendar através do nosso WhatsApp, por telefone ou pelo site. Nossa equipe está disponível para encontrar o melhor horário para você e responder todas as suas dúvidas sobre o procedimento."
    },
    {
      pergunta: "Qual o valor do procedimento?",
      resposta: "Os valores variam conforme o tipo de tratamento e quantidade de sessões necessárias. Durante a consulta inicial, elaboramos um plano personalizado e apresentamos todas as opções de pagamento, incluindo parcelamento e desconto à vista."
    },
    {
      pergunta: "Pode se realizar neuromodulação em crianças?",
      resposta: "Sim, a neuromodulação pode ser aplicada em crianças, sempre com protocolos específicos para a idade e condição. É importante uma avaliação detalhada para determinar a adequação do tratamento e garantir total segurança durante as sessões."
    },
    {
      pergunta: "Depois de finalizado meus procedimentos, o que acontece?",
      resposta: "Após o término das sessões, realizamos uma avaliação final dos resultados obtidos. Fornecemos orientações para manutenção dos benefícios e, se necessário, programamos sessões de reforço. Mantemos acompanhamento periódico para garantir a durabilidade dos resultados."
    },
    {
      pergunta: "Existe algum tipo de contraindicação?",
      resposta: "Embora seja um procedimento seguro, existem algumas contraindicações como: gravidez, uso de marca-passo, implantes metálicos no crânio, história de epilepsia não controlada, entre outras. Durante a consulta inicial, avaliamos detalhadamente seu histórico médico para garantir total segurança."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6">
            Perguntas <span className="text-[#2f6eb1]">Frequentes</span>
          </h2>
          <p className="text-xl text-gray-600">
            Tire suas principais dúvidas sobre a neuromodulação
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.pergunta}
                </h3>
                <div className="flex-shrink-0 w-8 h-8 bg-[#2f6eb1] rounded-full flex items-center justify-center text-white">
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <div className="border-t border-gray-200 pt-6">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.resposta}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Não encontrou sua pergunta? Entre em contato conosco!
          </p>
          <a 
            href="https://wa.me/5567984123612?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20a%20neuromodula%C3%A7%C3%A3o"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('faq_contact_button')}
            data-cta="whatsapp"
            className="inline-flex items-center space-x-3 bg-[#2f6eb1] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#1e4f7a] transition-colors duration-300"
          >
            <span>Fale conosco</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;