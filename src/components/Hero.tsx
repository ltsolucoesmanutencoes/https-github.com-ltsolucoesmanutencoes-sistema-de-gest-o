import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, ShieldCheck, Zap, ArrowRight, Wind, Snowflake, Flame, Leaf, Cpu } from 'lucide-react';
import LTLogo from './LTLogo';

interface HeroProps {
  onBtuCalcScroll: () => void;
  onContactScroll: () => void;
}

export default function Hero({ onBtuCalcScroll, onContactScroll }: HeroProps) {
  const [climateTemp, setClimateTemp] = useState<number>(20);
  const [climateMode, setClimateMode] = useState<'cool' | 'heat' | 'purify'>('cool');
  const [climateFan, setClimateFan] = useState<'FRACA' | 'MÉDIA' | 'FORTE'>('MÉDIA');

  // Interactive calculated values
  const simulatedEnergy = climateMode === 'purify' 
    ? 0.04 
    : parseFloat((0.26 + (27 - climateTemp) * 0.09 * (climateFan === 'FRACA' ? 0.8 : climateFan === 'FORTE' ? 1.25 : 1.0)).toFixed(2));

  const simulatedPurity = climateMode === 'purify' ? 3 : 12;

  return (
    <section
      id="inicio"
      className="relative min-h-screen bg-[#ecf5ff] pt-28 pb-16 flex items-center overflow-hidden"
    >
      {/* Background gradients and visual nodes */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/25 rounded-full blur-3xl" />
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#dbeafe_1px,transparent_1px),linear-gradient(to_bottom,#dbeafe_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-55" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text information column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-sky-100/80 backdrop-blur-md border border-cyan-200/60 text-cyan-800 px-3.5 py-1.5 rounded-full text-[10px] font-mono tracking-widest uppercase mb-6 shadow-sm"
            >
              <Zap className="w-3.5 h-3.5 text-cyan-600 animate-pulse" />
              CONFORTO TÉRMICO E AR PURO COM EFICIÊNCIA
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-950 tracking-tight leading-[1.05] mb-6"
            >
              Tudo para seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-sky-505 via-cyan-500 to-blue-600">Ar Condicionado</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-slate-700/90 max-w-xl mb-8 leading-relaxed font-light"
            >
              A <strong className="text-slate-950 font-semibold">LT Soluções Climatização</strong> atua há mais de 10 anos no mercado com vendas, instalações e manutenções de ar-condicionado em Penápolis e região. Sob a liderança do técnico e proprietário Leone Thomasini, contamos com equipe especializada e compromisso com o conforto do seu lar ou empresa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onContactScroll}
                className="bg-[#0284c7] hover:bg-[#0369a1] text-white font-sans font-bold px-8 py-4 rounded-xl shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/20 active:scale-95 transition-all text-center flex items-center justify-center gap-2.5 cursor-pointer"
              >
                Solicitar Visita Técnica
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={onBtuCalcScroll}
                className="bg-white/80 hover:bg-white border border-sky-200/80 text-slate-800 hover:text-slate-950 font-sans font-bold px-8 py-4 rounded-xl active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                Calculadora de BTUs
              </button>
            </motion.div>

            {/* Quick Guarantees bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full border-t border-sky-200/60 pt-8"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/90 rounded-lg border border-sky-100 text-[#0284c7] shadow-sm">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display font-semibold text-slate-900 block text-sm">Garantia Técnica</span>
                  <span className="text-xs text-slate-500 font-sans block">1 ano em todas instalações</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/90 rounded-lg border border-sky-100 text-[#0284c7] shadow-sm">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display font-semibold text-slate-900 block text-sm">Visitas Rápidas</span>
                  <span className="text-xs text-slate-500 font-sans block">Agendamento em minutos</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/90 rounded-lg border border-sky-100 text-[#0284c7] shadow-sm">
                  <Wind className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display font-semibold text-slate-900 block text-sm">Até 30% Economia</span>
                  <span className="text-xs text-slate-500 font-sans block">Tecnologias Inverter modernas</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive display presentation card column */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl bg-white/70 backdrop-blur-xl border border-sky-100 p-6 sm:p-7 shadow-[0_12px_45px_rgba(15,23,42,0.08)] overflow-hidden"
            >
              {/* Card visual elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 rounded-full blur-3xl z-0" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-300/20 rounded-full blur-3xl z-0" />

              {/* Title & Status Indicator */}
              <div className="relative z-10 flex justify-between items-center mb-5 pb-4 border-b border-sky-100/85">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-sky-100 rounded-lg border border-sky-200/60 text-[#0284c7]">
                    <Cpu className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <span className="font-display font-semibold text-xs tracking-wider text-slate-800 block uppercase">LT SmartClimate™</span>
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">Central de Controle Digital</span>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  ONLINE
                </span>
              </div>

              {/* Main Virtual Screen */}
              <div className={`relative z-10 rounded-2xl p-5 border transition-all duration-500 shadow-inner ${
                climateMode === 'cool'
                  ? 'bg-slate-900 border-cyan-500/30'
                  : climateMode === 'heat'
                  ? 'bg-slate-900 border-amber-500/30'
                  : 'bg-slate-900 border-emerald-500/30'
              }`}>
                {/* Visual grid behind display */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-25 pointer-events-none rounded-2xl" />

                <div className="relative z-10 flex flex-col items-center">
                  <span className="text-[9px] font-mono font-bold tracking-widest text-slate-400 uppercase">Temperatura Desejada</span>
                  
                  {/* Temp adjuster ring */}
                  <div className="flex items-center gap-6 my-3">
                    <button
                      type="button"
                      disabled={climateTemp <= 16}
                      onClick={() => setClimateTemp(prev => prev - 1)}
                      className="w-10 h-10 rounded-full bg-slate-950 hover:bg-slate-800 border border-white/[0.05] hover:border-white/[0.1] flex items-center justify-center font-bold text-white text-lg transition-all active:scale-95 disabled:opacity-20 select-none cursor-pointer shadow-md"
                    >
                      -
                    </button>
                    
                    <div className="text-center w-24">
                      <span className={`font-display font-black text-5xl transition-all block ${
                        climateMode === 'cool'
                          ? 'text-cyan-400'
                          : climateMode === 'heat'
                          ? 'text-amber-500'
                          : 'text-emerald-400'
                      }`}>
                        {climateTemp}°
                      </span>
                      <span className="text-[9px] font-sans text-slate-400 block mt-0.5">Graus Celsius</span>
                    </div>

                    <button
                      type="button"
                      disabled={climateTemp >= 30}
                      onClick={() => setClimateTemp(prev => prev + 1)}
                      className="w-10 h-10 rounded-full bg-slate-950 hover:bg-slate-800 border border-white/[0.05] hover:border-white/[0.1] flex items-center justify-center font-bold text-white text-lg transition-all active:scale-95 disabled:opacity-20 select-none cursor-pointer shadow-md"
                    >
                      +
                    </button>
                  </div>

                  {/* Mode & Status description */}
                  <div className="bg-slate-950/60 border border-slate-800/30 rounded-xl px-4 py-2 w-full text-center">
                    <span className="text-[10px] font-sans font-medium text-slate-300">
                      {climateMode === 'cool' && `❄️ Refrigerar: Mantendo clima em ${climateTemp}°C`}
                      {climateMode === 'heat' && `🔥 Aquecer: Elevando temperatura para ${climateTemp}°C`}
                      {climateMode === 'purify' && `🌿 Purificador: Filtrando macro-partículas de poeira`}
                    </span>
                  </div>
                  
                  {/* Flow Wave Simulation */}
                  <div className="w-full h-10 relative flex items-center justify-center overflow-hidden my-3 border-y border-slate-850">
                    <div className="absolute inset-0 flex items-center justify-around">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <motion.div
                          key={i}
                          animate={climateMode === 'cool' 
                            ? { y: [-5, 5, -5], opacity: [0.3, 0.8, 0.3] } 
                            : climateMode === 'heat'
                            ? { y: [5, -5, 5], opacity: [0.3, 0.8, 0.3] }
                            : { x: [-3, 3, -3], opacity: [0.4, 0.9, 0.4] }
                          }
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                          className={`w-1.5 h-1.5 rounded-full ${
                            climateMode === 'cool' 
                              ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' 
                              : climateMode === 'heat'
                              ? 'bg-amber-400 shadow-[0_0_8px_#f59e0b]'
                              : 'bg-emerald-400 shadow-[0_0_8px_#10b981]'
                          }`}
                        />
                      ))}
                    </div>
                    {/* Animated wind drift line */}
                    <div className="flex gap-1 w-full justify-center opacity-80 px-4">
                      <motion.div
                        animate={{ x: [-20, 20] }}
                        transition={{ ease: "linear", duration: climateFan === 'FORTE' ? 0.8 : climateFan === 'MÉDIA' ? 1.5 : 2.5, repeat: Infinity }}
                        className={`h-[1px] w-1/2 rounded ${
                          climateMode === 'cool' 
                            ? 'bg-gradient-to-r from-transparent via-cyan-400 to-transparent' 
                            : climateMode === 'heat'
                            ? 'bg-gradient-to-r from-transparent via-amber-400 to-transparent'
                            : 'bg-gradient-to-r from-transparent via-emerald-400 to-transparent'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Telemetry Real-time info row */}
                  <div className="grid grid-cols-2 gap-3 w-full">
                    <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-850 text-center">
                      <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider">Consumo Inverter</span>
                      <span className="font-mono text-xs font-bold text-emerald-400 block mt-0.5">{simulatedEnergy} kW/h</span>
                    </div>
                    <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-850 text-center">
                      <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider">Índice Filtro PM2.5</span>
                      <span className={`font-mono text-xs font-bold block mt-0.5 ${simulatedPurity === 3 ? 'text-emerald-400' : 'text-cyan-400'}`}>
                        {simulatedPurity} µg/m³
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mode Toggle Controls */}
              <div className="relative z-10 mt-4">
                <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 uppercase block mb-1.5 text-left pl-1">Selecione o Modo Técnico</span>
                <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setClimateMode('cool')}
                    className={`py-1.5 rounded-lg text-[10px] font-semibold font-sans flex items-center justify-center gap-1 transition-all cursor-pointer ${
                      climateMode === 'cool'
                        ? 'bg-blue-600 border border-blue-700 text-white shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Snowflake className="w-3 h-3" />
                    Frio
                  </button>
                  <button
                    type="button"
                    onClick={() => setClimateMode('heat')}
                    className={`py-1.5 rounded-lg text-[10px] font-semibold font-sans flex items-center justify-center gap-1 transition-all cursor-pointer ${
                      climateMode === 'heat'
                        ? 'bg-amber-500 border border-amber-600 text-white shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Flame className="w-3 h-3" />
                    Calor
                  </button>
                  <button
                    type="button"
                    onClick={() => setClimateMode('purify')}
                    className={`py-1.5 rounded-lg text-[10px] font-semibold font-sans flex items-center justify-center gap-1 transition-all cursor-pointer ${
                      climateMode === 'purify'
                        ? 'bg-emerald-600 border border-emerald-700 text-white shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Leaf className="w-3 h-3" />
                    Brisa
                  </button>
                </div>
              </div>

              {/* Fan speed Adjuster */}
              <div className="relative z-10 mt-3.5">
                <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 uppercase block mb-1.5 text-left pl-1">Velocidade da turbina</span>
                <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
                  {(['FRACA', 'MÉDIA', 'FORTE'] as const).map((speed) => (
                    <button
                      key={speed}
                      type="button"
                      onClick={() => setClimateFan(speed)}
                      className={`py-1 rounded-lg text-[9px] font-semibold transition-all cursor-pointer ${
                        climateFan === speed
                          ? 'bg-[#1b365d] text-white shadow-sm font-bold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {speed}
                    </button>
                  ))}
                </div>
              </div>

              {/* Real Local Branding Anchor */}
              <div className="relative z-10 mt-5 pt-4 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-3 bg-sky-50/50 rounded-2xl p-3 border border-sky-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-205 flex items-center justify-center shadow-sm">
                    <LTLogo size="sm" showText={false} />
                  </div>
                  <div className="text-left">
                    <span className="text-[9px] font-mono bg-cyan-100 border border-cyan-200 text-cyan-800 px-1.5 py-0.5 rounded font-bold uppercase inline-block">
                      Daikin & Fujitsu Partner
                    </span>
                    <span className="text-[8px] text-slate-500 block mt-0.5">Credenciamento Homologado Oficial</span>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {"★★★★★".split("").map((s, i) => (
                    <span key={i} className="text-yellow-500 text-xs text-base">★</span>
                  ))}
                  <span className="text-[9px] font-bold text-slate-800 ml-1">5.0</span>
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
