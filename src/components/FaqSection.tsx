import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { faqsData } from '../data';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-slate-950 py-24 border-t border-slate-900 relative">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest block mb-3">
            CENTRAL DE SUPORTE
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-4">
            Dúvidas Frequentes Sobre Ar Condicionado
          </h2>
          <p className="font-sans text-sm text-slate-400 max-w-xl mx-auto">
            Tem alguma dúvida sobre instalação, manutenção, gás ou leis de climatização? Reunimos as principais respostas elaboradas por nossos engenheiros termotécnicos.
          </p>
        </div>

        {/* Accordion List wrapper layout */}
        <div className="space-y-4">
          {faqsData.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden text-left ${
                  isOpen
                    ? 'bg-slate-900 border-cyan-500/30 shadow-lg'
                    : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-800 hover:bg-slate-900'
                }`}
              >
                {/* Header Toggle bar */}
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-6 py-5 sm:py-6 flex justify-between items-center gap-4 text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                >
                  <div className="flex gap-3 items-start sm:items-center">
                    <HelpCircle className={`w-5 h-5 shrink-0 mt-0.5 sm:mt-0 ${isOpen ? 'text-cyan-400' : 'text-slate-500'}`} />
                    <span className="font-display font-semibold text-sm sm:text-base leading-tight">
                      {faq.question}
                    </span>
                  </div>
                  <div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-cyan-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                    )}
                  </div>
                </button>

                {/* Collapsible Content */}
                {isOpen && (
                  <div className="px-6 pb-6 sm:pb-8 pt-1 border-t border-slate-850/40 bg-slate-900">
                    <p className="font-sans text-xs sm:text-sm text-slate-350 text-slate-300 leading-relaxed font-light">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Simple CTA underneath FAQ */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-400">
            Ainda tem alguma dúvida técnica?{' '}
            <button
              onClick={() => {
                const element = document.getElementById('contato');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="text-cyan-400 font-bold hover:underline"
            >
              Fale diretamente com nosso suporte técnico
            </button>
          </p>
        </div>

      </div>
    </section>
  );
}
