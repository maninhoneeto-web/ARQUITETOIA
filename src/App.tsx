/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Sparkles, 
  MapPin, 
  Compass, 
  Calendar, 
  Plus, 
  ArrowRight, 
  LayoutDashboard, 
  Layers, 
  FileText, 
  DollarSign, 
  ArrowUpRight,
  Info,
  ChevronRight,
  ExternalLink,
  Smartphone
} from 'lucide-react';

import { Client, Project, CreditStats, ProjectStyle } from './types';
import Sidebar from './components/Sidebar';
import FloorPlanEditor from './components/FloorPlanEditor';
import Viewer3D from './components/Viewer3D';
import RenderIA from './components/RenderIA';
import PremiumPDF from './components/PremiumPDF';
import FinancialDashboard from './components/FinancialDashboard';
import ClientManager from './components/ClientManager';
import ProjectWizard from './components/ProjectWizard';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showWizard, setShowWizard] = useState(false);
  const [credits, setCredits] = useState(125);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  // Pre-seed elite CRM Clients
  const [clients, setClients] = useState<Client[]>([
    {
      id: 'cli-1',
      name: 'Dr. Roberto Marinho Neto',
      email: 'marinho.neto@globo.com',
      phone: '(11) 98011-2030',
      company: 'Marinho Incorporações Luxo',
      avatar: 'RM',
      createdAt: '10/05/2026'
    },
    {
      id: 'cli-2',
      name: 'Helena Fragoso Villela',
      email: 'helena@fragoso.design',
      phone: '(11) 99342-1200',
      company: 'Fragoso Co-Living',
      avatar: 'HF',
      createdAt: '22/05/2026'
    }
  ]);

  // Pre-seed state-of-the-art masterpiece ready for 2D/3D interaction on first click
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 'proj-serena',
      clientId: 'cli-1',
      name: 'Villa Serena Jardim Europa',
      style: 'Moderna',
      areaDesired: 450,
      lotWidth: 16,
      lotLength: 32,
      status: 'Renderização',
      roomsCount: 5,
      suitesCount: 4,
      hasGarage: true,
      hasPool: true,
      hasGourmet: true,
      createdAt: '12/05/2026',
      terrainPhotos: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80'
      ],
      terrainAnalysis: {
        declivity: 'Nulo/Plano',
        sunExposure: 'Face Norte (Sol Pleno à Tarde)',
        ventilationPattern: 'Ventilação Cruzada Dinâmica do quadrante SE para NW',
        usableAreaRatio: 0.85,
        textReport: `### Relatório Técnico de Implantação - Arquiteto AI PRO

**1. Diagnóstico do Lote (16x32m — 512m²)**
*   **Topografia:** Terreno caracterizado como **Plano**. Apresenta excelente facilidade de terraplanagem, demandando cortes mínimos e muros de contenção pontuais, ideal para valorizar fachadas imponentes com linhas retas e vãos livres de até 8 metros.
*   **Orientação Solar:** O lote possui melhor aproveitamento solar posicionando a face íntima (Suítes e Home Theater) voltada para o Leste, garantindo sol da manhã e conforto térmico. A área de lazer (Piscina de borda infinita e Espaço Gourmet Integrado) deve receber a incidência Oeste/Norte, para máxima permanência solar no período da tarde.

**2. Setorização Residencial de Alto Padrão**
*   **Pavimento Térreo (Social & Lazer):** Conceito de integração total. Foyer majestoso com pé-direito duplo de 6 metros, lavabo com cuba esculpida em mármore Nero Marquina, suíte de hóspedes/home office reversível, living com 3 ambientes integrado ao deck através de esquadrias minimalistas embutidas no piso. Garage box isolada para 3 veículos luxuosos.
*   **Pavimento Superior (Íntimo):** Suíte Máster com closet Senior & Closet Master, sala de banho com spa de hidromassagem e banheira de imersão. Outras suítes integradas por varandas cobertas com muxarabis de alumínio padrão amadeirado.
*   **Subsolo/Fundos (Lazer & Gourmet):** Espaço Gourmet climatizado integrado a adega de vinhos subterrânea, piscina com prainha, sauna úmida e deck em madeira cumaru.`
      },
      // Pristine pre-seeded walls matching high class layout
      walls: [
        { id: 'w1', x1: 10, y1: 10, x2: 90, y2: 10, thickness: 4 },
        { id: 'w2', x1: 90, y1: 10, x2: 90, y2: 90, thickness: 4 },
        { id: 'w3', x1: 90, y1: 90, x2: 10, y2: 90, thickness: 4 },
        { id: 'w4', x1: 10, y1: 90, x2: 10, y2: 10, thickness: 4 },
        { id: 'w5', x1: 10, y1: 50, x2: 90, y2: 50, thickness: 3 }
      ],
      rooms: [
        { id: 'r1', name: 'Suíte Master Sênior', type: 'suite', x: 12, y: 15, width: 35, height: 30, color: 'rgba(197, 168, 128, 0.25)' },
        { id: 'r2', name: 'Home Living Integrado', type: 'living', x: 52, y: 15, width: 35, height: 30, color: 'rgba(139, 92, 246, 0.15)' },
        { id: 'r3', name: 'Espaço gourmet Churrasq.', type: 'gourmet', x: 12, y: 55, width: 38, height: 30, color: 'rgba(239, 68, 68, 0.15)' },
        { id: 'r4', name: 'Piscina de Borda Infinita', type: 'pool', x: 55, y: 55, width: 32, height: 30, color: 'rgba(59, 130, 246, 0.25)' }
      ],
      items: [
        { id: 'item-d1', type: 'door', x: 12, y: 30, rotation: 0, label: 'Porta Pivotante Cumaru', category: 'architectural' },
        { id: 'item-w1', type: 'window', x: 30, y: 10, rotation: 180, label: 'Pele de Vidro Reynaers', category: 'architectural' },
        { id: 'item-sf1', type: 'sofa', x: 68, y: 22, rotation: 90, label: 'Sofá Minotti Design', category: 'furniture' },
        { id: 'item-bd1', type: 'bed', x: 22, y: 22, rotation: 180, label: 'Cama King Size', category: 'furniture' },
        { id: 'item-car1', type: 'car', x: 75, y: 12, rotation: 0, label: 'Porsche Boxster', category: 'furniture' },
        { id: 'item-outlet1', type: 'outlet', x: 15, y: 15, rotation: 0, label: 'Tomada Smart', category: 'electrical' },
        { id: 'item-light1', type: 'light', x: 70, y: 15, rotation: 0, label: 'Rasgo LED', category: 'electrical' },
        { id: 'item-tap1', type: 'tap', x: 25, y: 65, rotation: 0, label: 'Misturador Dourado Gold', category: 'plumbing' }
      ],
      renderings: {
        facade: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        livingRoom: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
        masterSuite: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
        gourmetArea: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1200&q=80',
        facadePromptUsed: 'Luxury architectural photography of a Modern luxury residential villa during dusk, massive glass facade, timber-clad soffits, exposed white concrete slabs, wet-deck black slate pool in front, 8k resolution, cinematic lighting, photorealistic.',
        interiorPromptUsed: 'Architectural digest style high-end interior photography of a wide-open living room, premium Italian Minotti furniture, white marble countertops, floor-to-ceiling panoramic sliding glass doors opening to a forest deck.'
      },
      budget: {
        items: [
          { category: 'Fundação, Pilares & Estrutura', description: 'Vigas em balanço de concreto protendido e fundação profunda reforçada', rate: 1800, quantity: 285, unit: 'm²', total: 513000 },
          { category: 'Alvenaria de Vedação & Vidros', description: 'Esquadrias autoportantes acústicas espessura premium com gás argônio', rate: 2100, quantity: 285, unit: 'm²', total: 598500 },
          { category: 'Acabamentos Nobres (Piso Travertino)', description: 'Piso em mármore Travertino Romano paginado nas salas e banheiros', rate: 3200, quantity: 285, unit: 'm²', total: 912000 },
          { category: 'Instalações Elétricas Inteligentes', description: 'Dutos blindados e automação integral Creston/Alexa integrados por zoneamento', rate: 1200, quantity: 285, unit: 'm²', total: 342000 },
          { category: 'Instalações Hidráulicas pressurizadas', description: 'Boilers solares, pressurizadores industriais modernos e canos silenciosos', rate: 1100, quantity: 285, unit: 'm²', total: 313500 },
          { category: 'Paisagismo Tridimensional', description: 'Jardins planejados com flora tropical adulta de grande porte', rate: 450, quantity: 285, unit: 'm²', total: 128250 }
        ],
        totalCost: 2807250,
        materialStandard: 'Ultra Luxury'
      }
    }
  ]);

  // Track operational billing credits spent ledger
  const [creditHistory, setCreditHistory] = useState<CreditStats['history']>([
    { action: 'Estudo Viabilidade do Terreno', cost: 5, date: '12/05/2026', projectName: 'Villa Serena Jardim Europa' },
    { action: 'Geração Concepção de Fachada', cost: 2, date: '12/05/2026', projectName: 'Villa Serena Jardim Europa' }
  ]);

  const handleAddClient = (newClient: Client) => {
    setClients(prev => [newClient, ...prev]);
  };

  const handleRemoveClient = (id: string) => {
    setClients(prev => prev.filter(c => c.id !== id));
  };

  const activeProject = projects[activeProjectIdx] || projects[0];

  const handleDeductCredits = (amount: number): boolean => {
    if (credits < amount) {
      alert(`⚠️ Saldo de créditos insuficiente! Você possui ${credits} créditos porem essa ação demanda ${amount}. Recarregue na aba Saúde & Créditos.`);
      return false;
    }
    setCredits(prev => prev - amount);
    return true;
  };

  const handleAddCredits = (amount: number) => {
    setCredits(prev => prev + amount);
    // Append to billing ledger
    const newRecord = {
      action: 'Adição de Créditos (Pacote)',
      cost: -amount, // Negative for tracking acquisition
      date: new Date().toLocaleDateString('pt-BR'),
      projectName: 'Créditos Avulsos SaaS'
    };
    setCreditHistory(prev => [newRecord as any, ...prev]);
  };

  const handleSaveNewProject = (newProj: Project) => {
    setProjects(prev => [newProj, ...prev]);
    // Log in ledger
    const newRecord = {
      action: 'Implatação de Lote IA',
      cost: 5,
      date: new Date().toLocaleDateString('pt-BR'),
      projectName: newProj.name
    };
    setCreditHistory(prev => [newRecord, ...prev]);
    setActiveProjectIdx(0); // auto select new project
    setShowWizard(false);
    setActiveTab('editor'); // move directly to interactive drawing board!
  };

  const handleUpdateActiveProject = (updated: Project) => {
    const updatedList = projects.map((proj, idx) => {
      if (idx === activeProjectIdx) return updated;
      return proj;
    });
    setProjects(updatedList);
  };

  // Safe checks for health endpoints on system initialization
  useEffect(() => {
    const pingServer = async () => {
      try {
        const res = await fetch('/api/health');
        const data = await res.json();
        console.log('📡 Connected to Arquiteto AI PRO Express: ', data);
      } catch (e) {
        console.warn('⚠️ Server-side API is starting or unreachable. Running local state engines.');
      }
    };
    pingServer();
  }, []);

  return (
    <div className="min-h-screen bg-[#08090b] text-[#f3f4f6] flex flex-col md:flex-row antialiased select-none">
      
      {/* Structural collapsable Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        credits={credits} 
      />

      {/* Main Workspace Frame */}
      <main className="flex-1 p-4 md:p-8 space-y-6 overflow-x-hidden md:max-h-screen md:overflow-y-auto">
        
        {/* Top bar indicators */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase">SaaS Panel / Escritório</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] font-mono text-emerald-400">Servidores do Motor Ativados</span>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <h2 className="font-display font-medium text-lg text-white">Prancheta Corporativa</h2>
              
              <div className="flex items-center gap-2 bg-brand-charcoal border border-white/5 px-3 py-1 rounded-lg">
                <span className="text-[10.5px] text-gray-500">Estudo Foco:</span>
                <select 
                  value={activeProjectIdx}
                  onChange={e => setActiveProjectIdx(Number(e.target.value))}
                  className="bg-transparent text-xs text-brand-gold font-display font-bold outline-none cursor-pointer"
                >
                  {projects.map((proj, idx) => (
                    <option key={proj.id} value={idx} className="bg-brand-charcoal text-white">{proj.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => setShowWizard(true)}
              className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-brand-gold to-amber-500 text-brand-dark font-display font-bold text-xs rounded-xl hover:bg-brand-gold-dark transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-gold/10"
            >
              <Plus className="h-4 w-4 stroke-[3px]" />
              <span>Novo Projeto (IA)</span>
            </button>
          </div>
        </header>

        {/* Core dynamic body switches according to the selections on Sidebar */}
        <div className="transition-all duration-300">
          
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Premium Hero greeting */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-dark to-brand-charcoal border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                
                {/* Visual compass rose vector watermark background */}
                <div className="absolute top-0 right-0 h-48 w-48 text-brand-gold/5 pointer-events-none translate-x-12 -translate-y-12">
                  <Compass className="h-full w-full" />
                </div>

                <div className="space-y-2 text-center md:text-left z-10 max-w-xl">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-brand-gold/10 border border-brand-gold/20 text-[10px] text-brand-gold font-bold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3 animate-spin" /> Estúdio de Concepção Autônomo
                  </div>
                  <h1 className="font-display font-extrabold text-2xl tracking-tight text-white leading-tight">
                    Transforme Fotos do Terreno do Seu Cliente em Projetos Imobiliários de Luxo
                  </h1>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">
                    O Arquiteto AI PRO gera plantas baixas parametrizadas, estudos de insolação ambiental, renders dinâmicos fotorrealistas e documentos descritivos prontos para assinatura e fechamento de contrato em minutos.
                  </p>
                </div>

                <button
                  onClick={() => setShowWizard(true)}
                  className="px-6 py-2.5 rounded-xl bg-brand-gold h-10 text-brand-dark font-display font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:bg-brand-gold-dark text-center"
                >
                  <span>Iniciar Estudo do Lote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* General SaaS parameters indicators */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-brand-charcoal border border-white/5 p-4.5 rounded-xl text-left">
                  <span className="text-[10px] text-gray-500 uppercase font-mono block mb-1">Projetos Ativos</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold font-mono text-white">{projects.length}</span>
                    <span className="text-[10px] text-brand-gold">estudos</span>
                  </div>
                </div>

                <div className="bg-brand-charcoal border border-white/5 p-4.5 rounded-xl text-left">
                  <span className="text-[10px] text-gray-500 uppercase font-mono block mb-1">Clientes CRM</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold font-mono text-white">{clients.length}</span>
                    <span className="text-[10px] text-brand-gold">proponentes</span>
                  </div>
                </div>

                <div className="bg-brand-charcoal border border-white/5 p-4.5 rounded-xl text-left">
                  <span className="text-[10px] text-gray-500 uppercase font-mono block mb-1">Créditos de IA</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold font-mono text-brand-gold">{credits}</span>
                    <span className="text-[10px] text-gray-400">cota</span>
                  </div>
                </div>

                <div className="bg-brand-charcoal border border-white/5 p-4.5 rounded-xl text-left">
                  <span className="text-[10px] text-gray-500 uppercase font-mono block mb-1">Valor do Estágio Atual</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs text-emerald-400 font-bold">R$</span>
                    <span className="text-2xl font-bold font-mono text-emerald-400">{(projects.reduce((acc, p) => acc + (p.budget?.totalCost || 0), 0) / 1000000).toFixed(1)}M</span>
                  </div>
                </div>
              </div>

              {/* Display recent loaded details & direct action buttons */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                
                {/* Interactive study brief panel */}
                <div className="xl:col-span-2 bg-brand-charcoal border border-white/5 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <h3 className="text-sm font-display font-medium text-white">Estudo de Viabilidade Atual</h3>
                    <span className="text-[10px] font-mono bg-brand-gold/15 text-brand-gold py-0.5 px-2 rounded-full uppercase font-bold tracking-wider">{activeProject.style}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-3.5 bg-brand-dark/40 border border-white/5 rounded-lg">
                      <span className="text-[10px] text-gray-500 font-mono block uppercase">Dimensões Lote</span>
                      <span className="text-white font-bold block text-sm mt-1">{activeProject.lotWidth}m x {activeProject.lotLength}m</span>
                      <span className="text-[10px] text-gray-400 font-mono">({activeProject.lotWidth * activeProject.lotLength} m²)</span>
                    </div>

                    <div className="p-3.5 bg-brand-dark/40 border border-white/5 rounded-lg">
                      <span className="text-[10px] text-gray-500 font-mono block uppercase">Status Concepção</span>
                      <span className="text-brand-gold font-bold block text-sm mt-1">{activeProject.status}</span>
                      <span className="text-[10px] text-gray-400">Etapa do Pipeline</span>
                    </div>

                    <div className="p-3.5 bg-brand-dark/40 border border-white/5 rounded-lg">
                      <span className="text-[10px] text-gray-500 font-mono block uppercase">Estimativa Global Obra</span>
                      <span className="text-yellow-400 font-bold block text-sm mt-1">R$ {(activeProject.budget?.totalCost || 0).toLocaleString('pt-BR')}</span>
                      <span className="text-[10px] text-gray-400">Padrão Triple A</span>
                    </div>
                  </div>

                  <div className="p-4 bg-brand-dark/30 border border-white/5 rounded-lg space-y-2">
                    <span className="text-xs text-gray-400 font-bold uppercase block tracking-wider">Breve Análise de Orientação Solar e Implatação</span>
                    <p className="text-xs text-gray-300 leading-relaxed font-light line-clamp-4 whitespace-pre-line">
                      {activeProject.terrainAnalysis?.textReport ? activeProject.terrainAnalysis.textReport.replace(/\*\*/g, '').replace(/\*/g, '') : "Aguardando análise do lote..."}
                    </p>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button 
                      onClick={() => setActiveTab('editor')}
                      className="px-4 py-2 bg-brand-dark hover:bg-white/5 border border-white/10 text-xs font-bold text-gray-200 rounded transition-all cursor-pointer"
                    >
                      Editar Planta Humana
                    </button>
                    <button 
                      onClick={() => setActiveTab('render-ia')}
                      className="px-4 py-2 bg-brand-dark hover:bg-white/5 border border-white/10 text-xs font-bold text-brand-gold rounded transition-all cursor-pointer"
                    >
                      Acessar Renders IA
                    </button>
                  </div>
                </div>

                {/* Right Panel: Pipeline indicators */}
                <div className="bg-brand-charcoal border border-white/5 rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-display font-medium text-white pb-3 border-b border-white/5">Workflow do Sistema</h4>
                    
                    <div className="mt-4 space-y-4 relative">
                      <div className="absolute left-[11px] top-1 bottom-1 w-0.5 bg-white/5 z-0" />

                      <div className="flex gap-3 items-start relative z-10">
                        <div className="h-6 w-6 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center font-mono text-[10px] font-bold text-emerald-400 shrink-0">1</div>
                        <div>
                          <span className="text-xs font-bold text-white block">Triagem do Terreno</span>
                          <span className="text-[10px] text-gray-500 leading-relaxed block">Upload de fotos e coordenadas analisadas em segundos</span>
                        </div>
                      </div>

                      <div className="flex gap-3 items-start relative z-10">
                        <div className="h-6 w-6 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center font-mono text-[10px] font-bold text-emerald-400 shrink-0">2</div>
                        <div>
                          <span className="text-xs font-bold text-white block">Ajustes na Prancheta 2D</span>
                          <span className="text-[10px] text-gray-500 leading-relaxed block">Arrastar mobiliários, delimitar paredes de luxo e zoneamentos</span>
                        </div>
                      </div>

                      <div className="flex gap-3 items-start relative z-10">
                        <div className="h-6 w-6 rounded-full bg-brand-gold/20 border-2 border-brand-gold flex items-center justify-center font-mono text-[10px] font-bold text-brand-gold shrink-0">3</div>
                        <div>
                          <span className="text-xs font-bold text-white block">Renders Fotorrealistas IA</span>
                          <span className="text-[10px] text-gray-500 leading-relaxed block">Fachadas modernas e lounges gerados pelo motor generativo</span>
                        </div>
                      </div>

                      <div className="flex gap-3 items-start relative z-10">
                        <div className="h-6 w-6 rounded-full bg-brand-dark border-2 border-white/10 flex items-center justify-center font-mono text-[10px] font-bold text-gray-500 shrink-0">4</div>
                        <div>
                          <span className="text-xs font-medium text-gray-400 block">PDF Memorial Descritivo</span>
                          <span className="text-[10px] text-gray-500 leading-relaxed block">Apresentação A4 pronta para impressão e captação do cliente</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 mt-4 flex items-center gap-2.5 text-[10.5px] text-gray-500">
                    <Info className="h-4 w-4" />
                    <span>Selecione acima outros arquivos de estudo.</span>
                  </div>
                </div>

              </div>

            </div>
          )}

          {activeTab === 'clients' && (
            <ClientManager 
              clients={clients} 
              onAddClient={handleAddClient} 
              onRemoveClient={handleRemoveClient} 
            />
          )}

          {activeTab === 'editor' && (
            <div className="space-y-6">
              
              {/* Dual Layout tabs showing standard 2D editor or 3D viewport of coordinates */}
              <div className="p-4 bg-brand-dark/65 border border-white/5 rounded-xl flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="text-sm font-display font-medium text-white">Central de Prancheta Interativa</h2>
                  <p className="text-[11px] text-gray-400">Alternar entre rascunho de engenharia 2D ou visualização 3D de volumes</p>
                </div>

                <div className="flex bg-brand-charcoal p-1 rounded-lg border border-white/10">
                  <button 
                    onClick={() => setActiveTab('editor')}
                    className="px-4 py-1.5 rounded text-xs font-bold transition-all text-brand-gold bg-brand-gold/10"
                  >
                    Prancheta 2D de Engenharia
                  </button>
                  <button 
                    onClick={() => setActiveTab('viewer-3d')}
                    className="px-4 py-1.5 rounded text-xs font-bold text-gray-400 hover:text-white transition-all cursor-pointer"
                  >
                    Maquete de Volumes 3D
                  </button>
                </div>
              </div>

              <FloorPlanEditor 
                project={activeProject} 
                onUpdateProject={handleUpdateActiveProject}
                style={activeProject.style}
              />
            </div>
          )}

          {activeTab === 'viewer-3d' && (
            <div className="space-y-6">
              {/* Dual Layout tabs */}
              <div className="p-4 bg-brand-dark/65 border border-white/5 rounded-xl flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="text-sm font-display font-medium text-white">Central de Prancheta Interativa</h2>
                  <p className="text-[11px] text-gray-400">Alternar entre rascunho de engenharia 2D ou visualização 3D de volumes</p>
                </div>

                <div className="flex bg-brand-charcoal p-1 rounded-lg border border-white/10">
                  <button 
                    onClick={() => setActiveTab('editor')}
                    className="px-4 py-1.5 rounded text-xs font-bold text-gray-400 hover:text-white transition-all cursor-pointer"
                  >
                    Prancheta 2D de Engenharia
                  </button>
                  <button 
                    onClick={() => setActiveTab('viewer-3d')}
                    className="px-4 py-1.5 rounded text-xs font-bold text-brand-gold bg-brand-gold/10"
                  >
                    Maquete de Volumes 3D
                  </button>
                </div>
              </div>

              <Viewer3D project={activeProject} />
            </div>
          )}

          {activeTab === 'render-ia' && (
            <RenderIA 
              project={activeProject} 
              onUpdateProject={handleUpdateActiveProject}
              deductCredits={handleDeductCredits}
            />
          )}

          {activeTab === 'budget-pdf' && (
            <PremiumPDF 
              project={activeProject} 
              client={clients.find(c => c.id === activeProject.clientId)}
            />
          )}

          {activeTab === 'financial' && (
            <FinancialDashboard 
              credits={credits} 
              addCredits={handleAddCredits}
              creditHistory={creditHistory}
            />
          )}

        </div>
      </main>

      {/* Floating step-by-step wizard overlay */}
      {showWizard && (
        <ProjectWizard 
          clients={clients} 
          onClose={() => setShowWizard(false)}
          onSave={handleSaveNewProject}
          deductCredits={handleDeductCredits}
        />
      )}

    </div>
  );
}
