import React from 'react';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/tracking';

const ObrigadoPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-3xl shadow-xl border-2 border-[#2f6eb1] p-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Recebemos seu formulário!
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Nossa equipe vai te responder em breve no WhatsApp ou por e-mail.
          </p>
          
          <div className="space-y-4">
            <a 
              href="https://wa.me/5567984123612?text=Ol%C3%A1%2C%20acabei%20de%20enviar%20o%20formul%C3%A1rio%20e%20gostaria%20de%20agendar%20minha%20consulta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('obrigado_whatsapp_button')}
              data-cta="whatsapp"
              className="inline-flex items-center space-x-3 bg-[#2f6eb1] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#1e4f7a] transition-all duration-300 hover:scale-105"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
              </svg>
              <span>Falar no WhatsApp</span>
            </a>
            
            <div className="pt-4">
              <a 
                href="/"
                className="inline-flex items-center space-x-2 text-[#2f6eb1] hover:text-[#1e4f7a] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar ao site</span>
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Resposta em até 2 horas</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Atendimento personalizado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ObrigadoPage;