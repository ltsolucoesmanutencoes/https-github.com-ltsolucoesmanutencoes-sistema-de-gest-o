import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { servicesData } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onServiceSelect: (serviceId: string) => void;
}

export default function Services({ onServiceSelect }: ServicesProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  // Helper dynamic icon compiler
  const renderIcon = (name: string, className: string) => {
    const IconComponent = (LucideIcons as any)[name];
    if (IconComponent) {
      return <IconComponent className={className} />;
    }
    return <LucideIcons.Wind className={className} />;
  };

  const handleCardClick = (id: string) => {
    setSelectedServiceId(selectedServiceId === id ? null : id);
  };

  const handleRequestService = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // Avoid closing the panel
    onServiceSelect(id);
  };

  return (
    <section id="servicos" className="bg-[#f0f7ff] py-24 border-t border-sky-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header elements */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-cyan-700 uppercase tracking-widest block mb-3">
            O QUE FAZEMOS DE MELHOR
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-905 text-slate-900 tracking-tight mb-4">
            Serviços Especializados de Climatização e Ventilação
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600">
            Oferecemos uma linha completa e robusta de soluções de conforto térmico para garantir ar condicionado de alto rendimento, ar interior limpo e redução inteligente de faturas de eletricidade. Clique nas cartas abaixo para ver detalhes.
          </p>
        </div>

        {/* Services Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service: Service) => {
            const isExpanded = selectedServiceId === service.id;
            
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                onClick={() => handleCardClick(service.id)}
                className={`relative rounded-2xl border transition-all duration-300 cursor-pointer text-left overflow-hidden ${
                  isExpanded
                    ? 'bg-white border-cyan-300 shadow-[0_15px_30px_rgba(2,132,199,0.08)] ring-1 ring-cyan-300'
                    : 'bg-white hover:bg-sky-50/40 border-sky-100/85 hover:border-sky-200 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Visual Popular Tag highlights */}
                {service.isPopular && !isExpanded && (
                  <span className="absolute top-4 right-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-[9px] font-mono text-white px-2 py-0.5 rounded font-black tracking-widest uppercase">
                    Mais Procurado
                  </span>
                )}

                <div className="p-6 sm:p-8 flex flex-col h-full justify-between">
                  <div>
                    {/* App icon container */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                      isExpanded ? 'bg-cyan-100 text-cyan-800 border border-cyan-200' : 'bg-sky-50 border border-sky-100 text-slate-700'
                    }`}>
                      {renderIcon(service.iconName, 'w-6 h-6 stroke-[2]')}
                    </div>

                    <h3 className="font-display font-bold text-xl text-slate-900 mb-3">
                      {service.title}
                    </h3>

                    <p className="font-sans text-sm text-slate-650 text-slate-600 leading-relaxed mb-4">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs font-sans font-semibold text-cyan-705 text-cyan-700 flex items-center gap-1.5">
                      {isExpanded ? 'Ocultar detalhes' : 'Ver mais detalhes'}
                      <LucideIcons.ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                    </span>

                    <button
                      onClick={(e) => handleRequestService(e, service.id)}
                      className="bg-sky-100/80 hover:bg-sky-100 border border-sky-200/80 text-xs font-sans font-bold text-slate-800 px-3 py-1.5 rounded-lg transition-colors active:scale-95"
                    >
                      Orçamento rápido
                    </button>
                  </div>
                </div>

                {/* Expanded Details section */}
                {isExpanded && (
                  <div className="px-6 pb-8 border-t border-sky-100 bg-slate-50/50 pt-5">
                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold tracking-wider block mb-1">
                          Sobre o Serviço
                        </span>
                        <p className="font-sans text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {service.fullDescription}
                        </p>
                      </div>

                      {service.recommendedFrequency && (
                        <div className="flex gap-2 items-center bg-white px-3.5 py-2.5 rounded-xl border border-sky-100">
                          <LucideIcons.Clock className="w-4 h-4 text-cyan-600 shrink-0" />
                          <p className="font-sans text-xs text-slate-700">
                            <strong>Periodicidade Recomendada:</strong> {service.recommendedFrequency}
                          </p>
                        </div>
                      )}

                      <div>
                        <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold tracking-wider block mb-2">
                          Benefícios de Contratar a LT Soluções
                        </span>
                        <ul className="space-y-2">
                          {service.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex gap-2.5 items-start text-xs font-sans text-slate-750 text-slate-700">
                              <LucideIcons.Check className="w-3.5 h-3.5 text-cyan-600 stroke-[3] shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-sky-100">
                        <button
                          onClick={(e) => handleRequestService(e, service.id)}
                          className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-sans font-bold text-xs py-3 rounded-xl transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2"
                        >
                          <LucideIcons.ClipboardCheck className="w-4 h-4" />
                          Solicitar Orçamento de {service.title}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dynamic Guarantee / Trust Section of Services */}
        <div className="mt-16 bg-white rounded-3xl border border-sky-200/80 p-8 flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm">
          <div className="flex gap-4 items-center flex-col sm:flex-row text-center sm:text-left">
            <div className="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center border border-cyan-200 text-cyan-800">
              <LucideIcons.ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-lg text-slate-900">Precisa de um diagnóstico urgente ou manutenção periódica?</h4>
              <p className="font-sans text-xs text-slate-505 text-slate-600 mt-1">Nossos técnicos estão prontos para identificar vazamentos, falhas elétricas ou purificar seu sistema.</p>
            </div>
          </div>
          <button
            onClick={() => {
              const element = document.getElementById('contato');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="whitespace-nowrap bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-sans font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Fazer Chamado Online
          </button>
        </div>
      </div>

    </section>
  );
}
