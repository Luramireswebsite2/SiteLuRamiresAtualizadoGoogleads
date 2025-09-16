import React from 'react';
import { ArrowLeft, Shield, Eye, Lock, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const PoliticaPrivacidadePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center">
              <img 
                src="https://i.ibb.co/4wb4n9T9/Logo-cor-azul.png" 
                alt="Logo Clínica Fono Neuro Saúde"
                className="h-12 w-auto"
              />
            </Link>
            <Link 
              to="/"
              className="flex items-center space-x-2 text-[#2f6eb1] hover:text-[#1e4f7a] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao site</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-[#2f6eb1] rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Política de Privacidade
            </h1>
            <p className="text-gray-600 text-lg">
              Última atualização: Janeiro de 2025
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Eye className="w-6 h-6 text-[#2f6eb1]" />
                <h2 className="text-2xl font-semibold text-gray-900">1. Informações que Coletamos</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                A Clínica Fono Neuro Saúde coleta informações quando você:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Preenche formulários em nosso site</li>
                <li>Entra em contato conosco via WhatsApp, telefone ou email</li>
                <li>Agenda consultas ou procedimentos</li>
                <li>Navega em nosso website (dados de navegação)</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                As informações coletadas podem incluir: nome, email, telefone, WhatsApp, histórico médico relevante e outras informações necessárias para o atendimento.
              </p>
            </section>

            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <UserCheck className="w-6 h-6 text-[#2f6eb1]" />
                <h2 className="text-2xl font-semibold text-gray-900">2. Como Usamos suas Informações</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Utilizamos suas informações para:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Fornecer serviços de fonoaudiologia e neuromodulação</li>
                <li>Agendar e confirmar consultas</li>
                <li>Manter registros médicos seguros</li>
                <li>Entrar em contato sobre tratamentos e acompanhamentos</li>
                <li>Melhorar nossos serviços e atendimento</li>
                <li>Cumprir obrigações legais e regulamentares</li>
              </ul>
            </section>

            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Lock className="w-6 h-6 text-[#2f6eb1]" />
                <h2 className="text-2xl font-semibold text-gray-900">3. Proteção de Dados</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Implementamos medidas de segurança técnicas e organizacionais para proteger suas informações:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Criptografia de dados sensíveis</li>
                <li>Acesso restrito às informações por profissionais autorizados</li>
                <li>Backup seguro de dados médicos</li>
                <li>Conformidade com a Lei Geral de Proteção de Dados (LGPD)</li>
                <li>Treinamento regular da equipe sobre privacidade</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Compartilhamento de Informações</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros, exceto:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Com seu consentimento explícito</li>
                <li>Para cumprir obrigações legais</li>
                <li>Com profissionais de saúde envolvidos no seu tratamento</li>
                <li>Com prestadores de serviços que nos auxiliam (sob acordos de confidencialidade)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Seus Direitos</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Conforme a LGPD, você tem direito a:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Confirmar a existência de tratamento de dados</li>
                <li>Acessar seus dados pessoais</li>
                <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
                <li>Solicitar a exclusão de dados desnecessários</li>
                <li>Revogar consentimento a qualquer momento</li>
                <li>Obter informações sobre compartilhamento de dados</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Cookies e Tecnologias Similares</h2>
              <p className="text-gray-600 leading-relaxed">
                Nosso site utiliza cookies para melhorar sua experiência de navegação, analisar o tráfego e personalizar conteúdo. Você pode gerenciar suas preferências de cookies nas configurações do seu navegador.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Retenção de Dados</h2>
              <p className="text-gray-600 leading-relaxed">
                Mantemos suas informações pelo tempo necessário para fornecer nossos serviços e cumprir obrigações legais. Dados médicos são mantidos conforme determinações do Conselho Federal de Fonoaudiologia e legislação aplicável.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Alterações nesta Política</h2>
              <p className="text-gray-600 leading-relaxed">
                Esta política pode ser atualizada periodicamente. Notificaremos sobre mudanças significativas através do nosso site ou por email.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Contato</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Para questões sobre esta política ou seus dados pessoais, entre em contato:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Clínica Fono Neuro Saúde</strong></p>
                <p className="text-gray-600 mb-1">Email: fga_luciana@hotmail.com</p>
                <p className="text-gray-600 mb-1">WhatsApp: (67) 9 8412-3612</p>
                <p className="text-gray-600">Endereço: Rua Paraíba, 967, Jardim dos Estados, Campo Grande, MS, CEP 79020-050</p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PoliticaPrivacidadePage;