import React, { useEffect } from 'react';
import { User, MessageSquare, Mail, Phone } from 'lucide-react';
import { trackFormSubmit } from '../utils/tracking';

const FormularioConsulta = () => {
  useEffect(() => {
    const form = document.getElementById('leadForm') as HTMLFormElement;
    const emailInput = document.getElementById('email') as HTMLInputElement;
    const replyToInput = document.getElementById('_replyto') as HTMLInputElement;
    const submitButton = document.getElementById('submitButton') as HTMLButtonElement;
    const statusMessage = document.getElementById('statusMessage') as HTMLDivElement;

    if (!form || !emailInput || !replyToInput || !submitButton || !statusMessage) return;

    // Espelhar email para _replyto
    const updateReplyTo = () => {
      replyToInput.value = emailInput.value;
    };

    emailInput.addEventListener('input', updateReplyTo);

    // Validação de WhatsApp (mínimo 10 dígitos)
    const validateWhatsApp = (value: string) => {
      const digits = value.replace(/\D/g, '');
      return digits.length >= 10;
    };

    // Interceptar submit
    const handleSubmit = async (e: Event) => {
      e.preventDefault();
      
      const whatsappInput = document.getElementById('whatsapp') as HTMLInputElement;
      
      // Validar WhatsApp
      if (!validateWhatsApp(whatsappInput.value)) {
        statusMessage.innerHTML = '<div class="text-red-600 text-sm">WhatsApp deve ter pelo menos 10 dígitos.</div>';
        return;
      }

      // Atualizar _replyto antes do envio
      updateReplyTo();

      // Desabilitar botão e mostrar loading
      submitButton.disabled = true;
      submitButton.textContent = 'Enviando…';
      statusMessage.innerHTML = '';

      try {
        const formData = new FormData(form);
        const response = await fetch('https://formspree.io/f/xzzabkvv', {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          // Sucesso
          statusMessage.innerHTML = '<div class="text-green-600 text-sm font-medium">Formulário enviado com sucesso! Em breve entraremos em contato.</div>';
          form.reset();
          trackFormSubmit('leadForm');
          
          // Redirecionar após 1.5s
          setTimeout(() => {
            window.location.href = '/obrigado';
          }, 1500);
        } else {
          throw new Error('Erro no envio');
        }
      } catch (error) {
        statusMessage.innerHTML = '<div class="text-red-600 text-sm">Erro ao enviar. Tente novamente.</div>';
      } finally {
        // Reabilitar botão
        submitButton.disabled = false;
        submitButton.textContent = 'QUERO UMA AVALIAÇÃO';
      }
    };

    form.addEventListener('submit', handleSubmit);

    // Cleanup
    return () => {
      emailInput.removeEventListener('input', updateReplyTo);
      form.removeEventListener('submit', handleSubmit);
    };
  }, []);

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white rounded-3xl shadow-xl border-2 border-[#2f6eb1] p-8">
          <h2 className="text-3xl font-semibold text-gray-900 text-center mb-8">
            Conheça Nossa Abordagem. Agende Sua Avaliação!
          </h2>
          
          <form 
            id="leadForm" 
            method="POST" 
            action="https://formspree.io/f/xzzabkvv" 
            acceptCharset="UTF-8"
            noValidate
            className="space-y-6"
            data-track="lead"
          >
            {/* Campos ocultos */}
            <input type="hidden" name="_subject" value="Novo contato – Formulário de Avaliação" />
            <input type="hidden" name="_redirect" value="/obrigado" />
            <input type="hidden" name="_replyto" id="_replyto" value="" />
            
            {/* Honeypot anti-spam */}
            <div style={{ display: 'none' }}>
              <input type="text" name="_gotcha" />
            </div>

            <div>
              <label htmlFor="nome" className="block text-gray-700 font-medium mb-2">
                Nome *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  required
                  autoComplete="name"
                  className="w-full pl-12 pr-4 py-3 border-2 border-[#2f6eb1] rounded-lg focus:outline-none focus:border-[#1e4f7a] focus:ring-2 focus:ring-[#2f6eb1]/20 transition-all"
                  placeholder="Seu nome completo"
                />
              </div>
            </div>

            <div>
              <label htmlFor="whatsapp" className="block text-gray-700 font-medium mb-2">
                Número do WhatsApp *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="tel"
                  id="whatsapp"
                  name="whatsapp"
                  required
                  inputMode="tel"
                  className="w-full pl-12 pr-4 py-3 border-2 border-[#2f6eb1] rounded-lg focus:outline-none focus:border-[#1e4f7a] focus:ring-2 focus:ring-[#2f6eb1]/20 transition-all"
                  placeholder="(67) 9 9999-9999"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  className="w-full pl-12 pr-4 py-3 border-2 border-[#2f6eb1] rounded-lg focus:outline-none focus:border-[#1e4f7a] focus:ring-2 focus:ring-[#2f6eb1]/20 transition-all"
                  placeholder="seu@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="mensagem" className="block text-gray-700 font-medium mb-2">
                Mensagem
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-4 text-gray-400 w-5 h-5" />
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={4}
                  className="w-full pl-12 pr-4 py-3 border-2 border-[#2f6eb1] rounded-lg focus:outline-none focus:border-[#1e4f7a] focus:ring-2 focus:ring-[#2f6eb1]/20 transition-all resize-none"
                  placeholder="Conte-nos sobre sua situação ou dúvidas..."
                />
              </div>
            </div>

            {/* Mensagem de status */}
            <div id="statusMessage" aria-live="polite" className="text-center"></div>

            <button
              type="submit"
              id="submitButton"
              className="w-full bg-[#1e4f7a] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#163d61] focus:outline-none focus:ring-2 focus:ring-[#2f6eb1]/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ height: '56px' }}
            >
              QUERO UMA AVALIAÇÃO
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Prometemos não fazer spam. Seus dados são usados apenas para retornar seu contato.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FormularioConsulta;