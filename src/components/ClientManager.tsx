/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Mail, 
  Phone, 
  Building, 
  Trash2, 
  Check, 
  Plus, 
  Calendar, 
  UserCircle2,
  MapPin
} from 'lucide-react';
import { Client } from '../types';

interface ClientManagerProps {
  clients: Client[];
  onAddClient: (newClient: Client) => void;
  onRemoveClient: (id: string) => void;
}

export default function ClientManager({ clients, onAddClient, onRemoveClient }: ClientManagerProps) {
  const [showForm, setShowForm] = useState(false);
  
  // New Client Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const newClient: Client = {
      id: 'cli-' + Math.random().toString(36).substr(2, 9),
      name,
      email,
      phone: phone || '(11) 99999-9999',
      company: company || 'Cliente Pessoa Física',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      createdAt: new Date().toLocaleDateString('pt-BR')
    };

    onAddClient(newClient);
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Intro Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-brand-charcoal border border-white/5 rounded-xl">
        <div className="text-left w-full sm:w-auto">
          <div className="flex items-center gap-1.5 text-brand-gold text-xs font-bold uppercase tracking-wider mb-1">
            <Users className="h-4 w-4" />
            <span>Gestão Estratégica Triple-A</span>
          </div>
          <h2 className="font-display font-medium text-lg text-white">Carteira de Clientes (CRM)</h2>
          <p className="text-xs text-gray-400 mt-1">Gerencie proponentes, investidores e construtoras parceiras do seu escritório</p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full sm:w-auto px-4 py-2.5 bg-brand-gold text-brand-dark hover:bg-brand-gold-dark text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-brand-gold/10"
        >
          <UserPlus className="h-4 w-4" />
          <span>Cadastrar Cliente</span>
        </button>
      </div>

      {/* CRM Add Client Form Panel overlay */}
      {showForm && (
        <form onSubmit={handleSubmit} className="p-5 bg-brand-charcoal border border-white/5 rounded-xl max-w-xl mx-auto space-y-4">
          <h3 className="text-sm font-display font-medium text-white">Cadastrar Proponente de Alto Padrão</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5">Nome Completo</label>
              <input 
                type="text" 
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ex: João Roberto Marinho"
                className="w-full px-3 py-2 bg-brand-dark border border-white/10 rounded text-xs text-white uppercase tracking-wider focus:outline-none focus:border-brand-gold"
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5">Endereço de E-mail</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Ex: roberto@gmail.com"
                className="w-full px-3 py-2 bg-brand-dark border border-white/10 rounded text-xs text-white focus:outline-none focus:border-brand-gold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5 font-sans">Telefone / WhatsApp Comercial</label>
              <input 
                type="text" 
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="Ex: (11) 98111-2222"
                className="w-full px-3 py-2 bg-brand-dark border border-white/10 rounded text-xs text-white font-mono focus:outline-none focus:border-brand-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5">Incorporadora / Empresa Associada</label>
              <input 
                type="text" 
                value={company}
                onChange={e => setCompany(e.target.value)}
                placeholder="Ex: Construtora Cyrela (Opcional)"
                className="w-full px-3 py-2 bg-brand-dark border border-white/10 rounded text-xs text-white focus:outline-none focus:border-brand-gold"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button 
              type="button" 
              onClick={() => setShowForm(false)}
              className="px-4 py-2 hover:bg-white/5 rounded text-xs text-gray-400 cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="px-5 py-2 bg-brand-gold text-brand-dark font-bold text-xs rounded hover:bg-brand-gold-dark cursor-pointer transition-all"
            >
              Gravar Cadastro
            </button>
          </div>
        </form>
      )}

      {/* CRM Grid Showcase Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {clients.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-white/10 rounded-xl bg-brand-dark/10 col-span-full">
            <Users className="h-8 w-8 text-gray-500 mx-auto mb-2 animate-bounce" />
            <p className="text-sm font-semibold text-gray-300">Nenhum cliente triado ainda</p>
            <p className="text-xs text-gray-500 max-w-xs mx-auto mt-1 leading-normal">Cadastre seu primeiro proponente para estruturar propostas de viabilidade imobiliárias.</p>
          </div>
        ) : (
          clients.map(cli => (
            <div key={cli.id} className="p-5 rounded-xl border border-white/5 bg-brand-charcoal/80 flex flex-col justify-between gap-5 hover:border-brand-gold/25 hover:bg-brand-charcoal transition-all relative group">
              
              <div className="flex gap-4 items-start">
                {/* Custom luxury monographic avatar */}
                <div className="h-11 w-11 shrink-0 rounded-full bg-brand-gold/15 border border-brand-gold/25 flex items-center justify-center font-display font-bold text-xs text-brand-gold">
                  {cli.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>

                <div className="min-w-0">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider block truncate">{cli.name}</h3>
                  <span className="text-[10px] text-brand-gold/90 font-mono flex items-center gap-1 mt-0.5">
                    <Building className="h-3 w-3" /> {cli.company || 'Cliente Individual'}
                  </span>
                </div>
              </div>

              {/* List contact specs */}
              <div className="space-y-1.5 text-xs text-gray-400 bg-brand-dark/40 p-3 rounded-lg border border-white/5">
                <div className="flex items-center gap-2 truncate">
                  <Mail className="h-3.5 w-3.5 text-gray-500" />
                  <span className="font-mono text-[11px] truncate">{cli.email}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-gray-500" />
                  <span className="font-mono text-[11px]">{cli.phone}</span>
                </div>
              </div>

              {/* CRM footer actions details */}
              <div className="flex items-center justify-between border-t border-white/5 pt-3 text-[10px] text-gray-500 font-mono">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> Adquirido em {cli.createdAt}
                </span>

                <button
                  onClick={() => onRemoveClient(cli.id)}
                  className="p-1 px-1.5 rounded-md hover:bg-red-500/15 text-gray-500 hover:text-red-400 cursor-pointer transition-all flex items-center gap-1"
                  title="Excluir proponente"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Excluir
                </button>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}
