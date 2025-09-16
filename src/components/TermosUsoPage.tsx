import React from 'react';
import { ArrowLeft, FileText, AlertTriangle, Users, Gavel } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermosUsoPage = () => {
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
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Termos de Uso
            </h1>
            <p className="text-gray-600 text-lg">
              Última atualização: Janeiro de 2025
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Gavel className="w-6 h-6 text-[#2f6eb1]" />
                <h2 className="text-2xl font-semibold text-gray-900">1. Aceitação dos Termos</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Ao acessar e usar o site da Clínica Fono Neuro Saúde, você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deve usar nosso site ou serviços.
              </p>
            </section>

            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Users className="w-6 h-6 text-[#2f6eb1]" />
                <h2 className="text-2xl font-semibold text-gray-900">2. Sobre Nossos Serviços</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                A Clínica Fono Neuro Saúde oferece serviços especializados em:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Fonoaudiologia neurológica</li>
                <li>Neuromodulação não invasiva (tDCS)</li>
                <li>Reabilitação neurológica</li>
                <li>Tratamento de distúrbios da comunicação</li>
                <li>Avaliação e acompanhamento especializado</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                Todos os serviços são prestados pela Dra. Luciana Ramires (CRFa 5-2093-6), fonoaudióloga especialista com mais de 25 anos de experiência.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Uso do Site</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Ao usar nosso site, você concorda em:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Fornecer informações verdadeiras e precisas</li>
                <li>Usar o site apenas para fins legítimos</li>
                <li>Não interferir no funcionamento do site</li>
                <li>Respeitar os direitos de propriedade intelectual</li>
                <li>Não transmitir conteúdo prejudicial ou ilegal</li>
              </ul>
            </section>

            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-[#2f6eb1]" />
                <h2 className="text-2xl font-semibold text-gray-900">4. Informações Médicas</h2>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-4">
                <p className="text-gray-700 font-medium mb-2">⚠️ Importante:</p>
                <p className="text-gray-600">
                  As informações fornecidas neste site são apenas para fins educacionais e não substituem o aconselhamento médico profissional. Sempre consulte um profissional de saúde qualificado para diagnóstico e tratamento.
                </p>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Não nos responsabilizamos por decisões tomadas com base nas informações do site sem consulta médica adequada.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Agendamentos e Consultas</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Para agendamentos:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Confirmação prévia é necessária</li>
                <li>Cancelamentos devem ser feitos com 24h de antecedência</li>
                <li>Reagendamentos estão sujeitos à disponibilidade</li>
                <li>Políticas específicas serão informadas no momento do agendamento</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Propriedade Intelectual</h2>
              <p className="text-gray-600 leading-relaxed">
                Todo o conteúdo do site, incluindo textos, imagens, logos, vídeos e design, é propriedade da Clínica Fono Neuro Saúde ou de seus licenciadores. É proibida a reprodução, distribuição ou uso comercial sem autorização expressa.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Limitação de Responsabilidade</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                A Clínica Fono Neuro Saúde não se responsabiliza por:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Interrupções temporárias do site</li>
                <li>Erros técnicos ou de transmissão</li>
                <li>Danos decorrentes do uso inadequado das informações</li>
                <li>Links para sites de terceiros</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Privacidade</h2>
              <p className="text-gray-600 leading-relaxed">
                O tratamento de dados pessoais é regido por nossa <Link to="/politica-privacidade" className="text-[#2f6eb1] hover:underline">Política de Privacidade</Link>, que faz parte integrante destes Termos de Uso.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Modificações</h2>
              <p className="text-gray-600 leading-relaxed">
                Reservamo-nos o direito de modificar estes termos a qualquer momento. As alterações entrarão em vigor imediatamente após a publicação no site. O uso continuado do site constitui aceitação dos termos modificados.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Lei Aplicável</h2>
              <p className="text-gray-600 leading-relaxed">
                Estes termos são regidos pelas leis brasileiras. Qualquer disputa será resolvida no foro da comarca de Campo Grande, MS.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Contato</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Para dúvidas sobre estes termos, entre em contato:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Clínica Fono Neuro Saúde</strong></p>
                <p className="text-gray-600 mb-1">Dra. Luciana Ramires - CRFa 5-2093-6</p>
                <p className="text-gray-600 mb-1">Email: fga_luciana@hotmail.com</p>
                <p className="text-gray-600 mb-1">WhatsApp: (67) 9 8412-3612</p>
                <p className="text-gray-600 mb-1">CNPJ: 59.185.350/0001-12</p>
                <p className="text-gray-600">Endereço: Rua Paraíba, 967, Jardim dos Estados, Campo Grande, MS, CEP 79020-050</p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TermosUsoPage;