/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { 
  FileText, 
  Printer, 
  Download, 
  MapPin, 
  Calendar, 
  User, 
  Building2, 
  DollarSign, 
  CheckSquare, 
  Layers,
  Sparkles,
  Info
} from 'lucide-react';
import { Project, Client } from '../types';

interface PremiumPDFProps {
  project: Project;
  client?: Client;
}

export default function PremiumPDF({ project, client }: PremiumPDFProps) {
  const printAreaRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    // Elegant browser native print triggers
    window.print();
  };

  const hasRenders = project.renderings && project.renderings.facade;

  const totalBudget = project.budget?.totalCost || 0;

  return (
    <div className="space-y-6">
      
      {/* Upper action control header */}
      <div className="p-4 bg-brand-charcoal border border-white/5 rounded-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-brand-gold/15 flex items-center justify-center">
            <FileText className="h-4 w-4 text-brand-gold" />
          </div>
          <div>
            <h3 className="text-sm font-display font-medium text-white">Relatório Técnico Memorial Descritivo</h3>
            <p className="text-xs text-gray-400">Pronto para exportação em PDF corporativo e impressão A4</p>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-brand-gold text-brand-dark hover:bg-brand-gold-dark text-xs font-bold rounded-lg transition-all flex items-center gap-2 cursor-pointer shadow shadow-brand-gold/5"
        >
          <Printer className="h-4 w-4" />
          <span>Imprimir ou Salvar PDF</span>
        </button>
      </div>

      <div className="p-3 bg-blue-500/5 border border-blue-500/10 rounded-lg text-xs text-gray-400 flex gap-2 max-w-xl">
        <Info className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
        <span>Instruções: Para salvar como PDF físico, na tela de impressão selecione "Salvar como PDF" no campo "Destino". O layout emite estilização invisível para ocultar menus secundários!</span>
      </div>

      {/* Corporate Letterhead and Presentation printable document canvas */}
      <div 
        ref={printAreaRef}
        className="bg-white text-gray-900 rounded-xl p-8 max-w-4xl mx-auto shadow-2xl border border-gray-200 print:border-none print:shadow-none print:p-0 font-sans print:bg-white print:text-black"
        id="printable-feasibility-study"
      >
        {/* Page 1 Cover / Header logo */}
        <div className="flex justify-between items-start border-b-2 border-brand-gold pb-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-lg bg-[#0d0e11] flex items-center justify-center border border-brand-gold text-brand-gold">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-widest text-slate-900 uppercase">
                ARQUITETO <span className="text-brand-gold">AI</span> PRO
              </span>
              <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Intelligent Architecture System</p>
            </div>
          </div>

          <div className="text-right text-[11px] text-gray-500 space-y-0.5 font-mono">
            <div>CÓDIGO: EX-PRO-{project.id?.toUpperCase()}</div>
            <div>DATA EMISSÃO: {project.createdAt || new Date().toLocaleDateString('pt-BR')}</div>
            <div>STATUS: VIABILIDADE SÉNIOR</div>
          </div>
        </div>

        {/* Big styled core Title */}
        <div className="text-center my-10 space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-gold-dark font-mono block">Relatório de Concepção e Viabilidade de Alto Padrão</span>
          <h1 className="text-3xl font-display font-extrabold text-slate-800 tracking-tight leading-tight uppercase">{project.name}</h1>
          <p className="text-sm text-gray-500 max-w-xl mx-auto leading-normal font-light">Estudo de implantação preliminar, volumetria tridimensional e memorial descritivo orçamentário desenvolvido de forma autônoma pela plataforma de Inteligência Artificial.</p>
        </div>

        {/* Section: Client & Lot characteristics CRM profiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-y border-gray-100 py-6 mb-8 text-xs">
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark border-b pb-1 font-mono">1. QUALIFICAÇÃO DO PROPONENTE</h4>
            <div className="grid grid-cols-3 gap-2">
              <span className="text-gray-500 font-semibold">Cliente:</span>
              <span className="col-span-2 text-slate-800 font-bold">{client?.name || 'Vitor Fernandes Neeto'}</span>
              
              <span className="text-gray-500 font-semibold">Documento:</span>
              <span className="col-span-2 text-slate-800">Especial Feasibility Client</span>

              <span className="text-gray-500 font-semibold">E-mail:</span>
              <span className="col-span-2 text-slate-800 font-mono">{client?.email || 'maninhoneeto@gmail.com'}</span>

              <span className="text-gray-500 font-semibold">Telefone:</span>
              <span className="col-span-2 text-slate-800">{client?.phone || '(11) 98765-4321'}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark border-b pb-1 font-mono">2. DIAGNÓSTICO DO LOTEAMENTO</h4>
            <div className="grid grid-cols-3 gap-1.5">
              <span className="text-gray-500 font-semibold">Testada Lote:</span>
              <span className="col-span-2 text-slate-800 font-bold">{project.lotWidth} metros</span>

              <span className="text-gray-500 font-semibold">Profundidade:</span>
              <span className="col-span-2 text-slate-800 font-bold">{project.lotLength} metros</span>

              <span className="text-gray-500 font-semibold">Área Lote:</span>
              <span className="col-span-2 text-slate-800 font-mono">{project.lotWidth * project.lotLength} m²</span>

              <span className="text-gray-500 font-semibold">Topografia:</span>
              <span className="col-span-2 text-slate-800">{project.terrainAnalysis?.declivity || 'Plano (0% d.)'}</span>

              <span className="text-gray-500 font-semibold">Sol Predom:</span>
              <span className="col-span-2 text-slate-800 text-amber-700 font-medium">{project.terrainAnalysis?.sunExposure || 'Face Norte'}</span>
            </div>
          </div>
        </div>

        {/* Section: Architectural AI Synthesis Text */}
        <div className="space-y-4 mb-8">
          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark border-b pb-1 font-mono">3. MEMORIAL DE IMPLANTAÇÃO DA IA ARQUITETÔNICA</h4>
          <div 
            className="text-xs text-slate-700 leading-relaxed font-light parsed-report-text whitespace-pre-line"
            style={{ fontFamily: 'system-ui, sans-serif' }}
          >
            {project.terrainAnalysis?.textReport ? (
              // Replace markdown indicators with standard text inside paper view
              project.terrainAnalysis.textReport.replace(/\*\*/g, '').replace(/\*/g, '•')
            ) : (
              `Estudo preliminar para concepção de lote de alto padrão. O recuo frontal adotado de 5,00m e recuo do solarium de 4,00m atende plenamente ao Plano Diretor de zoneamento urbano. Recomenda-se edificação multifuncional moderna.`
            )}
          </div>
        </div>

        {/* Section: Architectural Floor Plan Metrics */}
        {project.rooms && project.rooms.length > 0 && (
          <div className="space-y-4 mb-8">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark border-b pb-1 font-mono">4. GRADE E DIMENSÃO DE CÔMODOS RESIDENCIAIS</h4>
            <div className="overflow-hidden border border-gray-100 rounded-lg">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 font-mono text-[10.5px] uppercase font-bold text-gray-500">
                    <th className="p-3">Compartimento Habitável</th>
                    <th className="p-3">Categoria Técnica</th>
                    <th className="p-3 text-right">Largura m (Lote)</th>
                    <th className="p-3 text-right">Compr. m (Lote)</th>
                    <th className="p-3 text-right">Área Estimada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {project.rooms.map((r, i) => {
                    const wM = Math.round((r.width / 100) * project.lotWidth);
                    const hM = Math.round((r.height / 100) * project.lotLength);
                    return (
                      <tr key={i} className="text-slate-700 hover:bg-gray-50 text-[11.5px]">
                        <td className="p-3 font-semibold text-slate-800">{r.name}</td>
                        <td className="p-3 font-mono text-gray-500 uppercase text-[10px]">{r.type}</td>
                        <td className="p-3 text-right font-mono">{wM}m</td>
                        <td className="p-3 text-right font-mono">{hM}m</td>
                        <td className="p-3 text-right font-bold text-slate-900 font-mono">{wM * hM} m²</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Page Break for nice clean prints */}
        <div className="print:page-break-before mb-8" />

        {/* Section: Final detailed budget table */}
        {project.budget && (
          <div className="space-y-4 mb-8">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark border-b pb-1 font-mono">5. ESTIMATIVA ORÇAMENTÁRIA DE MATERIAIS DE LUXO</h4>
            <div className="overflow-hidden border border-gray-100 rounded-lg">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 font-mono text-[10.5px] uppercase font-bold text-gray-500">
                    <th className="p-3">Categoria de Acabamento</th>
                    <th className="p-3">Descrição Técnica Especificada</th>
                    <th className="p-3 text-right">Qtd</th>
                    <th className="p-3 text-right">Preço Un.</th>
                    <th className="p-3 text-right">Total Previsto</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {project.budget.items.map((it, idx) => (
                    <tr key={idx} className="text-slate-700 text-[11px]">
                      <td className="p-3 font-semibold text-slate-800">{it.category}</td>
                      <td className="p-3 text-gray-500 max-w-xs truncate" title={it.description}>{it.description}</td>
                      <td className="p-3 text-right font-mono whitespace-nowrap">{it.quantity} {it.unit}</td>
                      <td className="p-3 text-right font-mono">R$ {it.rate}</td>
                      <td className="p-3 text-right font-bold text-slate-900 font-mono">R$ {it.total.toLocaleString('pt-BR')}</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-900 text-white font-bold text-xs uppercase print:bg-black">
                    <td className="p-3 text-right" colSpan={4}>Custo Global Estimado Residencial:</td>
                    <td className="p-3 text-right font-mono text-sm tracking-wider text-brand-gold">R$ {totalBudget.toLocaleString('pt-BR')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Section: Architectural Renders */}
        {hasRenders && (
          <div className="space-y-4 mb-8 print:page-break-before">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold-dark border-b pb-1 font-mono font-bold">6. CADERNO DE IMAGENS CONCEITUAIS</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded-lg overflow-hidden p-2 bg-gray-50">
                <img src={project.renderings.facade} className="h-44 w-full object-cover rounded" alt="Fachada" referrerPolicy="no-referrer" />
                <span className="text-[10px] font-mono text-gray-500 mt-2 block text-center uppercase tracking-wide">Fachada Principal Solarium</span>
              </div>
              <div className="border border-gray-200 rounded-lg overflow-hidden p-2 bg-gray-50">
                <img src={project.renderings.livingRoom} className="h-44 w-full object-cover rounded" alt="Interiores" referrerPolicy="no-referrer" />
                <span className="text-[10px] font-mono text-gray-500 mt-2 block text-center uppercase tracking-wide">Living Social de Convivência</span>
              </div>
            </div>
          </div>
        )}

        {/* Signatures Agreement box */}
        <div className="mt-16 pt-8 border-t border-gray-200 grid grid-cols-2 gap-12 text-center text-xs">
          <div className="space-y-12">
            <div className="h-0.5 w-full bg-gray-300 mx-auto max-w-xs" />
            <div>
              <p className="font-bold text-slate-800">{client?.name || 'Vitor Fernandes Neeto'}</p>
              <p className="text-[10px] text-gray-400 font-mono">Proponente / Proprietário do Terreno</p>
            </div>
          </div>

          <div className="space-y-12">
            <div className="h-0.5 w-full bg-gray-300 mx-auto max-w-xs" />
            <div>
              <p className="font-bold text-brand-gold-dark font-display uppercase tracking-widest">ARQUITETO AI PRO</p>
              <p className="text-[10px] text-gray-400 font-mono">Registro Credencial nº BR-391.801-A9</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
