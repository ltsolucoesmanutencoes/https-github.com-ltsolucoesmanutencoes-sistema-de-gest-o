import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import BudgetEstimator from './components/BudgetEstimator';
import About from './components/About';
import FaqSection from './components/FaqSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { Phone, Wind, ShieldCheck } from 'lucide-react';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('instalacao');
  const [prefilledBtuInfo, setPrefilledBtuInfo] = useState<string>('');

  const handleBtuCalcScroll = () => {
    const element = document.getElementById('calculadora');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleContactScroll = () => {
    const element = document.getElementById('contato');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Callback when a service card CTA is clicked
  const handleServiceSelect = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    handleContactScroll();
  };

  // Callback when BTU Calculation is completed
  const handleBtuCalculationSubmit = (summary: string) => {
    setPrefilledBtuInfo(summary);
    handleContactScroll();
  };

  const handleClearPrefill = () => {
    setPrefilledBtuInfo('');
  };

  return (
    <div className="min-h-screen bg-[#ecf5ff] text-slate-900 selection:bg-cyan-100 selection:text-cyan-800 font-sans overflow-x-hidden">
      {/* Navigation Header */}
      <Header
        onBtuCalcScroll={handleBtuCalcScroll}
        onContactScroll={handleContactScroll}
      />

      {/* Main Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero
          onBtuCalcScroll={handleBtuCalcScroll}
          onContactScroll={handleContactScroll}
        />

        {/* Detailed services Catalog */}
        <Services onServiceSelect={handleServiceSelect} />

        {/* Interactive BTU thermal calculator estimation */}
        <BudgetEstimator onBtuCalculationSubmit={handleBtuCalculationSubmit} />

        {/* Company Identity and Customer Testimonials */}
        <About />

        {/* Interactive FAQ accordion block */}
        <FaqSection />

        {/* Dynamic Pre-populated Lead Contact form */}
        <ContactForm
          initialServiceId={selectedServiceId}
          prefilledBtuInfo={prefilledBtuInfo}
          onClearPrefill={handleClearPrefill}
        />
      </main>

      {/* Standardized professional Footer */}
      <Footer />

      {/* Floating Call-to-action button */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col gap-3">
        <a
          href="https://api.whatsapp.com/send?phone=5518997551034&text=Ol%C3%A1%20LT%20Solu%C3%A7%C3%B5es%20Climatiza%C3%A7%C3%A3o%2C%20gostaria%20de%20um%20or%C3%A7amento%20t%C3%A9cnico%20de%20ar%20condicionado."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-3 rounded-full font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all text-sm group"
          id="flutuante-whatsapp"
        >
          <Phone className="w-4 h-4 fill-slate-950 text-slate-950" />
          <span>Chamar no WhatsApp</span>
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-950 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-slate-950"></span>
          </span>
        </a>
      </div>
    </div>
  );
}
