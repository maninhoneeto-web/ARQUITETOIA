/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  DollarSign, 
  Sparkles, 
  Receipt, 
  ArrowUpRight, 
  ShieldCheck, 
  Zap, 
  CreditCard,
  Gift,
  Check,
  Building,
  Activity
} from 'lucide-react';
import { CreditStats } from '../types';

interface FinancialDashboardProps {
  credits: number;
  addCredits: (amount: number) => void;
  creditHistory: CreditStats['history'];
}

export default function FinancialDashboard({ credits, addCredits, creditHistory }: FinancialDashboardProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const saasPlans = [
    { id: 'basic', name: 'Plano Feasibility (Básico)', price: 'R$ 389', period: 'mês', credits: 50, features: ['Até 5 Projetos Ativos', 'Análise de Implantação Básica', 'Editor de Plantas 2D', 'Planta Baixa PDF padrão'], cta: 'Fazer Assinatura', isBest: false },
    { id: 'pro', name: 'Plano Arquiteto Sênior (Pro)', price: 'R$ 890', period: 'mês', credits: 250, features: ['Projetos Ativos Ilimitados', 'IA Sênior com relatórios climáticos', 'Modelagem 3D Premium Integrada', 'Caderno de Renderização IA real', 'Exportação de DWG Mocks', 'WhatsApp Feasibility Link'], cta: 'Plano Ativo Licenciado', isBest: true },
    { id: 'builder', name: 'Plano Construtora (Premium)', price: 'R$ 2.450', period: 'mês', credits: 1000, features: ['Tudo do Plano Pro', 'Showroom Realidade Virtual 360°', 'API de exportação unificada', 'Suporte telefone engenheiros de plantão', 'Assinatura corporativa integrada'], cta: 'Upgrade para Corporate', isBest: false }
  ];

  const handleBuyCredits = (planId: string, amount: number) => {
    setLoadingPlan(planId);
    setTimeout(() => {
      addCredits(amount);
      setLoadingPlan(null);
      setSelectedPlan(planId);
      setTimeout(() => setSelectedPlan(null), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Banner */}
      <div className="p-6 bg-brand-charcoal border border-white/5 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] text-brand-gold font-bold uppercase tracking-wider block mb-1">MÉTRICAS FINANCEIRAS DO ASSINANTE</span>
          <h2 className="font-display font-medium text-lg text-white">Central de Créditos & Plano SaaS</h2>
          <p className="text-xs text-gray-400 mt-1">Monitore e adquira cotas de inteligência artificial de acordo com sua demanda comercial</p>
        </div>

        <div className="flex gap-4">
          <div className="p-3 bg-brand-dark px-4 rounded-lg border border-white/5 flex flex-col justify-center">
            <span className="text-[10px] text-gray-500 uppercase font-mono">Créditos de IA</span>
            <span className="text-xl font-bold font-mono text-brand-gold">{credits} disp.</span>
          </div>

          <div className="p-3 bg-brand-dark px-4 rounded-lg border border-white/5 flex flex-col justify-center">
            <span className="text-[10px] text-gray-500 uppercase font-mono">Economia Estimativa</span>
            <span className="text-xl font-bold font-mono text-emerald-400">92%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Pricing plans */}
        <div className="xl:col-span-2 space-y-6">
          <h3 className="text-sm font-display font-medium text-white flex items-center gap-1.5"><Zap className="h-4 w-4 text-brand-gold" /> Planos de Assinatura Disponíveis</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {saasPlans.map((plan, i) => (
              <div 
                key={plan.id}
                className={`p-5 rounded-xl border flex flex-col justify-between gap-5 relative overflow-hidden
                  ${plan.isBest 
                    ? 'border-brand-gold bg-brand-gold/5 shadow-lg shadow-brand-gold/5 ring-1 ring-brand-gold/20' 
                    : 'border-white/5 bg-brand-charcoal/60 hover:bg-brand-charcoal'
                  }
                `}
              >
                {plan.isBest && (
                  <div className="absolute top-3 right-3 bg-brand-gold text-brand-dark text-[8.5px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Recomendado
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <span className="text-[10.5px] font-display text-gray-400 block">{plan.name}</span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-xl font-bold font-mono text-white">{plan.price}</span>
                      <span className="text-[10px] text-gray-500">/{plan.period}</span>
                    </div>
                  </div>

                  <div className="p-2.5 bg-brand-dark/40 border border-white/5 rounded text-[10px] text-gray-300 font-mono flex items-center justify-between">
                    <span>Cota de Créditos Inclusa:</span>
                    <span className="text-brand-gold font-bold">+{plan.credits} IA</span>
                  </div>

                  <ul className="space-y-2 text-[10.5px] text-gray-400 leading-normal">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex gap-1.5 items-start">
                        <Check className="h-3.5 w-3.5 text-brand-gold shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleBuyCredits(plan.id, plan.credits)}
                  disabled={loadingPlan !== null}
                  className={`w-full py-2.5 h-10 rounded text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer
                    ${plan.isBest 
                      ? 'bg-brand-gold text-brand-dark hover:bg-brand-gold-dark' 
                      : 'bg-brand-dark hover:bg-white/5 border border-white/10 text-gray-300'
                    }
                  `}
                >
                  {loadingPlan === plan.id ? (
                    <span>Recarregando...</span>
                  ) : selectedPlan === plan.id ? (
                    <span className="flex items-center gap-1 text-emerald-400 font-bold">
                      <Check className="h-4 w-4" /> Licenciado!
                    </span>
                  ) : (
                    <span>{plan.cta}</span>
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Quick manual top-up packages */}
          <div className="p-4 bg-brand-charcoal/50 border border-brand-gold/15 rounded-xl border-dashed flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex gap-3 items-center">
              <div className="h-10 w-10 rounded-full bg-brand-gold/10 flex items-center justify-center border border-brand-gold/20">
                <Gift className="h-4 w-4 text-brand-gold" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-white uppercase">Recarga Rápida de Créditos (Avulso)</h4>
                <p className="text-[11px] text-gray-400">Excelente para projetos gigantescos que demandam renders ilimitados</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => handleBuyCredits('topup-30', 30)}
                className="px-3.5 py-1.5 bg-brand-dark hover:bg-white/5 border border-white/10 text-xs font-bold text-brand-gold rounded cursor-pointer transition-all"
              >
                +30 IA (R$ 89)
              </button>
              <button 
                onClick={() => handleBuyCredits('topup-100', 100)}
                className="px-3.5 py-1.5 bg-brand-dark hover:bg-white/5 border border-white/10 text-xs font-bold text-brand-gold rounded cursor-pointer transition-all"
              >
                +100 IA (R$ 249)
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Spent ledger history log */}
        <div className="bg-brand-charcoal border border-white/5 rounded-xl p-5 flex flex-col gap-4">
          <div>
            <h3 className="text-sm font-display font-medium text-white flex items-center gap-1.5">
              <Activity className="h-4 w-4 text-brand-gold" /> Ledger de Consumo
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">Histórico de ações processadas contra seus créditos de licenciamento</p>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto max-h-[380px] pr-1">
            {creditHistory.length === 0 ? (
              <div className="p-8 text-center text-xs text-gray-500 italic">No historical records on ledger yet.</div>
            ) : (
              creditHistory.map((item, idx) => (
                <div key={idx} className="p-3 bg-brand-dark/50 border border-white/5 rounded-lg flex justify-between items-center text-xs">
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-bold text-gray-300 truncate">{item.action}</p>
                    <p className="text-[9.5px] text-gray-500 font-mono truncate">{item.projectName} • {item.date}</p>
                  </div>
                  <div className="shrink-0 text-red-400 font-mono font-bold whitespace-nowrap bg-red-400/10 px-2 py-0.5 rounded">
                    -{item.cost} CR
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex items-center gap-2.5 mt-auto">
            <ShieldCheck className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
            <span className="text-[10px] text-emerald-400/90 leading-normal">
              Suas transações e recargas de créditos utilizam sandbox de ambiente de teste seguro certificado PCI-DSS.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
