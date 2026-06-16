import { useEffect, useState } from 'react';
import { Phone, ShieldCheck, ExternalLink } from 'lucide-react';
import LTLogo from './LTLogo';

interface HeaderProps {
  onBtuCalcScroll: () => void;
  onContactScroll: () => void;
}

export default function Header({ onContactScroll }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (id === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 130; // perfect height offset for permanent layout
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="header-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-sky-50/95 backdrop-blur-xl shadow-[0_10px_30px_rgba(30,58,138,0.08)] border-b border-sky-100/90 py-2.5'
          : 'bg-white/90 backdrop-blur-md py-4 border-b border-sky-100/30'
      }`}
    >
      {/* Dynamic embedded styling to completely hide the horizontal scrollbar on mobile views */}
      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Brand & Actions row */}
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-9 h-9 md:w-10 md:h-10 transition-transform duration-300 group-hover:scale-105">
              <LTLogo size="sm" showText={false} />
              <div className="absolute top-0.5 right-0.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-600"></span>
              </div>
            </div>
            <div>
              <span className="font-display font-black text-base md:text-lg text-slate-900 tracking-tight block leading-tight">
                LT <span className="text-cyan-600 font-medium lowercase">soluções</span>
              </span>
              <span className="text-[8px] md:text-[9px] uppercase tracking-[0.22em] text-[#0284c7] font-extrabold block mt-0.5">
                CLIMATIZAÇÃO
              </span>
            </div>
          </div>

          {/* Desktop/Tablet Inline Menu - permanently exposed from md screen size up */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-7">
            <button
              onClick={() => scrollToSection('inicio')}
              className="relative px-2 py-1 font-sans font-semibold text-slate-700 hover:text-cyan-600 transition-colors duration-200 text-xs lg:text-sm cursor-pointer"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className="relative px-2 py-1 font-sans font-semibold text-slate-700 hover:text-cyan-600 transition-colors duration-200 text-xs lg:text-sm cursor-pointer"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('calculadora')}
              className="relative px-2 py-1 font-sans font-semibold text-slate-700 hover:text-cyan-600 transition-colors duration-200 text-xs lg:text-sm cursor-pointer"
            >
              Calculadora de BTUs
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className="relative px-2 py-1 font-sans font-semibold text-slate-700 hover:text-cyan-600 transition-colors duration-200 text-xs lg:text-sm cursor-pointer"
            >
              Sobre Nós
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="relative px-2 py-1 font-sans font-semibold text-slate-700 hover:text-cyan-600 transition-colors duration-200 text-xs lg:text-sm cursor-pointer"
            >
              Dúvidas
            </button>
          </nav>

          {/* Call-to-actions */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <a
              href="tel:+5518997551034"
              className="hidden lg:flex items-center gap-1 text-slate-700 hover:text-cyan-600 transition-colors text-xs font-semibold font-mono mr-1"
            >
              <Phone className="w-3.5 h-3.5 text-[#0284c7]" />
              (18) 99755-1034
            </a>
            <a
              href="https://sistema.ltsolucoesclimatizacao.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0284c7] hover:bg-[#0369a1] text-white font-sans font-bold text-xs px-2.5 py-2 md:px-4 md:py-2.5 rounded-lg shadow-sm transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Sistema
            </a>
            <button
              onClick={onContactScroll}
              className="bg-[#0284c7] hover:bg-[#0369a1] text-white font-sans font-bold text-xs px-2.5 py-2 md:px-4 md:py-2.5 rounded-lg shadow-sm transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Falar com Técnico
            </button>
          </div>
        </div>

        {/* Mobile Navigation bar: Exposed directly inline for small screens under 'md' breakpoint */}
        <nav className="md:hidden flex items-center justify-between overflow-x-auto pb-0.5 pt-2.5 px-0.5 mt-2 border-t border-sky-100/50 no-scrollbar select-none">
          <button
            onClick={() => scrollToSection('inicio')}
            className="flex-shrink-0 px-2 py-1 font-sans font-bold text-[11px] text-slate-600 hover:text-cyan-600 active:bg-sky-50 transition-colors rounded-md"
          >
            Início
          </button>
          <span className="text-slate-300 text-[10px] select-none">•</span>
          <button
            onClick={() => scrollToSection('servicos')}
            className="flex-shrink-0 px-2 py-1 font-sans font-bold text-[11px] text-slate-600 hover:text-cyan-600 active:bg-sky-50 transition-colors rounded-md"
          >
            Serviços
          </button>
          <span className="text-slate-300 text-[10px] select-none">•</span>
          <button
            onClick={() => scrollToSection('calculadora')}
            className="flex-shrink-0 px-2 py-1 font-sans font-bold text-[11px] text-slate-600 hover:text-cyan-600 active:bg-sky-50 transition-colors rounded-md"
          >
            Calculadora
          </button>
          <span className="text-slate-300 text-[10px] select-none">•</span>
          <button
            onClick={() => scrollToSection('sobre')}
            className="flex-shrink-0 px-2 py-1 font-sans font-bold text-[11px] text-slate-600 hover:text-cyan-600 active:bg-sky-50 transition-colors rounded-md"
          >
            Sobre Nós
          </button>
          <span className="text-slate-300 text-[10px] select-none">•</span>
          <button
            onClick={() => scrollToSection('faq')}
            className="flex-shrink-0 px-2 py-1 font-sans font-bold text-[11px] text-slate-600 hover:text-cyan-600 active:bg-sky-50 transition-colors rounded-md"
          >
            Dúvidas
          </button>
        </nav>
      </div>
    </header>
  );
}
