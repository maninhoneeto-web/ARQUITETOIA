/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Compass, 
  Layers, 
  Zap, 
  Droplet, 
  Armchair, 
  Grid, 
  Trash2, 
  RotateCw, 
  Plus, 
  Maximize2,
  Check, 
  Calculator, 
  Sparkles,
  Info,
  DollarSign
} from 'lucide-react';
import { Project, FloorPlanItem, Wall, RoomArea, GridLayer, ProjectStyle } from '../types';

interface FloorPlanEditorProps {
  project: Project;
  onUpdateProject: (updated: Project) => void;
  style: ProjectStyle;
}

export default function FloorPlanEditor({ project, onUpdateProject, style }: FloorPlanEditorProps) {
  const [activeLayer, setActiveLayer] = useState<GridLayer>('architectural');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [showBudgetTip, setShowBudgetTip] = useState(false);

  // Dragging states
  const [isDraggingItem, setIsDraggingItem] = useState(false);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [isDraggingRoom, setIsDraggingRoom] = useState(false);
  const [draggedRoomId, setDraggedRoomId] = useState<string | null>(null);
  
  // Coordinates offset trackers 
  const containerRef = useRef<HTMLDivElement>(null);

  // Available architectural and furniture elements to drop
  const elementTemplates = [
    { type: 'door', label: 'Porta Wood Pivot', icon: '🚪', scale: 1, category: 'architectural', desc: 'Porta Pivotante em Cumaru natural (2.8m de altura)' },
    { type: 'window', label: 'Vidro Reynaers', icon: '🪟', scale: 2, category: 'architectural', desc: 'Esquadrias de correr minimalistas de alta performance' },
    { type: 'outlet', label: 'Tomada Premium', icon: '🔌', scale: 1, category: 'electrical', desc: 'Série de tomadas niqueladas escovadas' },
    { type: 'light', label: 'Rasgo LED Cálido', icon: '💡', scale: 1.5, category: 'electrical', desc: 'Iluminação técnica embutida (temperatura 2700K)' },
    { type: 'tap', label: 'Misturador Lux', icon: '🚰', scale: 1, category: 'plumbing', desc: 'Misturador de monocomando Deca padrão Dourado Red Gold' },
    { type: 'drain', label: 'Grelha Linear Oculta', icon: '🚿', scale: 1, category: 'plumbing', desc: 'Ralo linear invisível embutido no piso' },
    { type: 'sofa', label: 'Sofá Minotti', icon: '🛋️', scale: 2.2, category: 'furniture', desc: 'Estofado de design italiano modulado em linho cru' },
    { type: 'bed', label: 'Cama King Size', icon: '🛏️', scale: 1.8, category: 'furniture', desc: 'Cama com cabeceira estofada em couro natural' },
    { type: 'car', label: 'Porsche Boxster', icon: '🚗', scale: 2, category: 'furniture', desc: 'Veículo teste esportivo de alta gama para gabarito de garagem' },
  ];

  const handleAddTemplate = (tpl: typeof elementTemplates[0]) => {
    const newItem: FloorPlanItem = {
      id: 'item-' + Math.random().toString(36).substr(2, 9),
      type: tpl.type,
      x: 45 + (Math.random() * 10 - 5), // place near center
      y: 45 + (Math.random() * 10 - 5),
      rotation: 0,
      label: tpl.label,
      category: tpl.category as GridLayer
    };

    const updatedItems = [...(project.items || []), newItem];
    onUpdateProject({
      ...project,
      items: updatedItems
    });
    setSelectedItemId(newItem.id);
  };

  const handleAddRoom = (type: RoomArea['type']) => {
    const rNames: Record<string, string> = {
      suite: 'Suíte Master',
      living: 'Home Living Gourmet',
      gourmet: 'Área Gourmet',
      pool: 'Piscina Raia Ol./Borda Inf.',
      bathroom: 'Sala de Banho',
      kitchen: 'Cozinha Climatizada',
      garage: 'Garage Box',
    };

    const rColors: Record<string, string> = {
      suite: 'rgba(197, 168, 128, 0.25)', // Goldish
      living: 'rgba(139, 92, 246, 0.15)', // Purple
      gourmet: 'rgba(239, 68, 68, 0.15)', // Reddish
      pool: 'rgba(59, 130, 246, 0.25)', // Blue pool water
      bathroom: 'rgba(16, 185, 129, 0.15)', // Teal
      kitchen: 'rgba(245, 158, 11, 0.15)', // Amber
      garage: 'rgba(107, 114, 128, 0.2)' // Slate
    };

    const newRoom: RoomArea = {
      id: 'room-' + Math.random().toString(36).substr(2, 9),
      name: rNames[type] || 'Espaço Custom',
      type,
      x: 20 + Math.random() * 20,
      y: 20 + Math.random() * 20,
      width: 25,
      height: 20,
      color: rColors[type] || 'rgba(255, 255, 255, 0.1)'
    };

    const updatedRooms = [...(project.rooms || []), newRoom];
    onUpdateProject({
      ...project,
      rooms: updatedRooms
    });
    setSelectedRoomId(newRoom.id);
  };

  // Drag and Drop helpers for precision vector coordination
  const handleMouseDownItem = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedItemId(id);
    setSelectedRoomId(null);
    setDraggedItemId(id);
    setIsDraggingItem(true);
  };

  const handleMouseDownRoom = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedRoomId(id);
    setSelectedItemId(null);
    setDraggedRoomId(id);
    setIsDraggingRoom(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    // Convert click client coordinates to relative parent percentage
    const rawX = ((e.clientX - rect.left) / rect.width) * 100;
    const rawY = ((e.clientY - rect.top) / rect.height) * 100;

    // Grid snapping resolution (1% increment steps)
    const snappedX = Math.round(rawX / 2.5) * 2.5;
    const snappedY = Math.round(rawY / 2.5) * 2.5;

    if (isDraggingItem && draggedItemId) {
      const updatedItems = (project.items || []).map(item => {
        if (item.id === draggedItemId) {
          return { ...item, x: Math.max(2, Math.min(98, snappedX)), y: Math.max(2, Math.min(98, snappedY)) };
        }
        return item;
      });
      onUpdateProject({ ...project, items: updatedItems });
    }

    if (isDraggingRoom && draggedRoomId) {
      const updatedRooms = (project.rooms || []).map(r => {
        if (r.id === draggedRoomId) {
          // Adjust room center dragging position perfectly
          return { 
            ...r, 
            x: Math.max(0, Math.min(100 - r.width, snappedX - r.width / 2)), 
            y: Math.max(0, Math.min(100 - r.height, snappedY - r.height / 2)) 
          };
        }
        return r;
      });
      onUpdateProject({ ...project, rooms: updatedRooms });
    }
  };

  const handleMouseUp = () => {
    setIsDraggingItem(false);
    setDraggedItemId(null);
    setIsDraggingRoom(false);
    setDraggedRoomId(null);
  };

  const handleDeleteSelectedItem = () => {
    if (selectedItemId) {
      const updatedItems = (project.items || []).filter(item => item.id !== selectedItemId);
      onUpdateProject({ ...project, items: updatedItems });
      setSelectedItemId(null);
    } else if (selectedRoomId) {
      const updatedRooms = (project.rooms || []).filter(r => r.id !== selectedRoomId);
      onUpdateProject({ ...project, rooms: updatedRooms });
      setSelectedRoomId(null);
    }
  };

  const handleRotateSelectedItem = () => {
    if (selectedItemId) {
      const updatedItems = (project.items || []).map(item => {
        if (item.id === selectedItemId) {
          return { ...item, rotation: (item.rotation + 45) % 360 };
        }
        return item;
      });
      onUpdateProject({ ...project, items: updatedItems });
    }
  };

  const handleResizeRoom = (dw: number, dh: number) => {
    if (selectedRoomId) {
      const updatedRooms = (project.rooms || []).map(r => {
        if (r.id === selectedRoomId) {
          const nw = Math.max(10, Math.min(60, r.width + dw));
          const nh = Math.max(10, Math.min(60, r.height + dh));
          return { ...r, width: nw, height: nh };
        }
        return r;
      });
      onUpdateProject({ ...project, rooms: updatedRooms });
    }
  };

  // Automatically compute built meters and material lists
  const computeFloorStatistics = () => {
    let rawM2 = 0;
    const areas = project.rooms || [];
    areas.forEach(a => {
      // Scale percentages into physical lot m² limits
      const widthInMeters = (a.width / 100) * project.lotWidth;
      const heightInMeters = (a.height / 100) * project.lotLength;
      rawM2 += (widthInMeters * heightInMeters);
    });

    const m2Total = Math.round(rawM2);
    // Estimated luxury construction cost per square meter based on premium standards in Brazil (R$ 8.500/m² - R$ 12.000/m²)
    const estimatedCost = m2Total * 9800;

    return {
      m2Total,
      estimatedCost,
      taxOccupation: Math.round(((rawM2 / (project.lotWidth * project.lotLength)) * 100))
    };
  };

  const stats = computeFloorStatistics();

  // Create immediate live dynamic standard budget item calculation for presentation
  useEffect(() => {
    const rawBudgetTotal = stats.estimatedCost;
    if (rawBudgetTotal > 0 && (!project.budget || Math.abs(project.budget.totalCost - rawBudgetTotal) > 10000)) {
      const budgetItems = [
        { category: 'Fundação, Pilares & Estrutura', description: 'Vigas em balanço de concreto protendido e fundação profunda reforçada', rate: 1800, quantity: stats.m2Total, unit: 'm²', total: Math.round(stats.m2Total * 1800) },
        { category: 'Alvenaria de Vedação & Vidros', description: 'Esquadrias autoportantes acústicas espessura premium com gás argônio', rate: 2100, quantity: stats.m2Total, unit: 'm²', total: Math.round(stats.m2Total * 2100) },
        { category: 'Acabamentos Nobres (Piso Travertino)', description: 'Piso em mármore Travertino Romano paginado nas salas e banheiros', rate: 3200, quantity: stats.m2Total, unit: 'm²', total: Math.round(stats.m2Total * 3200) },
        { category: 'Instalações Elétricas Inteligentes', description: 'Dutos blindados e automação integral Creston/Alexa integrados por zoneamento', rate: 1200, quantity: stats.m2Total, unit: 'm²', total: Math.round(stats.m2Total * 1200) },
        { category: 'Instalações Hidráulicas pressurizadas', description: 'Boilers solares, pressurizadores industriais modernos e canos silenciosos', rate: 1100, quantity: stats.m2Total, unit: 'm²', total: Math.round(stats.m2Total * 1100) },
        { category: 'Paisagismo Tridimensional', description: 'Jardins planejados com flora tropical adulta de grande porte', rate: 450, quantity: stats.m2Total, unit: 'm²', total: Math.round(stats.m2Total * 450) },
      ];
      
      onUpdateProject({
        ...project,
        budget: {
          items: budgetItems,
          totalCost: budgetItems.reduce((acc, it) => acc + it.total, 0),
          materialStandard: 'Ultra Luxury'
        }
      });
    }
  }, [stats.m2Total]);

  const selectedItem = (project.items || []).find(it => it.id === selectedItemId);
  const selectedRoom = (project.rooms || []).find(r => r.id === selectedRoomId);

  return (
    <div className="flex flex-col xl:flex-row gap-6 w-full h-full min-h-[75vh]">
      
      {/* Left panel / Library of smart high-end objects */}
      <div className="w-full xl:w-72 bg-brand-charcoal border border-white/5 rounded-xl p-4 flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-display font-medium text-brand-gold tracking-wide mb-1 flex items-center gap-1.5">
            <Compass className="h-4 w-4" /> Elementos Construtivos
          </h3>
          <p className="text-[11px] text-gray-500">Desenhe arrastando ou clicando para largar no lote milimétrico</p>
        </div>

        {/* Tab Layers Selection with indicators */}
        <div className="grid grid-cols-4 gap-1 bg-brand-dark p-1 rounded-lg border border-white/5">
          <button 
            onClick={() => setActiveLayer('architectural')}
            className={`py-1.5 rounded text-center flex flex-col items-center gap-0.5 cursor-pointer text-[10px] uppercase font-bold transition-all
              ${activeLayer === 'architectural' ? 'bg-brand-gold/10 text-brand-gold' : 'text-gray-500 hover:text-white'}`}
            title="Arquitetônico"
          >
            <Grid className="h-3.5 w-3.5" />
            <span>ARQ</span>
          </button>
          
          <button 
            onClick={() => setActiveLayer('electrical')}
            className={`py-1.5 rounded text-center flex flex-col items-center gap-0.5 cursor-pointer text-[10px] uppercase font-bold transition-all
              ${activeLayer === 'electrical' ? 'bg-yellow-500/10 text-yellow-500' : 'text-gray-500 hover:text-white'}`}
            title="Elétrico"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>ELET</span>
          </button>

          <button 
            onClick={() => setActiveLayer('plumbing')}
            className={`py-1.5 rounded text-center flex flex-col items-center gap-0.5 cursor-pointer text-[10px] uppercase font-bold transition-all
              ${activeLayer === 'plumbing' ? 'bg-blue-500/10 text-blue-400' : 'text-gray-500 hover:text-white'}`}
            title="Hidráulico"
          >
            <Droplet className="h-3.5 w-3.5" />
            <span>HIDR</span>
          </button>

          <button 
            onClick={() => setActiveLayer('furniture')}
            className={`py-1.5 rounded text-center flex flex-col items-center gap-0.5 cursor-pointer text-[10px] uppercase font-bold transition-all
              ${activeLayer === 'furniture' ? 'bg-emerald-500/10 text-emerald-400' : 'text-gray-500 hover:text-white'}`}
            title="Mobiliário e Lazer"
          >
            <Armchair className="h-3.5 w-3.5" />
            <span>MOB</span>
          </button>
        </div>

        {/* Add Rooms presets */}
        <div>
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-2">Presilhas de Ambientes Inteligentes</span>
          <div className="grid grid-cols-2 gap-1.5">
            <button onClick={() => handleAddRoom('suite')} className="py-1.5 px-2 bg-brand-dark hover:bg-white/5 border border-white/5 hover:border-brand-gold/20 text-left text-xs rounded transition-all flex items-center gap-1 cursor-pointer">
              <span className="text-brand-gold">🛌</span> Suite Master
            </button>
            <button onClick={() => handleAddRoom('living')} className="py-1.5 px-2 bg-brand-dark hover:bg-white/5 border border-white/5 hover:border-brand-gold/20 text-left text-xs rounded transition-all flex items-center gap-1 cursor-pointer">
              <span className="text-purple-400">🛋️</span> Home Living
            </button>
            <button onClick={() => handleAddRoom('gourmet')} className="py-1.5 px-2 bg-brand-dark hover:bg-white/5 border border-white/5 hover:border-brand-gold/20 text-left text-xs rounded transition-all flex items-center gap-1 cursor-pointer">
              <span className="text-red-400">🔥</span> Área Gourmet
            </button>
            <button onClick={() => handleAddRoom('pool')} className="py-1.5 px-2 bg-brand-dark hover:bg-white/5 border border-white/5 hover:border-brand-gold/20 text-left text-xs rounded transition-all flex items-center gap-1 cursor-pointer">
              <span className="text-blue-400">🏊</span> Piscina B.I.
            </button>
            <button onClick={() => handleAddRoom('kitchen')} className="py-1.5 px-2 bg-brand-dark hover:bg-white/5 border border-white/5 hover:border-brand-gold/20 text-left text-xs rounded transition-all flex items-center gap-1 cursor-pointer">
              <span className="text-yellow-400">🍳</span> Cozi. Gourmet
            </button>
            <button onClick={() => handleAddRoom('garage')} className="py-1.5 px-2 bg-brand-dark hover:bg-white/5 border border-white/5 hover:border-brand-gold/20 text-left text-xs rounded transition-all flex items-center gap-1 cursor-pointer">
              <span className="text-gray-400">🚗</span> Garage Box
            </button>
          </div>
        </div>

        {/* Dynamic elements templates list belonging to the active layer tab */}
        <div className="flex-1 space-y-1.5 overflow-y-auto max-h-[30vh] xl:max-h-none border-t border-white/5 pt-2.5">
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Mobiliários & Esquadrias</span>
          
          {elementTemplates
            .filter(item => item.category === activeLayer)
            .map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleAddTemplate(item)}
                className="w-full p-2.5 bg-brand-dark/50 hover:bg-white/5 border border-white/5 hover:border-white/10 rounded-lg flex items-center justify-between text-left transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-lg shrink-0">{item.icon}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-200 group-hover:text-white truncate">{item.label}</p>
                    <p className="text-[9px] text-gray-500 truncate leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <Plus className="h-3.5 w-3.5 text-gray-400 group-hover:text-brand-gold" />
              </button>
            ))
          }
        </div>
      </div>

      {/* Center Floor Plan Canvas */}
      <div className="flex-1 flex flex-col gap-4">
        
        {/* Top summary details bar */}
        <div className="bg-brand-charcoal border border-white/5 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-[10.5px] uppercase font-bold text-gray-500 block mb-0.5">Área de Lazer & Habitação</span>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-2xl text-white font-mono">{stats.m2Total}</span>
                <span className="text-xs text-brand-gold font-medium">m² Construídos</span>
              </div>
            </div>

            <div className="h-8 w-px bg-white/10 hidden sm:block" />

            <div>
              <span className="text-[10.5px] uppercase font-bold text-gray-500 block mb-0.5">Taxa de Ocupação do Lote</span>
              <div className="flex items-baseline gap-1">
                <span className={`font-display font-bold text-xl font-mono ${stats.taxOccupation > 60 ? 'text-red-400' : 'text-gray-300'}`}>{stats.taxOccupation}%</span>
                <span className="text-[10px] text-gray-400">dos {project.lotWidth * project.lotLength}m² do lote</span>
              </div>
            </div>

            <div className="h-8 w-px bg-white/10 hidden sm:block" />

            <div>
              <span className="text-[10.5px] uppercase font-bold text-gray-500 block mb-0.5">Orçamento Estimado (Alto Padrão)</span>
              <div className="flex items-baseline gap-1.5 text-yellow-400">
                <span className="text-xs font-bold font-sans">R$</span>
                <span className="font-display font-medium text-xl font-mono">{(stats.estimatedCost).toLocaleString('pt-BR')}</span>
              </div>
            </div>
          </div>

          {stats.taxOccupation > 60 && (
            <div className="p-2 py-1 bg-red-500/10 border border-red-500/20 rounded flex items-center gap-1.5 text-[10px] text-red-400 leading-normal">
              <Info className="h-3.5 w-3.5" />
              <span>Aviso: Zoneamento ultrapassa limite ideal de 60%!</span>
            </div>
          )}
        </div>

        {/* The Grid Board Viewport */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="flex-1 min-h-[500px] bg-[#0c0d12] border border-white/5 rounded-xl relative overflow-hidden select-none cursor-default"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '2.5% 2.5%'
          }}
        >
          {/* Compass Rose backdrop Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.015] pointer-events-none">
            <Compass className="h-96 w-96 text-white stroke-[0.5px]" />
          </div>

          {/* Compass Indicator label */}
          <div className="absolute top-4 right-4 bg-[#14161f] border border-white/10 p-2 rounded-lg text-[10px] font-mono text-gray-400 flex items-center gap-1.5 shadow select-none">
            <span className="text-brand-gold">✦ Leste — Sol Nascente</span>
          </div>

          <div className="absolute bottom-4 left-4 text-[10.5px] font-mono text-gray-500">
            Escala do Lote: 1 célula = {((2.5 / 100) * project.lotWidth).toFixed(1)}m x {((2.5 / 100) * project.lotLength).toFixed(1)}m | {project.lotWidth}x{project.lotLength}m
          </div>

          {/* Render Room Areas bounding boxes */}
          {(project.rooms || []).map(room => {
            const isSelected = room.id === selectedRoomId;
            return (
              <div
                key={room.id}
                onMouseDown={(e) => handleMouseDownRoom(e, room.id)}
                className={`absolute rounded transition-all duration-75 flex flex-col items-center justify-center border-2 border-dashed
                  ${isSelected 
                    ? 'border-brand-gold shadow-lg shadow-brand-gold/10 scale-[1.01]' 
                    : 'border-white/10'
                  }
                `}
                style={{
                  left: `${room.x}%`,
                  top: `${room.y}%`,
                  width: `${room.width}%`,
                  height: `${room.height}%`,
                  backgroundColor: room.color,
                  cursor: 'move'
                }}
              >
                <div className="text-center p-1 cursor-move text-white font-medium select-none text-[11px] font-display flex flex-col gap-0.5 items-center">
                  <span className="truncate max-w-full block text-white font-bold">{room.name}</span>
                  <span className="text-[9px] text-gray-400 font-mono">
                    {Math.round((room.width / 100 * project.lotWidth) * (room.height / 100 * project.lotLength))} m²
                  </span>
                </div>

                {isSelected && (
                  <div className="absolute -bottom-2 -right-2 bg-brand-gold text-brand-dark p-0.5 rounded cursor-se-resize flex gap-1 z-10 shadow">
                    <Maximize2 className="h-3 w-3 stroke-[3px]" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Render Interactive FloorPlan items */}
          {(project.items || []).map(item => {
            const isSelected = item.id === selectedItemId;
            const template = elementTemplates.find(t => t.type === item.type);
            
            // Dim elements belonging to deactivated layers to retain pristine focus
            const isDimmed = item.category !== activeLayer;

            return (
              <div
                key={item.id}
                onMouseDown={(e) => handleMouseDownItem(e, item.id)}
                className={`absolute select-none transition-all duration-75 z-20 flex flex-col items-center justify-center cursor-move p-1.5 rounded
                  ${isSelected ? 'bg-brand-gold/25 border border-brand-gold scale-110 shadow-lg' : 'hover:bg-white/5'}
                  ${isDimmed ? 'opacity-30 pointer-events-none' : 'opacity-100'}
                `}
                style={{
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
                  fontSize: '20px',
                  width: '45px',
                  height: '45px'
                }}
                title={item.label}
              >
                <span className="select-none pointer-events-none">{template?.icon || '📦'}</span>
                
                {/* Outliner indicator for precise placement */}
                <span className="absolute -bottom-4 text-[7px] font-mono whitespace-nowrap bg-black/80 px-1 text-gray-400 rounded pointer-events-none select-none uppercase tracking-tight">
                  {item.label.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right side Inspector details */}
      <div className="w-full xl:w-80 bg-brand-charcoal border border-white/5 rounded-xl p-5 flex flex-col gap-6">
        <div>
          <h3 className="text-sm font-display font-medium text-white mb-1.5">Inspetor de Elementos</h3>
          <p className="text-xs text-gray-400">Clique para inspecionar um elemento e aplicar comandos arquitetônicos</p>
        </div>

        {selectedItem ? (
          <div className="space-y-4 p-4 rounded-lg bg-brand-dark/50 border border-white/5">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] uppercase font-bold text-brand-gold block">{selectedItem.category} Plan Layer</span>
                <h4 className="text-sm font-bold text-white font-display mt-0.5">{selectedItem.label}</h4>
              </div>
              <button 
                onClick={handleDeleteSelectedItem}
                className="p-1.5 rounded bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-all cursor-pointer"
                title="Excluir item"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <p className="text-[11px] text-gray-400 leading-normal">
              {elementTemplates.find(t => t.type === selectedItem.type)?.desc || 'Item construtivo premium.'}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-white/5">
              <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">Ações & Rotação</span>
              <button
                onClick={handleRotateSelectedItem}
                className="w-full py-2 bg-brand-dark hover:bg-white/5 border border-white/10 rounded flex items-center justify-center gap-2 text-xs text-gray-200 transition-all cursor-pointer"
              >
                <RotateCw className="h-3.5 w-3.5 text-brand-gold" />
                <span>Rotacionar 45° (Atual: {selectedItem.rotation}°)</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-gray-400 pt-1">
              <div>Coord X: {selectedItem.x}%</div>
              <div>Coord Y: {selectedItem.y}%</div>
            </div>
          </div>
        ) : selectedRoom ? (
          <div className="space-y-4 p-4 rounded-lg bg-brand-dark/50 border border-white/5">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] uppercase font-bold text-purple-400 block">Zona Habitável</span>
                <h4 className="text-sm font-bold text-white font-display mt-0.5">{selectedRoom.name}</h4>
              </div>
              <button 
                onClick={handleDeleteSelectedItem}
                className="p-1.5 rounded bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-all cursor-pointer"
                title="Excluir ambiente"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <span className="text-[10px] text-gray-500 block font-bold uppercase tracking-wider">Redimensionar Área</span>
              <div className="grid grid-cols-2 gap-1.5">
                <button onClick={() => handleResizeRoom(2.5, 0)} className="py-1 bg-brand-dark border border-white/5 hover:border-white/15 rounded text-xs cursor-pointer text-gray-300">Largura (+)</button>
                <button onClick={() => handleResizeRoom(-2.5, 0)} className="py-1 bg-brand-dark border border-white/5 hover:border-white/15 rounded text-xs cursor-pointer text-gray-300">Largura (-)</button>
                <button onClick={() => handleResizeRoom(0, 2.5)} className="py-1 bg-brand-dark border border-white/5 hover:border-white/15 rounded text-xs cursor-pointer text-gray-300">Compr. (+)</button>
                <button onClick={() => handleResizeRoom(0, -2.5)} className="py-1 bg-brand-dark border border-white/5 hover:border-white/15 rounded text-xs cursor-pointer text-gray-300">Compr. (-)</button>
              </div>
            </div>

            <div className="text-[10.5px] font-mono text-gray-400 bg-brand-dark p-2 rounded">
              <div>X-Lote: {Math.round(selectedRoom.x / 100 * project.lotWidth)}m</div>
              <div>Y-Lote: {Math.round(selectedRoom.y / 100 * project.lotLength)}m</div>
              <div>Área Real: {Math.round((selectedRoom.width / 100 * project.lotWidth) * (selectedRoom.height / 100 * project.lotLength))} m²</div>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-lg bg-brand-dark/20 border border-dashed border-white/10 text-center text-xs text-gray-500 py-8 leading-relaxed">
            Selecione uma parede, cômodo ou item de esquadria na prancheta para inspecionar seus coeficientes técnicos.
          </div>
        )}

        {/* Real-time Material Estimation Box */}
        <div className="mt-auto border-t border-white/5 pt-4 space-y-3">
          <span className="text-xs font-display font-medium text-brand-gold flex items-center gap-1.5"><Calculator className="h-4 w-4" /> Relatório Quantitativo Instantâneo</span>
          
          <div className="text-[11px] space-y-2 font-mono text-gray-400">
            <div className="flex justify-between">
              <span>Fundações Concreto:</span>
              <span className="text-white font-bold">{Math.round(stats.m2Total * 0.45)} m³</span>
            </div>
            <div className="flex justify-between">
              <span>Esquadrias Reynaers:</span>
              <span className="text-white font-bold">{(project.items || []).filter(i => i.type === 'window').length} planos</span>
            </div>
            <div className="flex justify-between">
              <span>Pontos Elétrico Autom.:</span>
              <span className="text-white font-bold">{(project.items || []).filter(i => i.category === 'electrical').length} un.</span>
            </div>
            <div className="flex justify-between">
              <span>Esboço Hidráulico Luxo:</span>
              <span className="text-white font-bold">{(project.items || []).filter(i => i.category === 'plumbing').length} un.</span>
            </div>
          </div>
          
          <div className="p-3 bg-brand-gold/10 border border-brand-gold/20 rounded-lg text-[10px] text-brand-gold/90 leading-relaxed flex items-start gap-1.5">
            <Sparkles className="h-4 w-4 shrink-0 mt-0.5 animate-pulse" />
            <span>Este modelo arquitetônico 2D é transposto em tempo real para a renderização 3D e o Memorial Descritivo de PDF Executivo do cliente.</span>
          </div>
        </div>
      </div>

    </div>
  );
}
