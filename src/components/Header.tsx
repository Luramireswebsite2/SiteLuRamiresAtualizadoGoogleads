import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/tracking';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="https://i.ibb.co/4wb4n9T9/Logo-cor-azul.png" 
              alt="Logo Clínica Fono Neuro Saúde"
              className="h-16 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="text-gray-700 hover:text-[#2f6eb1] transition-colors font-medium"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('beneficios')}
              className="text-gray-700 hover:text-[#2f6eb1] transition-colors font-medium"
            >
              Tratamentos
            </button>
            <button 
              onClick={() => scrollToSection('como-funciona')}
              className="text-gray-700 hover:text-[#2f6eb1] transition-colors font-medium"
            >
              Como Funciona
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className="text-gray-700 hover:text-[#2f6eb1] transition-colors font-medium"
            >
              Sobre
            </button>
            <a 
              href="https://wa.me/5567984123612?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20consulta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('header_contact_button')}
              data-cta="whatsapp"
              className="bg-[#2f6eb1] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#1e4f7a] transition-colors flex items-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Contato</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pt-4">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="text-gray-700 hover:text-[#2f6eb1] transition-colors font-medium text-left"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('beneficios')}
                className="text-gray-700 hover:text-[#2f6eb1] transition-colors font-medium text-left"
              >
                Tratamentos
              </button>
              <button 
                onClick={() => scrollToSection('como-funciona')}
                className="text-gray-700 hover:text-[#2f6eb1] transition-colors font-medium text-left"
              >
                Como Funciona
              </button>
              <button 
                onClick={() => scrollToSection('sobre')}
                className="text-gray-700 hover:text-[#2f6eb1] transition-colors font-medium text-left"
              >
                Sobre
              </button>
              <a 
                href="https://wa.me/5567984123612?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20consulta"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('mobile_header_contact_button')}
                data-cta="whatsapp"
                className="bg-[#2f6eb1] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1e4f7a] transition-colors flex items-center space-x-2 justify-center w-full"
              >
                <Phone className="w-4 h-4" />
                <span>Contato</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;