import React, { useState, useEffect, useRef } from 'react';
import { RomanticCard } from '../types';
import { RotateCcw, Heart, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface BurntPaperCardProps {
  card: RomanticCard;
  isExpanded: boolean;
  onExpandedToggle: () => void;
}

export default function BurntPaperCard({ card, isExpanded, onExpandedToggle }: BurntPaperCardProps) {
  const [revealedText, setRevealedText] = useState('');
  const [typingComplete, setTypingComplete] = useState(false);
  const typingTimerRef = useRef<any>(null);

  // Restart typing animation when expanded
  useEffect(() => {
    if (isExpanded && card.text) {
      setRevealedText('');
      setTypingComplete(false);
      
      let index = 0;
      const fullText = card.text;
      
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);

      typingTimerRef.current = setInterval(() => {
        if (index < fullText.length) {
          setRevealedText((prev) => prev + fullText.charAt(index));
          index++;
        } else {
          setTypingComplete(true);
          if (typingTimerRef.current) clearInterval(typingTimerRef.current);
        }
      }, 35); // 35ms per character creates a smooth romantic rhythm
    } else {
      // Clear timers and reset if collapsed
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      setRevealedText('');
      setTypingComplete(false);
    }

    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    };
  }, [isExpanded, card.text]);

  const handleSkipTyping = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    if (card.text) {
      setRevealedText(card.text);
      setTypingComplete(true);
    }
  };

  const handleResetTyping = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRevealedText('');
    setTypingComplete(false);
    let index = 0;
    const fullText = card.text || '';
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);

    typingTimerRef.current = setInterval(() => {
      if (index < fullText.length) {
        setRevealedText((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        setTypingComplete(true);
        if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      }
    }, 35);
  };

  return (
    <motion.div
      onClick={onExpandedToggle}
      className={`relative w-full cursor-pointer overflow-hidden rounded-3xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ${
        isExpanded ? 'shadow-2xl border-2 border-amber-900/40' : 'shadow-md border border-slate-200'
      } burnt-paper-card`}
      style={{
        transformOrigin: 'center'
      }}
    >
      {/* Scorched burned-line effect along top & bottom edges */}
      <div className="absolute top-0 left-0 right-0 h-[6px] bg-gradient-to-b from-[#402a1d] via-[#a3795c]/40 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[6px] bg-gradient-to-t from-[#402a1d] via-[#a3795c]/40 to-transparent pointer-events-none" />
      
      {/* Interactive singed spots near corners to represent ancient paper */}
      <div className="absolute -top-6 -left-6 w-12 h-12 rounded-full bg-gradient-to-br from-[#1d1109] via-[#4a2e1b] to-transparent opacity-15" />
      <div className="absolute -bottom-6 -right-6 w-12 h-12 rounded-full bg-gradient-to-tl from-[#1d1109] via-[#4a2e1b] to-transparent opacity-15" />

      {/* Main card inner content */}
      <div className="p-6 md:p-8 flex flex-col h-full z-10 relative">
        
        {/* Header containing Title & Metadata */}
        {card.title && (
          <div className="mb-4">
            <span className="text-xs uppercase tracking-widest font-mono text-neutral-500 flex items-center gap-1.5 font-sans">
              <Calendar className="w-3 h-3 text-[#1a2a3a]/60" /> {card.date || 'Siempre'}
            </span>
            <h3 className="text-2xl md:text-3xl font-serif font-light text-[#1a2a3a] mt-1 pb-1">
              {card.title}
            </h3>
            <div className="w-16 h-[2px] bg-gradient-to-r from-[#8b5a2b] to-transparent mt-1" />
          </div>
        )}

        {/* Polaroid image illustration centered */}
        {card.image && (
          <div 
            className="my-3 mx-auto max-w-[260px] md:max-w-[320px] bg-[#fefcf8] p-3 shadow-lg border border-neutral-200/50 rounded-sm rotate-1 hover:rotate-0 transition-transform duration-300"
            onClick={(e) => isExpanded && e.stopPropagation()} // Stop toggle when touching polaroid
          >
            <div className="relative aspect-4/3 overflow-hidden rounded bg-slate-100 border border-neutral-100">
              <img 
                src={card.image} 
                alt={card.title || 'Ilustración con mimo'} 
                className="w-full h-full object-cover grayscale-15 hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#8c5a2b]/5 to-transparent pointer-events-none" />
              {/* Scorched delicate spot overlay inside image */}
              <div className="absolute bottom-2 left-2 w-3 h-3 bg-[#4a2e1b]/20 blur-sm rounded-full pointer-events-none" />
            </div>
            {/* Polaroid handwritten captions */}
            <p className="font-handwritten text-center text-lg text-neutral-700 pt-2.5 mt-0.5 border-t border-neutral-100 tracking-wide">
              {card.title || 'Contigo, mi amor'}
            </p>
          </div>
        )}

        {/* Handwritten text (reveals letter-by-letter) */}
        {card.text && (
          <div className="mt-2 flex-grow flex flex-col justify-end">
            <div className={`relative p-2.5 rounded-xl transition-all duration-300 min-h-[90px] ${
              isExpanded 
                ? 'bg-[#8b5a2b]/[1.5%] shadow-inner border border-[#d4c4b5]/30' 
                : 'bg-transparent'
            }`}>
              
              {/* Background school lines helper for true handwritten style! */}
              <div className={`absolute inset-0 paper-lines pointer-events-none ${isExpanded ? 'opacity-80' : 'opacity-0'} transition-opacity duration-500`} />

              <p className={`font-handwritten text-xl md:text-2xl text-[#1a2a3a]/90 leading-relaxed relative z-10 ${
                isExpanded ? 'whitespace-pre-line' : 'line-clamp-2 md:line-clamp-3'
              }`}>
                {isExpanded ? revealedText : card.text}
                
                {/* Custom glowing cursor when typing is active */}
                {isExpanded && !typingComplete && (
                  <span className="inline-block w-2.5 h-4 ml-0.5 bg-[#1a2a3a] animate-pulse rounded-sm" />
                )}
              </p>
            </div>

            {/* Little utility row underneath typing message */}
            {isExpanded && (
              <div className="flex items-center justify-between mt-4 z-20" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center gap-2">
                  {!typingComplete ? (
                    <button
                      onClick={handleSkipTyping}
                      className="px-3 py-1 text-xs rounded-full bg-[#8b5a2b]/10 text-[#8b5a2b] hover:bg-[#8b5a2b]/20 font-sans font-medium transition-colors cursor-pointer"
                    >
                      Revelar completo
                    </button>
                  ) : (
                    <button
                      onClick={handleResetTyping}
                      className="p-1 px-2.5 rounded-full bg-[#1a2a3a]/5 text-[#1a2a3a]/70 hover:bg-[#1a2a3a]/10 hover:text-[#1a2a3a] flex items-center gap-1.5 text-xs font-sans transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Releer poco a poco
                    </button>
                  )}
                </div>

                {card.author && (
                  <span className="font-cursive text-3.5xl font-bold pr-2 text-[#1a2a3a] block transform -rotate-1 select-none">
                    {card.author}
                  </span>
                )}
              </div>
            )}
            
            {/* Standard "Tap to unfold" footer prompt when card is closed */}
            {!isExpanded && (
              <div className="flex items-center justify-between mt-3 text-xs text-neutral-400 font-sans hover:text-slate-600 group">
                <span className="flex items-center gap-1 text-slate-450">
                  <Heart className="w-3.5 h-3.5 text-red-450 fill-red-450/10 group-hover:scale-125 transition-transform" /> Toca para leer
                </span>
                {card.author && (
                  <span className="font-cursive text-2.5xl text-[#8b5a2b] opacity-80 select-none">
                    {card.author}
                  </span>
                )}
              </div>
            )}

          </div>
        )}

      </div>
    </motion.div>
  );
}
