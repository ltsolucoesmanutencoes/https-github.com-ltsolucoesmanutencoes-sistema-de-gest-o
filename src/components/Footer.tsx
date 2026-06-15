import { Wind, Mail, Phone, Calendar, ArrowUp } from 'lucide-react';
import LTLogo from './LTLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-850 pt-20 pb-8 text-left relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid content footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
          
          {/* Column Brand Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 cursor-pointer mb-5 text-left" onClick={scrollToTop}>
              <div className="hover:scale-105 transition-transform duration-300">
                <LTLogo size="sm" showText={false} />
              </div>
              <div>
                <span className="font-display font-black text-lg text-white tracking-tight">
                  LT <span className="text-cyan-400 font-medium lowercase">soluções</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.22em] text-slate-400 font-extrabold block -mt-1">
                  CLIMATIZAÇÃO
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed mb-6 max-w-sm font-light">
              Sua melhor solução em conforto térmico e ar-condicionado há mais de 10 anos. Atendendo Penápolis e região com vendas, instalações e manutenções qualificadas.
            </p>

            {/* Micro details block */}
            <div className="space-y-2 text-xs text-slate-400 font-sans">
              <p>📍 CNPJ: 26.736.797/0001-83 (LT Soluções Climatização)</p>
              <p>👔 Proprietário e Técnico Responsável: Leone Thomasini</p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-6">
              Nossos Serviços
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm font-sans text-slate-400">
              <li>
                <a href="#servicos" className="hover:text-cyan-400 transition-colors">
                  Instalação de Sistemas
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-cyan-400 transition-colors">
                  Higienização de Colmeias
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-cyan-400 transition-colors">
                  Laudos Obrigatórios PMOC
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-cyan-400 transition-colors">
                  Infraestrutura de Obra
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-cyan-400 transition-colors">
                  Detecção de Vazamento
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours Column */}
          <div className="lg:col-span-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-6">
              Horários de Atendimento
            </h4>
            
            <div className="space-y-4 font-sans text-xs sm:text-sm text-slate-400">
              <div className="flex gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-850">
                <Calendar className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-200">Segunda a Sexta-feira</p>
                  <p className="text-xs text-slate-400 mt-0.5">Visitas e chamados: 08:00h às 18:00h</p>
                </div>
              </div>

              <div className="flex gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-850">
                <Calendar className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-200">Sábado</p>
                  <p className="text-xs text-slate-400 mt-0.5">Plantão técnico: 08:00h às 13:00h</p>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 mt-4 leading-relaxed font-sans">
              * Atendimentos de emergência para hospitais, clínicas e centrais de CPD/Servidores sob regime de SLA de contrato corporativo ativo.
            </p>
          </div>

        </div>

        {/* Lower footer with back-to-top and copyright */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-sans text-slate-500">
          <p>© {currentYear} LT Soluções Climatização. Todos os direitos reservados.</p>
          
          <div className="flex items-center gap-6">
            <span className="font-mono text-[10px]">Data: 2026 • SP</span>
            <button
              onClick={scrollToTop}
              className="bg-slate-900 hover:bg-slate-800 p-2.5 rounded-lg border border-slate-850 text-slate-450 hover:text-cyan-400 transition-all flex items-center justify-center gap-1.5"
              aria-label="Voltar para o topo"
            >
              <span className="font-medium text-[11px]">Voltar ao Topo</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
