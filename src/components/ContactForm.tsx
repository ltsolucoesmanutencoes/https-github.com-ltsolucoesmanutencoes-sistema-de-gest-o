import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, ArrowUpRight, Copy, Check, LayoutDashboard } from 'lucide-react';
import { servicesData } from '../data';

interface ContactFormProps {
  initialServiceId?: string;
  prefilledBtuInfo?: string;
  onClearPrefill: () => void;
}

interface SavedLead {
  name: string;
  phone: string;
  email: string;
  serviceName: string;
  message: string;
  btuInfo?: string;
  timestamp: string;
}

export default function ContactForm({ initialServiceId, prefilledBtuInfo, onClearPrefill }: ContactFormProps) {
  const [activeTab, setActiveTab] = useState<'contato' | 'assistencia'>('contato');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceId: 'instalacao',
    message: ''
  });

  const [assistanceForm, setAssistanceForm] = useState({
    nomeCompleto: '',
    email: '',
    telefone: '',
    cpfCnpj: '',
    rua: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: 'SP',
    cep: '',
    descricao: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [historicalLeads, setHistoricalLeads] = useState<SavedLead[]>([]);
  const [isSubmittingAssistance, setIsSubmittingAssistance] = useState(false);
  const [assistanceSuccessOS, setAssistanceSuccessOS] = useState<string | null>(null);

  const handleAssistanceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAssistanceForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAssistanceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !assistanceForm.nomeCompleto ||
      !assistanceForm.telefone ||
      !assistanceForm.cpfCnpj ||
      !assistanceForm.rua ||
      !assistanceForm.numero ||
      !assistanceForm.bairro ||
      !assistanceForm.cidade ||
      !assistanceForm.cep ||
      !assistanceForm.descricao
    ) {
      alert('Por favor, preencha todos os campos obrigatórios marcados com (*).');
      return;
    }

    setIsSubmittingAssistance(true);

    const payload = {
      customerName: assistanceForm.nomeCompleto,
      customerEmail: assistanceForm.email,
      customerPhone: assistanceForm.telefone,
      customerDoc: assistanceForm.cpfCnpj,
      address: {
        street: assistanceForm.rua,
        number: assistanceForm.numero,
        complement: assistanceForm.complemento,
        neighborhood: assistanceForm.bairro,
        city: assistanceForm.cidade,
        state: assistanceForm.estado,
        zipCode: assistanceForm.cep
      },
      description: assistanceForm.descricao
    };

    try {
      const crmApiUrl = (import.meta as any).env.VITE_CRM_API_URL || 'https://ais-pre-y6npf3jsj2qtqhe6x3fh6f-783339682859.us-east1.run.app/api/public/solicitar-servico';
      const response = await fetch(crmApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const resData = await response.json();
        const osCode = resData.codigoOS || resData.codigo || resData.os || resData.os_id || resData.id || 'N/A';

        alert(`Solicitação de assistência enviada com sucesso!\n\nCódigo da O.S. Gerada: ${osCode}`);

        // Save to historical leads
        const newLead: SavedLead = {
          name: assistanceForm.nomeCompleto,
          phone: assistanceForm.telefone,
          email: assistanceForm.email,
          serviceName: 'Abertura de O.S. (CRM)',
          message: `Código O.S.: ${osCode} | ${assistanceForm.descricao}`,
          timestamp: new Date().toLocaleString('pt-BR')
        };
        const updated = [newLead, ...historicalLeads];
        setHistoricalLeads(updated);
        try {
          localStorage.setItem('lt_solucoes_leads', JSON.stringify(updated));
        } catch (localErr) {
          console.warn('LocalStorage failed to save lead', localErr);
        }

        // Reset Form
        setAssistanceForm({
          nomeCompleto: '',
          email: '',
          telefone: '',
          cpfCnpj: '',
          rua: '',
          numero: '',
          complemento: '',
          bairro: '',
          cidade: '',
          estado: 'SP',
          cep: '',
          descricao: ''
        });

        setAssistanceSuccessOS(osCode);
      } else {
        const errorText = await response.text();
        alert(`Erro retornado pelo CRM: ${response.status} - ${errorText || 'Ocorreu um erro no processamento.'}`);
      }
    } catch (err) {
      console.error('Error submitting technical assistance', err);
      alert('Erro de conexão ao enviar solicitação ao CRM. Por favor, tente novamente.');
    } finally {
      setIsSubmittingAssistance(false);
    }
  };

  // Synchronizing prefill info when selected from elsewhere
  useEffect(() => {
    if (initialServiceId) {
      setFormData((prev) => ({ ...prev, serviceId: initialServiceId }));
    }
  }, [initialServiceId]);

  useEffect(() => {
    if (prefilledBtuInfo) {
      setFormData((prev) => ({
        ...prev,
        message: `${prev.message}\n\n[Informação Técnica da Calculadora: ${prefilledBtuInfo}]`.trim()
      }));
    }
  }, [prefilledBtuInfo]);

  // Load historical leads submitted from this session (Local Storage persistence)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('lt_solucoes_leads');
      if (saved) {
        setHistoricalLeads(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error reading localStorage leads', e);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Helper to compile text for WhatsApp URL
  const generateWhatsAppMessage = () => {
    const selectedService = servicesData.find((s) => s.id === formData.serviceId)?.title || 'Serviços';
    
    let text = `Olá, LT Soluções Climatização! Gostaria de um orçamento:\n\n`;
    text += `👤 *Nome:* ${formData.name || 'Não informado'}\n`;
    text += `📞 *Telefone:* ${formData.phone || 'Não informado'}\n`;
    text += `✉️ *E-mail:* ${formData.email || 'Não informado'}\n`;
    text += `❄️ *Serviço:* ${selectedService}\n`;
    text += `💬 *Mensagem:* ${formData.message || 'Sem mensagem adicional'}`;

    return encodeURIComponent(text);
  };

  const handleWhatsAppRedirect = () => {
    const message = generateWhatsAppMessage();
    const phone = '5518997551034'; // LT Climatização Number
    const url = `https://api.whatsapp.com/send?phone=${phone}&text=${message}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Por favor, preencha pelo menos o Nome e o WhatsApp de contato.');
      return;
    }

    const selectedServiceName = servicesData.find((s) => s.id === formData.serviceId)?.title || 'Serviços';

    const newLead: SavedLead = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      serviceName: selectedServiceName,
      message: formData.message,
      timestamp: new Date().toLocaleString('pt-BR')
    };

    // Save historically
    const updated = [newLead, ...historicalLeads];
    setHistoricalLeads(updated);
    try {
      localStorage.setItem('lt_solucoes_leads', JSON.stringify(updated));
    } catch (e) {
      console.warn('LocalStorage unavailable to save inquiry', e);
    }

    setIsSubmitted(true);
    onClearPrefill();
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      serviceId: 'instalacao',
      message: ''
    });
    setIsSubmitted(false);
  };

  return (
    <section id="contato" className="bg-[#f0f9ff]/50 py-24 border-t border-sky-100/50 relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-200/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Quick contact and hours info */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              <span className="font-mono text-xs font-bold text-cyan-700 uppercase tracking-widest block mb-3">
                FALE CONOSCO
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight mb-6">
                Vamos Conversar? Solicite um Técnico Agora
              </h2>
              <p className="font-sans text-sm text-slate-600 leading-relaxed mb-8">
                Estamos sempre disponíveis para esclarecer dúvidas sobre dimensionamento de BTUs, contratos PMOC, limpezas no padrão Anvisa ou novas infraestruturas em obras. Solicite orçamento com a <strong className="text-slate-900">LT Soluções</strong> no formulário e daremos retorno imediato.
              </p>
            </div>

            {/* Direct Info List */}
            <div className="space-y-6">
                <a
                  href="https://api.whatsapp.com/send?phone=5518997551034"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white hover:bg-sky-50/70 border border-sky-100/90 transition-all shadow-sm group"
                >
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-650 shrink-0 font-bold border border-emerald-200 shadow-sm">
                    <Phone className="w-5 h-5 text-emerald-600 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 uppercase block">Atendimento WhatsApp</span>
                    <span className="font-sans font-bold text-slate-800 block mt-0.5 group-hover:text-cyan-700 transition-colors">
                      (18) 99755-1034
                    </span>
                    <span className="text-[10px] text-emerald-600 font-sans block mt-1">✓ Segunda a Sábado — Resposta Rápida</span>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-sky-100/90 shadow-sm">
                  <div className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center text-cyan-600 shrink-0 font-bold border border-sky-200 shadow-sm">
                    <Mail className="w-5 h-5 text-cyan-600" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 uppercase block">Contato Oficial E-mail</span>
                    <span className="font-sans font-bold text-slate-800 block mt-0.5 select-all">
                      leone@ltsolucoes.com
                    </span>
                    <span className="text-[10px] text-slate-500 font-sans block mt-0.5">Retorno de cotação em até 2 horas</span>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-sky-100/90 shadow-sm">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-505 text-slate-500 shrink-0 border border-sky-200 shadow-sm">
                    <MapPin className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 uppercase block">Sede e Área de Cobertura</span>
                    <span className="font-sans font-bold text-slate-800 block mt-0.5">
                      Rua Brasil, 362 - Penápolis — SP
                    </span>
                    <span className="text-[10px] text-slate-500 font-sans block mt-0.5">Atuamos em Penápolis e região com vendas, instalações e manutenções de ar-condicionado</span>
                  </div>
                </div>

                <a
                  href="https://ais-pre-y6npf3jsj2qtqhe6x3fh6f-783339682859.us-east1.run.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white hover:bg-sky-50/70 border border-sky-100/90 transition-all duration-300 shadow-sm group"
                >
                  <div className="w-10 h-10 bg-slate-50 text-cyan-600 rounded-xl flex items-center justify-center shrink-0 border border-sky-200 group-hover:scale-105 transition-all shadow-sm">
                    <LayoutDashboard className="w-5 h-5 text-slate-600 group-hover:text-cyan-600" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 uppercase block">Área Restrita</span>
                    <span className="font-sans font-bold text-slate-800 block mt-0.5 group-hover:text-cyan-700 transition-colors">
                      Acessar Área do Cliente / CRM
                    </span>
                    <span className="text-[10px] text-slate-500 font-sans block mt-0.5">Consultar chamados, orçamentos e ordens de serviço anteriores</span>
                  </div>
                </a>
              </div>

            {/* Local Client Submitted Queries Dashboard (Highly Professional / State persistence) */}
            {historicalLeads.length > 0 && (
              <div className="mt-12 p-4 bg-[#112e54]/5 rounded-2xl border border-[#112e54]/10 text-left">
                <span className="text-[10px] font-mono text-cyan-700 font-bold block mb-2 uppercase">
                  Suas Solicitações Recentes ({historicalLeads.length})
                </span>
                <div className="max-h-36 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                  {historicalLeads.map((lead, idx) => (
                    <div key={idx} className="bg-white p-2.5 rounded-lg border border-sky-100 text-xs shadow-sm">
                      <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                        <span>{lead.timestamp}</span>
                        <span className="font-semibold text-cyan-700 bg-cyan-50 px-1.5 py-0.5 rounded">Enviado</span>
                      </div>
                      <p className="font-sans font-bold text-slate-800 mt-1">{lead.serviceName}</p>
                      <p className="text-[10px] text-slate-500 truncate">{lead.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Form container card panel */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-sky-100 p-6 sm:p-8 flex flex-col justify-start relative shadow-sm">
            
            {/* Tab switch buttons */}
            <div className="flex bg-sky-50/70 p-1.5 rounded-xl border border-sky-100/80 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('contato')}
                className={`flex-1 py-3 text-xs font-bold rounded-lg font-sans transition-all duration-300 ${
                  activeTab === 'contato'
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Orçamento Rápido / WhatsApp
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('assistencia')}
                className={`flex-1 py-3 text-xs font-bold rounded-lg font-sans transition-all duration-300 ${
                  activeTab === 'assistencia'
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Solicitar Assistência Técnica (O.S.)
              </button>
            </div>

            {activeTab === 'contato' ? (
              /* Form Success Overlay or normal contact form */
              isSubmitted ? (
                <div className="text-center py-10 px-4">
                  <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-600 border border-cyan-200 mx-auto mb-6 shadow-sm">
                    <MessageSquare className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-slate-800 mb-2">
                    Mensagem Enviada!
                  </h3>
                  <p className="font-sans text-sm text-slate-600 max-w-md mx-auto mb-6">
                    Registramos seu pedido com sucesso no sistema da LT Soluções Climatização. Um técnico credenciado analisará seu caso.
                  </p>

                  <div className="bg-sky-50/50 p-4 rounded-2xl border border-sky-100 mb-8 max-w-sm mx-auto text-left space-y-2 text-xs shadow-inner">
                    <p className="font-bold text-slate-800">Resumo dos dados enviados:</p>
                    <p className="text-slate-600">👤 <strong>Cliente:</strong> {formData.name}</p>
                    <p className="text-slate-600">📞 <strong>Whats:</strong> {formData.phone}</p>
                    <p className="text-slate-600">✨ <strong>Serviço:</strong> {servicesData.find(s => s.id === formData.serviceId)?.title}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
                    <button
                      onClick={handleWhatsAppRedirect}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-450 hover:bg-opacity-90 text-white font-sans font-bold text-sm py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      Falar via WhatsApp
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleResetForm}
                      className="flex-1 bg-slate-50 hover:bg-slate-100 border border-sky-100 text-slate-700 font-sans font-bold text-sm py-3.5 rounded-xl transition-all"
                    >
                      Enviar Outro Pedido
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display font-bold text-xl text-slate-800 text-left">Enviar Mensagem</h3>
                  <p className="text-xs text-slate-500 text-left -mt-3">Preencha e nosso consultor retornará</p>

                  {/* Pre-fill warning info banner */}
                  {prefilledBtuInfo && (
                    <div className="p-3 bg-cyan-50 rounded-xl border border-cyan-205 border-cyan-200 text-left flex justify-between items-center">
                      <p className="text-[11px] text-cyan-800 font-sans">
                        ⚡ <strong>Calculadora Ativa:</strong> Dados de BTUs automáticos anexados ao formulário!
                      </p>
                      <button
                        type="button"
                        onClick={onClearPrefill}
                        className="text-xs text-cyan-605 text-cyan-700 hover:text-cyan-800 font-semibold underline"
                      >
                        Remover cálculo
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                    {/* Name field */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                        Seu Nome Completo *
                      </label>
                      <input
                        required
                        type="text"
                        name="name"
                        placeholder="Ex: João da Silva"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-white border border-sky-220 border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400"
                      />
                    </div>

                    {/* Phone / Whatsapp field */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                        Celular / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        placeholder="Ex: (18) 99755-1034"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                    {/* Email field */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                        Seu Melhor E-mail
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Ex: joao@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400"
                      />
                    </div>

                    {/* Service Selector selection */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                        Serviço Pretendido
                      </label>
                      <select
                        name="serviceId"
                        value={formData.serviceId}
                        onChange={handleChange}
                        className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-4 py-[13px] text-sm text-slate-800 outline-none transition-all"
                      >
                        {servicesData.map((s) => (
                          <option key={s.id} value={s.id} className="bg-white text-slate-800">
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message field */}
                  <div className="text-left">
                    <label className="block text-xs font-mono font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Detalhes do Atendimento ou Dúvidas
                    </label>
                    <textarea
                      rows={4}
                      name="message"
                      placeholder="Descreva detalhes como quantidade de aparelhos, andares, fiação ou marcas desejadas..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 resize-none font-sans"
                    />
                  </div>

                  {/* Submit button bar */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-cyan-600 via-cyan-500 to-blue-600 hover:opacity-95 text-white font-sans font-bold text-sm py-4 rounded-xl shadow-md transition-transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-white" />
                      Enviar pelo Site
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppRedirect}
                      className="bg-white hover:bg-sky-50 border border-sky-200 text-slate-700 font-sans font-bold text-sm py-4 rounded-xl transition-transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer shadow-sm animate-pulse-subtle"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-505 bg-emerald-555 bg-emerald-500 animate-pulse" />
                      Enviar pelo WhatsApp
                    </button>
                  </div>
                </form>
              )
            ) : (
              /* Success or Form for Assistência */
              assistanceSuccessOS ? (
                <div className="text-center py-10 px-4">
                  <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-600 border border-cyan-200 mx-auto mb-6 shadow-sm">
                    <LayoutDashboard className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-slate-800 mb-2">
                    Solicitação Registrada!
                  </h3>
                  <p className="font-sans text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                    Sua solicitação de assistência foi gravada com sucesso no sistema de CRM integrado da LT Soluções Climatização.
                  </p>

                  <div className="bg-sky-50/50 p-5 rounded-2xl border border-sky-100 mb-8 max-w-sm mx-auto text-left space-y-3 text-xs shadow-inner">
                    <p className="font-bold text-slate-800 border-b border-sky-100/60 pb-2">Detalhes da O.S. no CRM:</p>
                    <p className="text-slate-600 flex items-center gap-1">🎫 <strong>Código da O.S.:</strong></p>
                    <div className="bg-white border border-sky-200 px-3 py-2.5 rounded-xl text-cyan-800 font-mono text-sm select-all text-center font-bold shadow-sm">
                      {assistanceSuccessOS}
                    </div>
                    <p className="text-[10px] text-slate-500 leading-snug">
                      Nosso time técnico especializado de Penápolis liderado pelo Leone entrará em contato em breve via Telefone/WhatsApp informado.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-xs mx-auto">
                    <button
                      onClick={() => setAssistanceSuccessOS(null)}
                      className="flex-1 bg-slate-50 hover:bg-slate-100 border border-sky-105 border-sky-200 text-slate-700 font-sans font-bold text-sm py-3.5 rounded-xl transition-all"
                    >
                      Solicitar Outra OS
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAssistanceSubmit} className="space-y-4">
                  <div className="text-left mb-2">
                    <h3 className="font-display font-bold text-lg text-slate-800">Solicitar Assistência Técnica</h3>
                    <p className="text-xs text-slate-505 text-slate-500 mt-0.5">Seu chamado será transmitido diretamente para o nosso CRM da LT Soluções.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                        Nome Completo do Integrante *
                      </label>
                      <input
                        required
                        type="text"
                        name="nomeCompleto"
                        placeholder="Ex: Leone Thomasini"
                        value={assistanceForm.nomeCompleto}
                        onChange={handleAssistanceChange}
                        className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-4 py-3 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                        E-mail *
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        placeholder="Ex: leone@ltsolucoes.com"
                        value={assistanceForm.email}
                        onChange={handleAssistanceChange}
                        className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-4 py-3 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        name="telefone"
                        placeholder="Ex: (18) 99755-1034"
                        value={assistanceForm.telefone}
                        onChange={handleAssistanceChange}
                        className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-4 py-3 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                        CPF ou CNPJ *
                      </label>
                      <input
                        required
                        type="text"
                        name="cpfCnpj"
                        placeholder="Ex: 26.736.797/0001-83"
                        value={assistanceForm.cpfCnpj}
                        onChange={handleAssistanceChange}
                        className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-4 py-3 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Endereço Completo Section */}
                  <div className="border-t border-sky-100 pt-4 text-left">
                    <span className="text-[10px] font-mono text-cyan-705 text-cyan-700 font-bold block uppercase tracking-wider mb-3">
                      Endereço Completo de Atendimento
                    </span>
                    
                    <div className="grid grid-cols-12 gap-3">
                      <div className="col-span-8 sm:col-span-9">
                        <label className="block text-[9px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1">
                          Rua / Logradouro *
                        </label>
                        <input
                          required
                          type="text"
                          name="rua"
                          placeholder="Ex: Rua Brasil"
                          value={assistanceForm.rua}
                          onChange={handleAssistanceChange}
                          className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400"
                        />
                      </div>
                      <div className="col-span-4 sm:col-span-3">
                        <label className="block text-[9px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1">
                          Número *
                        </label>
                        <input
                          required
                          type="text"
                          name="numero"
                          placeholder="Ex: 362"
                          value={assistanceForm.numero}
                          onChange={handleAssistanceChange}
                          className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
                      <div>
                        <label className="block text-[9px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1">
                          Complemento
                        </label>
                        <input
                          type="text"
                          name="complemento"
                          placeholder="Ex: Sala 2"
                          value={assistanceForm.complemento}
                          onChange={handleAssistanceChange}
                          className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1">
                          Bairro *
                        </label>
                        <input
                          required
                          type="text"
                          name="bairro"
                          placeholder="Ex: Centro"
                          value={assistanceForm.bairro}
                          onChange={handleAssistanceChange}
                          className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1">
                          CEP *
                        </label>
                        <input
                          required
                          type="text"
                          name="cep"
                          placeholder="Ex: 16300-010"
                          value={assistanceForm.cep}
                          onChange={handleAssistanceChange}
                          className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-3">
                      <div>
                        <label className="block text-[9px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1">
                          Cidade *
                        </label>
                        <input
                          required
                          type="text"
                          name="cidade"
                          placeholder="Ex: Penápolis"
                          value={assistanceForm.cidade}
                          onChange={handleAssistanceChange}
                          className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1">
                          Estado *
                        </label>
                        <select
                          name="estado"
                          value={assistanceForm.estado}
                          onChange={handleAssistanceChange}
                          className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-3 py-2.5 text-xs text-slate-800 outline-none transition-all"
                        >
                          <option value="SP">São Paulo (SP)</option>
                          <option value="AC">Acre (AC)</option>
                          <option value="AL">Alagoas (AL)</option>
                          <option value="AP">Amapá (AP)</option>
                          <option value="AM">Amazonas (AM)</option>
                          <option value="BA">Bahia (BA)</option>
                          <option value="CE">Ceará (CE)</option>
                          <option value="DF">Distrito Federal (DF)</option>
                          <option value="ES">Espírito Santo (ES)</option>
                          <option value="GO">Goiás (GO)</option>
                          <option value="MA">Maranhão (MA)</option>
                          <option value="MT">Mato Grosso (MT)</option>
                          <option value="MS">Mato Grosso do Sul (MS)</option>
                          <option value="MG">Minas Gerais (MG)</option>
                          <option value="PA">Pará (PA)</option>
                          <option value="PB">Paraíba (PB)</option>
                          <option value="PR">Paraná (PR)</option>
                          <option value="PE">Pernambuco (PE)</option>
                          <option value="PI">Piauí (PI)</option>
                          <option value="RJ">Rio de Janeiro (RJ)</option>
                          <option value="RN">Rio Grande do Norte (RN)</option>
                          <option value="RS">Rio Grande do Sul (RS)</option>
                          <option value="RO">Rondônia (RO)</option>
                          <option value="RR">Roraima (RR)</option>
                          <option value="SC">Santa Catarina (SC)</option>
                          <option value="SE">Sergipe (SE)</option>
                          <option value="TO">Tocantins (TO)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Descricao field */}
                  <div className="text-left pt-2">
                    <label className="block text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                      Descrição do Serviço de Climatização ou falha percebida *
                    </label>
                    <textarea
                      required
                      rows={3}
                      name="descricao"
                      placeholder="Descreva minuciosamente a falha, ruídos, falta de resfriamento ou o serviço preventivo que necessita..."
                      value={assistanceForm.descricao}
                      onChange={handleAssistanceChange}
                      className="w-full bg-white border border-sky-200 hover:border-sky-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 rounded-xl px-4 py-2.5 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400 resize-none font-sans font-normal"
                    />
                  </div>

                  <button
                    disabled={isSubmittingAssistance}
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-600 via-cyan-500 to-blue-600 hover:opacity-95 disabled:bg-slate-250 disabled:text-slate-400 text-white font-sans font-bold text-sm py-4 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmittingAssistance ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Registrando no CRM...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-white" />
                        Enviar Solicitação ao CRM
                      </>
                    )}
                  </button>
                </form>
              )
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
