import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Heart, Sparkles, Check } from 'lucide-react';

interface EnvelopeIntroProps {
  onUnlock: (nickname: string) => void;
  key?: string | number;
}

export default function EnvelopeIntro({ onUnlock }: EnvelopeIntroProps) {
  const [name, setName] = useState('Risi');
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(true);
    // Let the envelope visual opening animation finish before entering
    setTimeout(() => {
      onUnlock(name.trim() || 'Risi');
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#fbf9f4] relative overflow-hidden">
      {/* Decorative Warm background circles for romance and comfort */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-150/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-amber-50/20 blur-3xl pointer-events-none" />
      
      {/* Delicate floating dots/stars in the workspace background */}
      <div className="absolute top-1/4 left-1/5 w-1 h-3 bg-indigo-200/50 rounded-full rotate-45" />
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-amber-200/30 rounded-full" />
      <div className="absolute bottom-1/4 left-1/3 w-3 h-1 bg-blue-200/30 rounded-full -rotate-12" />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -20 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg relative bg-white/40 backdrop-blur-md rounded-3xl p-8 md:p-10 border border-slate-200 shadow-xl"
      >
        {/* Floating Heart Icon at the center-top */}
        <div className="flex justify-center -mt-16 md:-mt-18 mb-6">
          <div className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center border border-slate-200 animate-heart-pulse">
            <Heart className="w-8 h-8 text-blue-900 fill-blue-900/10" />
          </div>
        </div>

        {/* Envelope structure simulation inside card info */}
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-serif text-indigo-950 font-semibold tracking-tight">
            Un detalle para ti
          </h1>
          <p className="mt-2.5 text-neutral-500 font-sans text-sm md:text-base px-2">
            Hecho con mucho mimo, notas mecánicas, música cálida y sentimientos reales.
          </p>
        </div>

        {/* Real-time Interactive Unlocking Envelope Card */}
        <motion.div
          animate={isOpen ? { rotate: -1, scale: 0.98, y: -5 } : {}}
          transition={{ duration: 0.8 }}
          className="bg-[#fcfaf2] border-2 border-amber-900/10 rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-inner burnt-paper-card"
        >
          {/* Burned top decor */}
          <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-b from-[#5c4033] to-transparent" />
          
          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            <div className="space-y-2 text-center">
              <label 
                htmlFor="nickname-input" 
                className="block text-sm font-semibold uppercase tracking-wider text-indigo-950/70 font-sans"
              >
                ¿Cómo te llama tu persona especial?
              </label>
              <p className="text-xs text-neutral-400 font-sans italic">
                (Por ejemplo: Tu apodo cariñoso, o tu nombre)
              </p>
            </div>

            <div className="relative max-w-sm mx-auto">
              <input
                id="nickname-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Escribe tu apodo, mi Risi..."
                className="w-full px-4 py-3 bg-[#fdfbf6] text-neutral-800 border-b-2 border-slate-200 focus:border-blue-900 text-center font-handwritten text-2xl focus:outline-none transition-all placeholder:text-neutral-400"
                maxLength={20}
              />
              <span className="absolute bottom-1 right-2 text-[10px] text-slate-300 pointer-events-none font-mono">
                {20 - name.length}
              </span>
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                className="relative group overflow-hidden px-8 py-3.5 bg-indigo-950 text-white rounded-xl shadow-lg hover:bg-slate-900 transition-all font-sans font-medium flex items-center gap-2 text-sm uppercase tracking-wider cursor-pointer"
              >
                {/* Visual hover sliding highlight */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-700 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500 opacity-20" />
                
                <Mail className="w-4 h-4 text-amber-200 group-hover:rotate-12 transition-transform" />
                <span>Abrir Sobre</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              </button>
            </div>
          </form>

          {/* Delicate ribbon-like stamp overlay */}
          <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full border border-dashed border-amber-900/10 rotate-12 pointer-events-none flex items-center justify-center">
            <span className="text-[10px] font-mono text-amber-900/30 font-semibold uppercase tracking-widest leading-none">
              Para Ti
            </span>
          </div>
        </motion.div>

        {/* Small safe lock disclaimer */}
        <div className="mt-8 text-center text-[11px] text-neutral-400 font-sans uppercase tracking-widest flex items-center justify-center gap-1.5 opacity-60">
          <Check className="w-3.5 h-3.5 text-blue-900" /> <span>Hecho a mano en exclusiva</span>
        </div>
      </motion.div>
    </div>
  );
}
