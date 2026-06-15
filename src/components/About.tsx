import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, Heart, ShieldAlert, Award, UserCheck } from 'lucide-react';
import { testimonialsData } from '../data';
import { Testimony } from '../types';

export default function About() {
  const [filterType, setFilterType] = useState<'all' | 'residential' | 'commercial'>('all');

  const filteredTestimonials = testimonialsData.filter((t: Testimony) => {
    if (filterType === 'all') return true;
    return t.type === filterType;
  });

  return (
    <section id="sobre" className="bg-white py-24 border-t border-sky-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About section: Corporate identity row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 text-left">
            <span className="font-mono text-xs font-bold text-cyan-600 uppercase tracking-widest block mb-3">
              NOSSA HISTÓRIA E COMPROMISSO
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight mb-6">
              Mais de 10 Anos no Mercado de Climatização
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              Com sede própria situada na <strong className="text-slate-900">Rua Brasil, 362 - Penápolis/SP</strong>, a <strong className="text-slate-900 font-semibold font-sans">LT Soluções Climatização</strong> consolidou-se como referência em vendas, instalações e manutenções de ar-condicionado na região.
            </p>
            <p className="font-sans text-sm text-slate-500 leading-relaxed mb-6">
              Liderada pelo técnico responsável e proprietário <strong className="text-slate-900">Leone Thomasini</strong>, nossa empresa conta com um time técnico especializado e focado em total qualidade e segurança. Atuamos com transparência e ética em cada serviço prestado, resultando em inúmeras avaliações positivas no Google que atestam a confiança e o carinho cultivado com nossos clientes ao longo de mais de uma década de dedicação.
            </p>

            {/* Corporate strengths checklists */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-2 items-center">
                <Award className="w-5 h-5 text-cyan-600 shrink-0" />
                <span className="text-xs font-sans font-semibold text-slate-700">Técnico Responsável Leone Thomasini</span>
              </div>
              <div className="flex gap-2 items-center">
                <ShieldCheck className="w-5 h-5 text-cyan-600 shrink-0" />
                <span className="text-xs font-sans font-semibold text-slate-700">Garantia Técnica de 1 Ano</span>
              </div>
              <div className="flex gap-2 items-center">
                <UserCheck className="w-5 h-5 text-cyan-600 shrink-0" />
                <span className="text-xs font-sans font-semibold text-slate-700">Equipe Especializada e Cadastrada</span>
              </div>
              <div className="flex gap-2 items-center">
                <ShieldAlert className="w-5 h-5 text-cyan-600 shrink-0" />
                <span className="text-xs font-sans font-semibold text-slate-700">Técnicos Certificados NR-10 e NR-35</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden bg-slate-50 p-8 border border-slate-100 text-left shadow-sm">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-100/40 rounded-full blur-2xl" />
              
              <h3 className="font-display font-extrabold text-xl text-slate-900 mb-6">Nossos Pilares Fundamentais</h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-white border border-slate-200/60 rounded-xl flex items-center justify-center text-cyan-600 shrink-0 shadow-sm">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900">Transparência Estrita</h4>
                    <p className="text-xs text-slate-500 font-sans mt-0.5">
                      Nossos orçamentos mostram exatamente as peças necessárias e o peso de gás exato em balança digital. Sem surpresas ou cobranças camufladas.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-white border border-slate-200/60 rounded-xl flex items-center justify-center text-cyan-600 shrink-0 shadow-sm">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900">Foco na Qualidade do Ar</h4>
                    <p className="text-xs text-slate-500 font-sans mt-0.5">
                      Trabalhamos com higienização química utilizando produtos alemães e nacionais certificados, repelindo mofo e prevenindo crises alérgicas graves.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-white border border-slate-200/60 rounded-xl flex items-center justify-center text-cyan-600 shrink-0 shadow-sm">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900">Credenciamento Homologado</h4>
                    <p className="text-xs text-slate-500 font-sans mt-0.5">
                      Garantimos a manutenção da cobertura original oferecida pelas marcas líderes como LG, Daikin, Samsung, Carrier, etc.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials block section */}
        <div className="mt-24 pt-16 border-t border-slate-100">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
            <div className="text-left max-w-2xl">
              <span className="font-mono text-xs font-bold text-cyan-600 uppercase tracking-widest block mb-1">
                DEPOIMENTOS DE CLIENTES
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight mb-3">
                Quem Já Contratou Aprova Nosso Comprometimento
              </h3>
              <p className="font-sans text-xs text-slate-500 leading-relaxed">
                As avaliações abaixo são reais, importadas diretamente do nosso perfil de avaliações no Google Maps.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center w-full lg:w-auto shrink-0">
              {/* Google Badge Summary */}
              <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex flex-col items-center justify-center border-r border-slate-200 pr-3 mr-0.5 shrink-0">
                  <span className="text-xl font-black font-display text-slate-900 tracking-tight">5.0</span>
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest leading-none mt-0.5 font-bold">Nota</span>
                </div>
                <div className="text-left shrink-0">
                  <div className="flex gap-0.5 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <a 
                    href="https://share.google/Xm2Kjx43Hevqu4I2Z" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[11px] font-semibold text-cyan-600 hover:text-cyan-700 underline block cursor-pointer transition-colors"
                  >
                    Ver todas no Google →
                  </a>
                </div>
              </div>

              {/* Testimonial Filters */}
              <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100 shrink-0">
                <button
                  type="button"
                  onClick={() => setFilterType('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-all ${
                    filterType === 'all'
                      ? 'bg-[#0284c7] text-white shadow-sm font-bold'
                      : 'text-slate-500 hover:text-slate-950'
                  }`}
                >
                  Todos
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType('residential')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-all ${
                    filterType === 'residential'
                      ? 'bg-[#0284c7] text-white shadow-sm font-bold'
                      : 'text-slate-500 hover:text-slate-950'
                  }`}
                >
                  Residenciais
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType('commercial')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-all ${
                    filterType === 'commercial'
                      ? 'bg-[#0284c7] text-white shadow-sm font-bold'
                      : 'text-slate-500 hover:text-slate-950'
                  }`}
                >
                  Comerciais
                </button>
              </div>
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredTestimonials.map((testimony) => (
                <motion.div
                  key={testimony.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 text-left hover:border-cyan-500/20 hover:shadow-md transition-all duration-300 shadow-sm"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-1">
                      {[...Array(testimony.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="flex gap-2 items-center">
                      <span className="text-[9px] font-mono font-black uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded text-slate-500 border border-slate-100">
                        {testimony.type === 'commercial' ? 'Comercial' : 'Residencial'}
                      </span>
                      <span className="text-[9px] font-sans font-semibold text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-100">
                        Google
                      </span>
                    </div>
                  </div>

                  <p className="font-sans text-sm italic text-slate-600 leading-relaxed mb-6">
                    "{testimony.comment}"
                  </p>

                  <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                    <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-cyan-600 font-display font-extrabold text-sm uppercase">
                      {testimony.name.charAt(0)}
                    </div>
                    <div>
                      <h5 className="font-display font-bold text-sm text-slate-900">{testimony.name}</h5>
                      <p className="text-xs text-slate-500 font-sans">
                        {testimony.role} {testimony.company && `| ${testimony.company}`}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
