import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BeneficiosSection from './components/BeneficiosSection';
import ComoFuncionaSection from './components/ComoFuncionaSection';
import DiferenciaisSection from './components/DiferenciaisSection';
import SobreSection from './components/SobreSection';
import TestemunhosSection from './components/TestemunhosSection';
import FAQSection from './components/FAQSection';
import CTAFinalSection from './components/CTAFinalSection';
import Footer from './components/Footer';
import ObrigadoPage from './components/ObrigadoPage';
import PoliticaPrivacidadePage from './components/PoliticaPrivacidadePage';
import TermosUsoPage from './components/TermosUsoPage';

const HomePage = () => (
  <>
    <Header />
    <HeroSection />
    <BeneficiosSection />
    <ComoFuncionaSection />
    <DiferenciaisSection />
    <SobreSection />
    <TestemunhosSection />
    <FAQSection />
    <CTAFinalSection />
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-['Poppins',_sans-serif]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/obrigado" element={<ObrigadoPage />} />
          <Route path="/politica-privacidade" element={<PoliticaPrivacidadePage />} />
          <Route path="/termos-uso" element={<TermosUsoPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;