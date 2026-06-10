/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProjectStyle =
  | 'Moderna'
  | 'Contemporânea'
  | 'Minimalista'
  | 'Luxo Clássico'
  | 'Industrial'
  | 'Neoclássica'
  | 'Fazenda Moderna';

export type ProjectStatus =
  | 'Análise'
  | 'Planta Baixa'
  | 'Renderização'
  | 'Concluído';

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  terrainImage?: string;
  avatar?: string;
  createdAt: string;
}

export type GridLayer = 'architectural' | 'electrical' | 'plumbing' | 'furniture';

export interface FloorPlanItem {
  id: string;
  type: string; // e.g., 'door', 'window', 'sofa', 'bed', 'outlet', 'tap', 'toilet', 'car'
  x: number; // grid coords (percent or raw model metric 0-100)
  y: number;
  rotation: number; // in degrees
  label: string;
  category: 'architectural' | 'electrical' | 'plumbing' | 'furniture';
}

export interface Wall {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  thickness: number;
}

export interface RoomArea {
  id: string;
  name: string;
  type: 'living' | 'bedroom' | 'suite' | 'bathroom' | 'kitchen' | 'garage' | 'pool' | 'gourmet' | 'corridor';
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

export interface BudgetItem {
  category: string; // e.g. "Fundação & Estrutura"
  description: string;
  rate: number;
  quantity: number;
  unit: string;
  total: number;
}

export interface ProjectBudget {
  items: BudgetItem[];
  totalCost: number;
  materialStandard: 'Premium Class' | 'Ultra Luxury' | 'State-of-the-Art';
}

export interface Project {
  id: string;
  clientId: string;
  name: string;
  style: ProjectStyle;
  areaDesired: number; // in m²
  lotWidth: number; // in m
  lotLength: number; // in m
  status: ProjectStatus;
  roomsCount: number;
  suitesCount: number;
  hasGarage: boolean;
  hasPool: boolean;
  hasGourmet: boolean;
  createdAt: string;
  
  // Custom uploaded photos of terrain
  terrainPhotos: string[];
  terrainAnalysis?: {
    declivity: 'Nulo/Plano' | 'Leve Aclive' | 'Leve Declive' | 'Forte Declive';
    sunExposure: string;
    ventilationPattern: string;
    usableAreaRatio: number;
    textReport: string;
  };

  // Current floor plan state
  walls: Wall[];
  rooms: RoomArea[];
  items: FloorPlanItem[];

  // Rendered photos
  renderings: {
    facade?: string;
    livingRoom?: string;
    masterSuite?: string;
    gourmetArea?: string;
    facadePromptUsed?: string;
    interiorPromptUsed?: string;
  };

  budget?: ProjectBudget;
}

export interface CreditStats {
  available: number;
  used: number;
  history: {
    action: string;
    cost: number;
    date: string;
    projectName: string;
  }[];
}
