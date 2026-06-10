/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { 
  Sun, 
  Moon, 
  Palette, 
  Sparkles, 
  ChevronLeft, 
  Box, 
  RefreshCw,
  Zap,
  Check
} from 'lucide-react';
import { Project } from '../types';

interface Viewer3DProps {
  project: Project;
}

export default function Viewer3D({ project }: Viewer3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [timeOfDay, setTimeOfDay] = useState<'day' | 'sunset' | 'night'>('sunset');
  const [materialTheme, setMaterialTheme] = useState<'concrete' | 'luxury-wood' | 'travertino'>('concrete');
  const [spinning, setSpinning] = useState(true);

  // Keep references to update scene dynamically on toggles
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const meshGroupRef = useRef<THREE.Group | null>(null);
  const lightsGroupRef = useRef<THREE.Group | null>(null);

  // Material palettes maps
  const getMaterialColor = () => {
    switch (materialTheme) {
      case 'luxury-wood':
        return { walls: 0xb58a55, accent: 0x483420, ground: 0x1d222a }; // warm brown tones
      case 'travertino':
        return { walls: 0xf5eedc, accent: 0xc5a880, ground: 0x15171e }; // travertino off-white & gold accent
      case 'concrete':
      default:
        return { walls: 0xdddddd, accent: 0x222222, ground: 0x0c0d12 }; // concrete grey & black
    }
  };

  // Re-build 3D Meshes when floor plan rooms or materialTheme change
  const rebuild3DObjects = () => {
    const scene = sceneRef.current;
    const meshGroup = meshGroupRef.current;
    if (!scene || !meshGroup) return;

    // Clear old elements from the group
    while (meshGroup.children.length > 0) {
      meshGroup.remove(meshGroup.children[0]);
    }

    const colors = getMaterialColor();

    // 1. Draw Ground Lot Lot dimension plane representational
    const groundGeo = new THREE.BoxGeometry(40, 0.2, 50);
    const groundMat = new THREE.MeshStandardMaterial({
      color: colors.ground,
      roughness: 0.9,
      metalness: 0.1
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.y = -0.1;
    meshGroup.add(ground);

    // Draw luxury grass border surrounding lot
    const grassGeo = new THREE.BoxGeometry(48, 0.1, 58);
    const grassMat = new THREE.MeshStandardMaterial({
      color: 0x1a2e1d, // dark green landscape
      roughness: 0.95
    });
    const grass = new THREE.Mesh(grassGeo, grassMat);
    grass.position.y = -0.2;
    meshGroup.add(grass);

    // 2. Extrude architectural room boundaries from Floor Plan
    const rooms = project.rooms || [];
    if (rooms.length === 0) {
      // Draw a luxurious placeholder modern double-height structure if floor plan empty
      const placeholderGeo = new THREE.BoxGeometry(18, 8, 18);
      const placeholderMat = new THREE.MeshStandardMaterial({
        color: colors.walls,
        roughness: 0.6,
        metalness: 0.1,
        transparent: true,
        opacity: 0.85
      });
      const designBox = new THREE.Mesh(placeholderGeo, placeholderMat);
      designBox.position.set(0, 4, 0);
      meshGroup.add(designBox);

      // Add a glass facade showcase representational
      const glassGeo = new THREE.BoxGeometry(17.9, 7.8, 1);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x90e0ef,
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        metalness: 0.9,
        transmission: 0.9,
        ior: 1.5
      });
      const glassFacade = new THREE.Mesh(glassGeo, glassMat);
      glassFacade.position.set(0, 4, 8.5);
      meshGroup.add(glassFacade);

      // Placeholder high-end wood pillars
      for (let xOffset of [-8.5, 8.5]) {
        const pillarGeo = new THREE.CylinderGeometry(0.3, 0.3, 8);
        const pillarMat = new THREE.MeshStandardMaterial({ color: colors.accent, roughness: 0.4 });
        const pillar = new THREE.Mesh(pillarGeo, pillarMat);
        pillar.position.set(xOffset, 4, 9.2);
        meshGroup.add(pillar);
      }
    } else {
      // Extrude Room boxes dynamically according to custom coordinates
      rooms.forEach(r => {
        // Map 0-100 grid metrics into 3D world meters (-20 to 20 coordinates grid)
        const wWorld = (r.width / 100) * 36;
        const hWorld = (r.height / 100) * 44;
        
        const xWorld = ((r.x + r.width / 2) / 100) * 36 - 18;
        const zWorld = ((r.y + r.height / 2) / 100) * 44 - 22;

        let height = 3.5; // Single height
        let boxColor = colors.walls;
        let isRefractive = false;

        if (r.type === 'pool') {
          height = 0.4;
          boxColor = 0x0096c7; // Water blue tint
          isRefractive = true;
        } else if (r.type === 'suite') {
          height = 4.2; // Premium master bedroom double height ceil
          boxColor = colors.walls;
        } else if (r.type === 'gourmet') {
          height = 3.2;
          boxColor = colors.accent;
        }

        const roomGeo = new THREE.BoxGeometry(wWorld, height, hWorld);
        let roomMat;

        if (isRefractive) {
          roomMat = new THREE.MeshPhysicalMaterial({
            color: 0x90e0ef,
            roughness: 0.05,
            metalness: 0.1,
            transmission: 0.85,
            transparent: true,
            opacity: 0.75,
            ior: 1.33
          });
        } else {
          roomMat = new THREE.MeshStandardMaterial({
            color: boxColor,
            roughness: r.type === 'garage' ? 0.8 : 0.5,
            metalness: r.type === 'garage' ? 0.2 : 0.05
          });
        }

        const roomMesh = new THREE.Mesh(roomGeo, roomMat);
        roomMesh.position.set(xWorld, height / 2, zWorld);
        meshGroup.add(roomMesh);

        // Add delicate sleek aluminum border rails on top of room box outline
        const borderGeo = new THREE.BoxGeometry(wWorld + 0.1, 0.1, hWorld + 0.1);
        const borderMat = new THREE.MeshBasicMaterial({ color: r.type === 'pool' ? 0xffffff : 0x222222 });
        const border = new THREE.Mesh(borderGeo, borderMat);
        border.position.set(xWorld, height, zWorld);
        meshGroup.add(border);
      });

      // 3. Extrude placed Floor Plan item assets as 3D block icons
      const items = project.items || [];
      items.forEach(item => {
        const xWorld = (item.x / 100) * 36 - 18;
        const zWorld = (item.y / 100) * 44 - 22;

        let iconGeo;
        let iconMat;

        if (item.type === 'car') {
          // Sleek horizontal low box for Porsche
          iconGeo = new THREE.BoxGeometry(2, 0.9, 4);
          iconMat = new THREE.MeshStandardMaterial({ color: 0xc4122d, metalness: 0.9, roughness: 0.15 }); // metallic red Porsche
        } else if (item.type === 'sofa') {
          iconGeo = new THREE.BoxGeometry(3, 0.8, 1.2);
          iconMat = new THREE.MeshStandardMaterial({ color: 0xd9d9d9, roughness: 0.8 });
        } else if (item.type === 'pool' || item.type === 'spa') {
          iconGeo = new THREE.CylinderGeometry(1.5, 1.5, 0.2, 16);
          iconMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
        } else {
          // Small standard block helper
          iconGeo = new THREE.BoxGeometry(0.8, 1.5, 0.8);
          iconMat = new THREE.MeshStandardMaterial({ color: colors.accent, roughness: 0.6 });
        }

        const itemMesh = new THREE.Mesh(iconGeo, iconMat);
        itemMesh.position.set(xWorld, 0.75, zWorld);
        
        // Convert rotation degrees to radians
        itemMesh.rotation.y = (item.rotation * Math.PI) / 180;
        meshGroup.add(itemMesh);
      });
    }
  };

  // Re-build Lights based on Time of Day selector
  const updateLights = () => {
    const lightsGroup = lightsGroupRef.current;
    if (!lightsGroup) return;

    // Clear lights
    while (lightsGroup.children.length > 0) {
      lightsGroup.remove(lightsGroup.children[0]);
    }

    // Set colors & parameters
    let ambientColor = 0xffffff;
    let mainLightColor = 0xffffff;
    let intensity = 1.0;
    let xDir = 15;
    let yDir = 25;
    
    if (timeOfDay === 'sunset') {
      ambientColor = 0x5c4a6b; // purple warm twilight
      mainLightColor = 0xfd5e53; // bright warm orange
      intensity = 0.85;
      xDir = -20;
      yDir = 10;
    } else if (timeOfDay === 'night') {
      ambientColor = 0x111625; // dark indigo moonlight
      mainLightColor = 0x7090b0; // soft cold steel light
      intensity = 0.35;
      xDir = 10;
      yDir = 18;
    }

    const ambientLight = new THREE.AmbientLight(ambientColor, 0.65);
    lightsGroup.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(mainLightColor, intensity);
    dirLight.position.set(xDir, yDir, 10);
    dirLight.castShadow = true;
    lightsGroup.add(dirLight);

    // Warm high-end interior pointlight spotlight representation (simulates customized luxury feeling)
    const intPoint = new THREE.PointLight(0xffa14a, 2.5, 30, 0.5);
    intPoint.position.set(2, 3.8, 1.8);
    lightsGroup.add(intPoint);
    
    const intPoint2 = new THREE.PointLight(0xffd485, 2.0, 20, 0.5);
    intPoint2.position.set(-5, 3.8, -4);
    lightsGroup.add(intPoint2);
  };

  useEffect(() => {
    if (!mountRef.current) return;

    // Clear any existing children of mount just in case
    mountRef.current.innerHTML = '';

    // Initialize Scene, Camera, Renderer
    const scene = new THREE.Scene();
    // Warm Slate/Brutalist charcoal scene background matching platform palette
    scene.background = new THREE.Color(0x06070a);
    sceneRef.current = scene;

    const width = mountRef.current.clientWidth || 600;
    const height = mountRef.current.clientHeight || 450;
    const camera = new THREE.PerspectiveCamera(45, width / height, 1, 1000);
    camera.position.set(30, 25, 45); // nice orbital angle view
    camera.lookAt(0, 2, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const meshGroup = new THREE.Group();
    scene.add(meshGroup);
    meshGroupRef.current = meshGroup;

    const lightsGroup = new THREE.Group();
    scene.add(lightsGroup);
    lightsGroupRef.current = lightsGroup;

    // Populate objects
    rebuild3DObjects();
    updateLights();

    // Interaction variables
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;

      // Spin mesh group on drag horizontally or tilt camera vertically
      meshGroup.rotation.y += deltaX * 0.007;
      camera.position.y = Math.max(5, Math.min(80, camera.position.y - deltaY * 0.15));
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    // Attach click events on container elements
    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Dynamic sizing listener
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Active continuous rendering animation loop
    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      
      if (spinning && !isDragging) {
        // Slow majestic cinematic orbit rotation
        meshGroup.rotation.y += 0.0025;
      }
      
      renderer.render(scene, camera);
    };
    animate();

    // Unmount cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(reqId);
      if (mountRef.current) {
        mountRef.current.innerHTML = '';
      }
    };
  }, []);

  // Update objects when material properties or lot geometry changes
  useEffect(() => {
    rebuild3DObjects();
  }, [project.rooms, project.items, materialTheme]);

  // Update lights on time changes
  useEffect(() => {
    updateLights();
  }, [timeOfDay]);

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full h-full min-h-[70vh]">
      
      {/* 3D Viewport Column */}
      <div className="flex-1 bg-brand-charcoal border border-white/5 rounded-xl overflow-hidden flex flex-col relative">
        
        {/* Upper Floating Controls panel */}
        <div className="absolute top-4 left-4 z-10 flex gap-1.5 flex-wrap">
          <div className="bg-brand-dark/90 border border-white/10 rounded-lg p-1 flex gap-1 shadow-lg backdrop-blur">
            <button
              onClick={() => setTimeOfDay('day')}
              className={`p-1.5 px-3 rounded text-[10px] font-bold transition-all uppercase flex items-center gap-1 cursor-pointer
                ${timeOfDay === 'day' ? 'bg-brand-gold text-brand-dark' : 'text-gray-400 hover:text-white'}`}
            >
              <Sun className="h-3 w-3" />
              <span>Sol Pleno</span>
            </button>
            <button
              onClick={() => setTimeOfDay('sunset')}
              className={`p-1.5 px-3 rounded text-[10px] font-bold transition-all uppercase flex items-center gap-1 cursor-pointer
                ${timeOfDay === 'sunset' ? 'bg-brand-gold text-brand-dark' : 'text-gray-400 hover:text-white'}`}
            >
              <Sun className="h-3 w-3 text-amber-500" />
              <span>Entardecer</span>
            </button>
            <button
              onClick={() => setTimeOfDay('night')}
              className={`p-1.5 px-3 rounded text-[10px] font-bold transition-all uppercase flex items-center gap-1 cursor-pointer
                ${timeOfDay === 'night' ? 'bg-brand-gold text-brand-dark' : 'text-gray-400 hover:text-white'}`}
            >
              <Moon className="h-3 w-3" />
              <span>Noite</span>
            </button>
          </div>

          <button
            onClick={() => setSpinning(!spinning)}
            className={`p-2 rounded-lg border flex items-center gap-1.5 text-[10px] font-bold backdrop-blur shadow-lg cursor-pointer
              ${spinning 
                ? 'bg-brand-gold/15 text-brand-gold border-brand-gold/30' 
                : 'bg-brand-dark/90 text-gray-400 border-white/10 hover:text-white'
              }
            `}
          >
            <RefreshCw className={`h-3 w-3 ${spinning ? 'animate-spin' : ''}`} />
            <span>Giro de Câmera {spinning ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Floating guidance note */}
        <div className="absolute bottom-4 right-4 z-10 bg-black/80 border border-white/5 p-2 px-3 rounded-lg text-[9px] text-gray-500 font-mono tracking-wide">
          🖱️ Clique e arraste para orbitar a maquete 3D
        </div>

        {/* The ThreeJS Render Mount Anchor point */}
        <div ref={mountRef} className="flex-1 w-full min-h-[480px] bg-[#06070a]" />
      </div>

      {/* Materials and lighting Inspector Sidebar panel */}
      <div className="w-full lg:w-72 bg-brand-charcoal border border-white/5 rounded-xl p-5 flex flex-col gap-5 shrink-0">
        <div>
          <span className="text-[9px] uppercase font-bold text-brand-gold block mb-1">Módulo Interno de 3D</span>
          <h3 className="text-sm font-display font-medium text-white">Opções de Renderização</h3>
          <p className="text-xs text-gray-400 mt-1">Configure o revestimento base dos volumes construídos</p>
        </div>

        {/* Material Selection Grid */}
        <div className="space-y-3">
          <span className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Paletas de Revestimento</span>
          
          <div className="space-y-2">
            <button
              onClick={() => setMaterialTheme('concrete')}
              className={`w-full p-2.5 rounded-lg border text-left flex items-start gap-3 transition-all cursor-pointer
                ${materialTheme === 'concrete' ? 'border-brand-gold bg-brand-gold/5' : 'border-white/5 bg-brand-dark/40 hover:border-white/10'}`}
            >
              <div className="h-7 w-7 rounded bg-zinc-400 shrink-0 border border-white/10" />
              <div className="min-w-0">
                <span className="text-xs font-bold text-gray-200 block">Concreto Brutalista</span>
                <span className="text-[9px] text-gray-400 block line-clamp-1">Industrial chic e minimalismo sóbrio</span>
              </div>
              {materialTheme === 'concrete' && <Check className="h-4 w-4 text-brand-gold ml-auto self-center" />}
            </button>

            <button
              onClick={() => setMaterialTheme('luxury-wood')}
              className={`w-full p-2.5 rounded-lg border text-left flex items-start gap-3 transition-all cursor-pointer
                ${materialTheme === 'luxury-wood' ? 'border-brand-gold bg-brand-gold/5' : 'border-white/5 bg-brand-dark/40 hover:border-white/10'}`}
            >
              <div className="h-7 w-7 rounded bg-amber-800 shrink-0 border border-white/10" />
              <div className="min-w-0">
                <span className="text-xs font-bold text-gray-200 block">Slat de Cumaru Nobre</span>
                <span className="text-[9px] text-gray-400 block line-clamp-1">Madeira nobre em lambris verticais acolhedores</span>
              </div>
              {materialTheme === 'luxury-wood' && <Check className="h-4 w-4 text-brand-gold ml-auto self-center" />}
            </button>

            <button
              onClick={() => setMaterialTheme('travertino')}
              className={`w-full p-2.5 rounded-lg border text-left flex items-start gap-3 transition-all cursor-pointer
                ${materialTheme === 'travertino' ? 'border-brand-gold bg-brand-gold/5' : 'border-white/5 bg-brand-dark/40 hover:border-white/10'}`}
            >
              <div className="h-7 w-7 rounded bg-amber-100 shrink-0 border border-white/10" />
              <div className="min-w-0">
                <span className="text-xs font-bold text-gray-200 block">Mármore Travertino Romano</span>
                <span className="text-[9px] text-gray-400 block line-clamp-1">Elegância aristocrática com tons off-white</span>
              </div>
              {materialTheme === 'travertino' && <Check className="h-4 w-4 text-brand-gold ml-auto self-center" />}
            </button>
          </div>
        </div>

        {/* 3D Walkthrough instructions note */}
        <div className="p-4 bg-brand-dark/50 border border-white/5 rounded-lg space-y-2 mt-auto">
          <div className="flex items-center gap-1.5 text-xs text-brand-gold font-bold">
            <Sparkles className="h-4 w-4" />
            <span>Passeio Virtual Ativo</span>
          </div>
          <p className="text-[10px] text-gray-400 leading-relaxed">
            Nossos algoritmos procedurais mapeiam o perímetro dos cômodos criados e convertem o lote em volumes 3D instantâneos prontos para apresentação ao cliente no showroom de óculos VR.
          </p>
        </div>
      </div>

    </div>
  );
}
