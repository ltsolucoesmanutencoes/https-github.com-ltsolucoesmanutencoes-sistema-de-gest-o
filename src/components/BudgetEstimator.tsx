import { useState, useEffect } from 'react';
import { Calculator, Users, Monitor, Sun, HelpCircle, ArrowRight, CornerDownRight, Info } from 'lucide-react';

interface BudgetEstimatorProps {
  onBtuCalculationSubmit: (calculationSummary: string) => void;
}

export default function BudgetEstimator({ onBtuCalculationSubmit }: BudgetEstimatorProps) {
  const [area, setArea] = useState<number>(18);
  const [people, setPeople] = useState<number>(2);
  const [electronics, setElectronics] = useState<number>(1);
  const [sunExposure, setSunExposure] = useState<'mild' | 'strong'>('mild');
  const [envType, setEnvType] = useState<string>('Quarto');
  const [calculatedBTU, setCalculatedBTU] = useState<number>(12000);
  const [recommendedModel, setRecommendedModel] = useState<string>('Split High Wall Inverter');

  // Interactive calculation handler
  useEffect(() => {
    // Standard thermal calculation:
    // - 600 BTUs per square meter (if mild sun) or 800 BTUs (if strong sun)
    // - Include 600 BTUs per person above 1
    // - Include 600 BTUs per electronics appliance
    const basePerSqm = sunExposure === 'strong' ? 800 : 600;
    let rawBTUs = area * basePerSqm;

    if (people > 1) {
      rawBTUs += (people - 1) * 600;
    }
    rawBTUs += electronics * 600;

    // Normalizing to standardized market equipment tiers
    let finalTier = 9000;
    if (rawBTUs <= 9000) {
      finalTier = 9000;
    } else if (rawBTUs <= 12000) {
      finalTier = 12000;
    } else if (rawBTUs <= 18000) {
      finalTier = 18000;
    } else if (rawBTUs <= 24000) {
      finalTier = 24005; // 24.000
      finalTier = 24000;
    } else if (rawBTUs <= 30000) {
      finalTier = 30000;
    } else if (rawBTUs <= 36000) {
      finalTier = 36000;
    } else if (rawBTUs <= 48000) {
      finalTier = 48000;
    } else {
      finalTier = 60000; // or multi-splits
    }

    setCalculatedBTU(finalTier);

    // Recommending systems based on area/use case
    if (envType === 'Loja / Galpão' || finalTier >= 30000) {
      setRecommendedModel('Piso Teto Inverter / Cassete de Alta Carga');
    } else if (envType === 'Escritório' || finalTier >= 18000) {
      setRecommendedModel('Ar Condicionado Cassete ou Multi-Split Inverter');
    } else {
      setRecommendedModel('Split High Wall Inverter Digital');
    }
  }, [area, people, electronics, sunExposure, envType]);

  const handleApplyCalculation = () => {
    const summary = `Cálculo de Carga Térmica: Compartimento tipo [${envType}], Área de [${area}m²], com [${people}] ocupantes, [${electronics}] aparelhos eletrônicos e incidência de sol [${sunExposure === 'strong' ? 'Forte (sol da tarde)' : 'Leve (sol da manhã ou sombra)'}]. Carga térmica recomendada pelo site: [${calculatedBTU.toLocaleString('pt-BR')} BTU/h]. Equipamento sugerido: [${recommendedModel}].`;
    onBtuCalculationSubmit(summary);
  };

  return (
    <section id="calculadora" className="bg-white py-24 border-t border-sky-100/50 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-cyan-400/10 blur-3xl rounded-full z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-cyan-700 uppercase tracking-widest block mb-3">
            DIMENSIONAMENTO TÉRMICO FÁCIL
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Qual a Potência de Ar Condicionado Ideal para Você?
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600">
            Evite dores de cabeça comprando aparelhos errados. Insira os dados reais da sua peça abaixo e nosso algoritmo indicará a quantidade de <span className="text-cyan-700 font-semibold">BTUs ideal</span> e o maquinário recomendado.
          </p>
        </div>

        {/* Calculator Widget Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Inputs Section */}
          <div className="lg:col-span-7 bg-sky-50/40 backdrop-blur-xl rounded-2xl border border-sky-100 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-sky-100/80">
                <div className="w-10 h-10 bg-sky-105 bg-sky-100 rounded-xl flex items-center justify-center text-cyan-700 border border-sky-200 shadow-sm">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-medium text-base text-slate-800">Configurar Ambiente</h3>
                  <p className="text-xs text-slate-500 font-sans">Simulação de carga térmica residencial ou comercial</p>
                </div>
              </div>

              {/* Grid of options */}
              <div className="space-y-6">
                
                {/* Environment Type Select */}
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                    Tipo do Ambiente
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {['Quarto', 'Sala de Estar', 'Escritório', 'Consultório', 'Loja / Galpão'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEnvType(type)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-sans font-bold transition-all text-center cursor-pointer ${
                          envType === type
                            ? 'bg-cyan-100/70 text-cyan-800 border border-cyan-300 font-bold shadow-sm'
                            : 'bg-white text-slate-600 hover:bg-sky-50/40 border border-sky-100'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Environment Area Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                      Área total do Cômodo
                    </label>
                    <span className="text-xs font-mono text-[#0284c7] font-semibold bg-sky-50 px-2.5 py-0.5 rounded border border-sky-100">
                      {area} m²
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    value={area}
                    onChange={(e) => setArea(Number(e.target.value))}
                    className="w-full h-1.5 bg-sky-100 rounded-lg appearance-none cursor-pointer accent-[#0284c7]"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                    <span>5 m²</span>
                    <span>55 m²</span>
                    <span>100 m²</span>
                  </div>
                </div>

                {/* People & Electronics Counters row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  
                  {/* People selection */}
                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      Número de Pessoas
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={people <= 1}
                        onClick={() => setPeople(people - 1)}
                        className="w-10 h-10 bg-white hover:bg-sky-50 text-slate-800 rounded-xl border border-sky-250 border-sky-205 border-sky-200 flex items-center justify-center font-bold active:scale-95 transition-all disabled:opacity-20 cursor-pointer shadow-sm"
                      >
                        -
                      </button>
                      <div className="flex-1 bg-sky-50/50 border border-sky-100 rounded-xl py-2 text-center font-mono font-semibold text-slate-800">
                        {people}
                      </div>
                      <button
                        type="button"
                        onClick={() => setPeople(people + 1)}
                        className="w-10 h-10 bg-white hover:bg-sky-50 text-slate-800 rounded-xl border border-sky-200 flex items-center justify-center font-bold active:scale-95 transition-all cursor-pointer shadow-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Electronics counter */}
                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5 text-slate-400" />
                      Eletrônicos Ativos
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={electronics <= 0}
                        onClick={() => setElectronics(electronics - 1)}
                        className="w-10 h-10 bg-white hover:bg-sky-50 text-slate-800 rounded-xl border border-sky-200 flex items-center justify-center font-bold active:scale-95 transition-all disabled:opacity-20 cursor-pointer shadow-sm"
                      >
                        -
                      </button>
                      <div className="flex-1 bg-sky-50/50 border border-sky-100 rounded-xl py-2 text-center font-mono font-semibold text-slate-800">
                        {electronics}
                      </div>
                      <button
                        type="button"
                        onClick={() => setElectronics(electronics + 1)}
                        className="w-10 h-10 bg-white hover:bg-sky-50 text-slate-800 rounded-xl border border-sky-200 flex items-center justify-center font-bold active:scale-95 transition-all cursor-pointer shadow-sm"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-[10px] text-slate-500 block mt-1 font-sans">Computadores, TVs, eletrônicos ativos.</span>
                  </div>

                </div>

                {/* Solar exposure options */}
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-505 text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-slate-400" />
                    Exposição ao Sol Diário
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div
                      onClick={() => setSunExposure('mild')}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                        sunExposure === 'mild'
                          ? 'border-cyan-300 bg-cyan-50/50 shadow-sm'
                          : 'border-sky-100 bg-white hover:bg-sky-50 shadow-sm'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${sunExposure === 'mild' ? 'border-cyan-505 border-cyan-500' : 'border-slate-300'}`}>
                        {sunExposure === 'mild' && <div className="w-2 h-2 bg-cyan-600 rounded-full" />}
                      </div>
                      <div>
                        <span className="font-display font-semibold text-xs text-slate-800 block">Sombra / Sol da Manhã</span>
                        <span className="text-[10px] text-slate-500 font-sans block mt-0.5">Suave à moderado</span>
                      </div>
                    </div>

                    <div
                      onClick={() => setSunExposure('strong')}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                        sunExposure === 'strong'
                          ? 'border-amber-400 bg-amber-50/50 shadow-sm'
                          : 'border-sky-100 bg-white hover:bg-sky-50 shadow-sm'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${sunExposure === 'strong' ? 'border-amber-500' : 'border-slate-300'}`}>
                        {sunExposure === 'strong' && <div className="w-2 h-2 bg-amber-500 rounded-full" />}
                      </div>
                      <div>
                        <span className="font-display font-semibold text-xs text-slate-800 block">Sol da Tarde (Forte)</span>
                        <span className="text-[10px] text-slate-405 text-slate-500 font-sans block mt-0.5">Incidência solar pesada</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="flex gap-2 items-start bg-white border border-sky-100 p-4 rounded-xl mt-6 shadow-sm">
              <Info className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
              <p className="text-slate-500 text-xs font-sans leading-relaxed">
                Este cálculo é aproximado de acordo com as normas da ABNT. Outros fatores como tetos de telha sem isolante de lã de vidro ou muitas janelas de vidro podem demandar vistoria técnica local.
              </p>
            </div>
          </div>

          {/* Results Display Panel Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#112e54] rounded-3xl border border-blue-900/60 p-6 sm:p-8 text-left relative overflow-hidden shadow-lg animate-fade-in">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl z-0" />
            
            <div className="relative z-10">
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest block mb-1">
                RESULTADO DO DIMENSIONAMENTO
              </span>
              <h3 className="font-display font-black text-2xl text-white mb-2">
                Capacidade Recomendada
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed max-w-sm mb-6">
                Este é o tamanho de equipamento ideal para manter o ambiente refrigerado com menor desgaste mecânico.
              </p>

              {/* Big BTU Counter */}
              <div className="bg-[#0e2443] rounded-2xl border border-blue-900/60 p-6 text-center my-6 shadow-inner relative overflow-hidden group">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-12 bg-cyan-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700" />
                <span className="font-display font-black text-4xl sm:text-5xl text-cyan-400 tracking-tight block">
                  {calculatedBTU.toLocaleString('pt-BR')}{' '}
                  <span className="text-xl font-normal text-slate-300 uppercase tracking-widest">
                    BTU/h
                  </span>
                </span>
                <span className="text-[10px] font-mono text-slate-400 block mt-2 tracking-widest uppercase">
                  Classe Energética Recomendada: Selo Procel A
                </span>
              </div>

              {/* Detailed specification list */}
              <div className="space-y-4 pt-2">
                <div className="flex gap-2.5 items-start">
                  <CornerDownRight className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase block">Tecnologia Recomendada</span>
                    <span className="font-sans font-semibold text-sm text-slate-100">
                      Sempre dar preferência a modelos Inverter
                    </span>
                    <p className="text-xs text-[#0284c7] text-[#38bdf8] mt-0.5">Até 60% mais econômico em comparação aos comuns.</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <CornerDownRight className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase block">Modelo de Evaporadora de Maquinário</span>
                    <span className="font-sans font-semibold text-sm text-slate-100">
                      {recommendedModel}
                    </span>
                    <p className="text-xs text-[#0284c7] text-[#38bdf8] mt-0.5">Garante vazão confortável do vento sem correntes de congelamento direto.</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <CornerDownRight className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase block">Bitola Elétrica Sugerida</span>
                    <span className="font-sans font-semibold text-sm text-slate-100">
                      {calculatedBTU <= 12000 ? 'Disjuntor 10A / Fiação 2.5mm²' : 'Disjuntor 16A a 20A / Fiação 4.0mm²'}
                    </span>
                    <p className="text-xs text-[#0284c7] text-[#38bdf8] mt-0.5">Conforme NBR 5410 elétrica.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 pt-6 border-t border-blue-900/60 relative z-10">
              <button
                type="button"
                onClick={handleApplyCalculation}
                className="w-full bg-cyan-400 hover:bg-cyan-300 text-sky-950 font-sans font-bold text-sm py-4 rounded-xl shadow-md active:scale-95 transition-all text-center flex items-center justify-center gap-2"
              >
                Solicitar Orçamento deste Cálculo
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-[10px] text-slate-350 text-slate-300 text-center block mt-3 font-sans">
                Ao clicar, enviaremos este cálculo para preenchimento automático do formulário técnico de visita.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
