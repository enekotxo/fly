import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

export default function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Send size={32} />
        </div>
        <h3 className="text-2xl font-bold mb-2">Demande envoyée !</h3>
        <p className="text-gray-600">Nous vous recontacterons dans les 30 prochaines minutes.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="mt-6 text-brand-primary font-bold hover:underline"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase">Nom Complet</label>
          <input required type="text" placeholder="Jean Dupont" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none" />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase">Téléphone</label>
          <input required type="tel" placeholder="079 000 00 00" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none" />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-bold text-gray-400 uppercase">Email</label>
        <input required type="email" placeholder="jean@exemple.ch" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase">De (Ville)</label>
          <input required type="text" placeholder="Lausanne" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none" />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase">À (Ville)</label>
          <input required type="text" placeholder="Genève" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase">Taille Logement</label>
          <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none appearance-none">
            <option>Studio / 1.5 pces</option>
            <option>2.5 pièces</option>
            <option>3.5 pièces</option>
            <option>4.5 pièces</option>
            <option>5.5+ pièces</option>
            <option>Bureaux / Local</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-400 uppercase">Date souhaitée</label>
          <input type="date" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none" />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-bold text-gray-400 uppercase">Options supplémentaires</p>
        <div className="flex flex-wrap gap-3">
          {['Nettoyage', 'Emballage', 'Garde-meuble'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-brand-primary focus:ring-brand-primary" />
              <span className="text-sm font-medium text-gray-600 group-hover:text-brand-dark">{opt}</span>
            </label>
          ))}
        </div>
      </div>

      <button 
        disabled={status === 'loading'}
        className="w-full btn-primary py-4 text-lg mt-4"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="animate-spin" />
            Envoi en cours...
          </>
        ) : (
          'Recevoir mon devis gratuit'
        )}
      </button>
      
      <p className="text-center text-xs text-gray-400 italic">
        🔒 Vos données sont protégées. Réponse garantie sous 30 min.
      </p>
    </form>
  );
}
