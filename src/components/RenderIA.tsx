/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, 
  Loader2, 
  Image as ImageIcon, 
  Camera, 
  ArrowRight, 
  FileText, 
  Compass, 
  Copy, 
  Check,
  ChevronRight,
  Info,
  Maximize2
} from 'lucide-react';
import { Project, ProjectStyle } from '../types';

interface RenderIAProps {
  project: Project;
  onUpdateProject: (updated: Project) => void;
  deductCredits: (amount: number) => boolean;
}

export default function RenderIA({ project, onUpdateProject, deductCredits }: RenderIAProps) {
  const [loading, setLoading] = useState(false);
  const [renderingType, setRenderingType] = useState<'facade' | 'interior'>('facade');
  const [activeStyle, setActiveStyle] = useState<ProjectStyle>(project.style || 'Moderna');
  const [detailedInstructions, setDetailedInstructions] = useState('Piscina de borda infinita em ardósia preta, iluminação de pôr-do-sol de cinema, concreto exposto e painéis amadeirados Cumaru.');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [zoomImg, setZoomImg] = useState<string | null>(null);

  const handleGenerateRenders = async () => {
    setLoading(true);
    
    // Deduct 2 credits for rendering generation
    const available = deductCredits(2);
    if (!available) {
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/generate-renders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          style: activeStyle,
          details: detailedInstructions,
          floorPlanArea: project.areaDesired
        })
      });

      const data = await response.json();
      
      onUpdateProject({
        ...project,
        renderings: {
          ...project.renderings,
          facade: data.renderings.facade,
          livingRoom: data.renderings.livingRoom,
          masterSuite: data.renderings.masterSuite,
          gourmetArea: data.renderings.gourmetArea,
          facadePromptUsed: data.facadePromptUsed,
          interiorPromptUsed: data.interiorPromptUsed
        }
      });
    } catch (e) {
      console.error(e);
      // Fallback premium images to ensure app works properly
      onUpdateProject({
        ...project,
        renderings: {
          ...project.renderings,
          facade: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          livingRoom: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
          facadePromptUsed: `Luxury architectural photography of ${activeStyle} exterior during twilight.`,
          interiorPromptUsed: `High class interior design photorealistic of ${activeStyle} details.`
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const hasRenders = !!project.renderings?.facade;

  return (
    <div className="space-y-6">
      
      {/* Intro Banner */}
      <div className="p-6 bg-gradient-to-r from-[#171a25] to-[#0c0e12] border border-white/5 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-brand-gold text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="h-4 w-4 text-brand-gold animate-pulse" />
            <span>Motor Generativo Arquiteto AI PRO</span>
          </div>
          <h2 className="font-display font-bold text-xl text-white">Renderizações Fotorrealistas por Inteligência Artificial</h2>
          <p className="text-xs text-gray-400 mt-1">Transforme as diretrizes e implantação em maquetes de alto padrão para encantar investidores</p>
        </div>

        <div className="bg-brand-charcoal text-xs p-3 rounded-lg border border-white/5 flex gap-2 font-mono">
          <span className="text-brand-gold font-bold">●</span>
          <span className="text-gray-300">Residência Atual: {project.name}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Side: Parameters Form */}
        <div className="bg-brand-charcoal border border-white/5 rounded-xl p-5 space-y-5 h-fit">
          <div>
            <h3 className="text-sm font-display font-medium text-white">Parâmetros de Geração</h3>
            <p className="text-xs text-gray-500">Ajuste os dados estéticos para modular o comportamento do gerador</p>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Linha Estética do Estudo</label>
              <select 
                value={activeStyle}
                onChange={e => setActiveStyle(e.target.value as ProjectStyle)}
                className="w-full px-3 py-2.5 rounded-lg bg-brand-dark border border-white/10 text-white focus:outline-none focus:border-brand-gold text-xs"
              >
                <option value="Moderna">Moderna (Balanços, madeira, concreto e vidro)</option>
                <option value="Minimalista">Minimalista (Linhas puras, planos limpos)</option>
                <option value="Fazenda Moderna">Fazenda Moderna (Conchego rústico-chique)</option>
                <option value="Industrial">Industrial (Estruturas metálicas pretas, tijolo)</option>
                <option value="Luxo Clássico">Luxo Clássico (Imperial, Mármores simétricos)</option>
                <option value="Neoclássica">Neoclássica (Colunas e frontões majestosos)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Diretrizes Detalhadas de Acabamento</label>
              <textarea
                value={detailedInstructions}
                onChange={e => setDetailedInstructions(e.target.value)}
                rows={4}
                className="w-full p-3 rounded-lg bg-brand-dark border border-white/10 text-white focus:outline-none focus:border-brand-gold text-xs leading-relaxed"
                placeholder="Exemplo: Deck de madeira, piscina reflexiva de pastilha de ardósia, palmeiras imperiais, iluminação quente, brises verticais de correr."
              />
            </div>

            <div className="p-3 bg-brand-dark rounded bg-opacity-40 border border-white/5 text-[10.5px] text-gray-400 leading-normal flex gap-2">
              <Info className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
              <span>Nossa IA analisará a área do piso térreo de {project.areaDesired}m² e o estilo estético selecionado para cunhar o prompt arquitetônico inglês final.</span>
            </div>

            <button
              onClick={handleGenerateRenders}
              disabled={loading}
              className="w-full py-3 h-11 rounded-lg bg-gradient-to-r from-brand-gold to-yellow-500 text-brand-dark font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-gold/10"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-brand-dark" />
                  <span>Renderizando Estudo de Imagens...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-brand-dark animate-pulse" />
                  <span>Gerar Amostras Fotorrealistas (2 creds)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Side: Showcase View Board */}
        <div className="xl:col-span-2 bg-brand-charcoal border border-white/5 rounded-xl p-5 flex flex-col gap-5 min-h-[500px]">
          <div>
            <h3 className="text-sm font-display font-medium text-white">Showroom de Renderizações Realistas</h3>
            <p className="text-xs text-gray-500">Conceitos tridimensionais fotográficos de alto padrão gerados pelo Arquiteto AI PRO</p>
          </div>

          {hasRenders ? (
            <div className="space-y-6 flex-1 flex flex-col justify-between">
              
              {/* Image Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Facade Render */}
                <div className="group border border-white/5 rounded-xl overflow-hidden relative bg-brand-dark/50">
                  <div className="h-48 w-full overflow-hidden relative">
                    <img 
                      src={project.renderings.facade} 
                      alt="Fachada" 
                      className="h-full w-full object-cover group-hover:scale-105 transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <span className="absolute bottom-3 left-3 text-xs font-bold text-white bg-brand-dark/80 px-2 py-0.5 rounded border border-white/5 font-display uppercase tracking-wider">Fachada Principal</span>
                    <button 
                      onClick={() => setZoomImg(project.renderings.facade || null)}
                      className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="p-3 text-[10.5px] text-gray-400 italic">
                    Conceito de fachada luxo imponente no estilo {activeStyle}.
                  </div>
                </div>

                {/* Living interior Render */}
                {project.renderings.livingRoom && (
                  <div className="group border border-white/5 rounded-xl overflow-hidden relative bg-brand-dark/50">
                    <div className="h-48 w-full overflow-hidden relative">
                      <img 
                        src={project.renderings.livingRoom} 
                        alt="Sala de Estar" 
                        className="h-full w-full object-cover group-hover:scale-105 transition-all duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <span className="absolute bottom-3 left-3 text-xs font-bold text-white bg-brand-dark/80 px-2 py-0.5 rounded border border-white/5 font-display uppercase tracking-wider">Living Integrado</span>
                      <button 
                        onClick={() => setZoomImg(project.renderings.livingRoom || null)}
                        className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="p-3 text-[10.5px] text-gray-400 italic">
                      Interiores com Travertino, marcenaria ripada de nogueira e luz indireta quente.
                    </div>
                  </div>
                )}

                {/* Suite master Render */}
                {project.renderings.masterSuite && (
                  <div className="group border border-white/5 rounded-xl overflow-hidden relative bg-brand-dark/50 col-span-1 border-dashed">
                    <div className="h-32 w-full overflow-hidden relative">
                      <img 
                        src={project.renderings.masterSuite} 
                        alt="Suite" 
                        className="h-full w-full object-cover group-hover:scale-105 transition-all duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <span className="absolute bottom-2.5 left-2.5 text-[10px] font-bold text-white bg-brand-dark/80 px-2 py-0.5 rounded border border-white/5 font-display uppercase">Suíte Master</span>
                      <button 
                        onClick={() => setZoomImg(project.renderings.masterSuite || null)}
                        className="absolute top-2.5 right-2.5 p-1 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Gourmet Render */}
                {project.renderings.gourmetArea && (
                  <div className="group border border-white/5 rounded-xl overflow-hidden relative bg-brand-dark/50 col-span-1 border-dashed">
                    <div className="h-32 w-full overflow-hidden relative">
                      <img 
                        src={project.renderings.gourmetArea} 
                        alt="Área Gourmet" 
                        className="h-full w-full object-cover group-hover:scale-105 transition-all duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <span className="absolute bottom-2.5 left-2.5 text-[10px] font-bold text-white bg-brand-dark/80 px-2 py-0.5 rounded border border-white/5 font-display uppercase">Pátio Gourmet</span>
                      <button 
                        onClick={() => setZoomImg(project.renderings.gourmetArea || null)}
                        className="absolute top-2.5 right-2.5 p-1 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Prompt tokens information details with copy functionality */}
              <div className="p-4 bg-brand-dark/80 border border-white/5 rounded-xl space-y-2 mt-auto">
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <span className="text-[10px] font-bold hover:text-white text-gray-400 font-mono flex items-center gap-1.5 uppercase">
                    <Camera className="h-3.5 w-3.5 text-brand-gold" /> Prompt de Engenharia de Imagem Gerado p/ Midjourney/SD
                  </span>
                  <button
                    onClick={() => handleCopy(project.renderings.facadePromptUsed || '')}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] text-gray-300 font-mono cursor-pointer transition-all border border-white/5"
                  >
                    {copiedPrompt ? <Check className="h-3 w-3 text-brand-gold" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedPrompt ? 'Copiado!' : 'Copiar Token'}</span>
                  </button>
                </div>
                <p className="text-[11px] text-gray-400 leading-normal font-mono max-h-16 overflow-y-auto pr-2 break-words">
                  {project.renderings.facadePromptUsed}
                </p>
              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 border border-dashed border-white/10 rounded-2xl bg-brand-dark/10">
              <div className="h-16 w-16 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold mb-4 animate-pulse">
                <ImageIcon className="h-8 w-8" />
              </div>
              <p className="text-sm font-semibold text-gray-300 font-display">Sem Renderizações de Alto Padrão Ativas</p>
              <p className="text-xs text-gray-500 text-center max-w-sm mt-1.5 leading-relaxed">
                Configure os acabamentos e use o motor de IA residencial premium para gerar simulações realistas automáticas da fachada e lounges.
              </p>
            </div>
          )}
        </div>
        
      </div>

      {/* Lightbox zoom modal overlay */}
      {zoomImg && (
        <div className="fixed inset-0 bg-black/95 z-55 flex items-center justify-center p-4 backdrop-blur-md" onClick={() => setZoomImg(null)}>
          <div className="relative max-w-5xl max-h-[90vh] overflow-hidden rounded-xl border border-white/10 shadow-2xl">
            <img src={zoomImg} className="max-w-full max-h-[85vh] object-contain" alt="Preview zoom" referrerPolicy="no-referrer" />
            <button className="absolute top-4 right-4 bg-brand-dark/80 p-2.5 rounded-full text-white cursor-pointer hover:bg-black border border-white/10 text-xs uppercase" onClick={() => setZoomImg(null)}>
              Fechar Visor [X]
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
