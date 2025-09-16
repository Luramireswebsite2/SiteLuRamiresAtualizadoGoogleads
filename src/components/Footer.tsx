import React from 'react';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo e Informações */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <img 
                src="https://i.ibb.co/S44Jmxwf/Logo-png.png" 
                alt="Logo Clínica Fono Neuro Saúde"
                className="h-16 w-auto"
              />
            </div>
            
            <p className="text-gray-300 leading-relaxed max-w-md">
              Transformando vidas através da neuromodulação. Mais de 25 anos de experiência em fonoaudiologia neurológica com foco total no bem-estar do paciente.
            </p>
          </div>

          {/* Contato */}
          <div className="space-y-6">
            <h4 className="font-bold text-lg text-white">Contato</h4>
            <div className="space-y-4">
              <a 
                href="https://wa.me/5567984123612"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>(67) 9 8412-3612</span>
              </a>
              
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-5 h-5" />
                <span>fga_luciana@hotmail.com</span>
              </div>
              
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-5 h-5" />
                <span>Rua Paraíba, 967, Jardim dos Estados, Campo Grande, MS, CEP 79020-050</span>
              </div>
            </div>
          </div>

        </div>

        {/* Linha de separação */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Clínica Fono Neuro Saúde. Todos os direitos reservados.
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <Link 
                to="/politica-privacidade"
                className="hover:text-white transition-colors"
              >
                Política de Privacidade
              </Link>
              <Link 
                to="/termos-uso"
                className="hover:text-white transition-colors"
              >
                Termos de Uso
              </Link>
            </div>
          </div>

          <div className="text-center mt-6 text-sm text-gray-500">
            <p>CNPJ: 59.185.350/0001-12</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;