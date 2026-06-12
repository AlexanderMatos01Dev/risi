import React, { useState, useEffect, useRef } from 'react';
import { RomanticCard } from './types';
import EnvelopeIntro from './components/EnvelopeIntro';
import BurntPaperCard from './components/BurntPaperCard';
import { Heart, Sparkles, Feather, Volume2, VolumeX, Reply, Music, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ROMANTIC_LETTERS } from './data/romanticLetters';

const DEFAULT_CARDS: RomanticCard[] = ROMANTIC_LETTERS;

export default function App() {
  const [nickname, setNickname] = useState<string | null>(null);
  const [cards, setCards] = useState<RomanticCard[]>([]);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  
  // Background Music State
  const [isBgMusicPlaying, setIsBgMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5); // Default 50% volume ("mitad de volumen")
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load nickname and cards from storage
  useEffect(() => {
    const savedName = localStorage.getItem('carta-nickname');
    if (savedName) {
      setNickname(savedName);
    }
    setCards(DEFAULT_CARDS);
  }, []);

  // Autoplay and click/touch interaction-based playback trigger
  useEffect(() => {
    if (nickname && audioRef.current) {
      audioRef.current.volume = volume;
      
      const playSong = () => {
        if (audioRef.current) {
          audioRef.current.play()
            .then(() => {
              setIsBgMusicPlaying(true);
            })
            .catch((err) => {
              console.log("Autoplay waiting for first interaction/click:", err);
            });
        }
      };

      // 1. Attempt to play immediately
      playSong();

      // 2. Add fallback event listeners to play on first user tap/scroll/click
      const handleFirstInteraction = () => {
        playSong();
        cleanup();
      };

      const cleanup = () => {
        document.removeEventListener('click', handleFirstInteraction);
        document.removeEventListener('touchstart', handleFirstInteraction);
        document.removeEventListener('keydown', handleFirstInteraction);
      };

      document.addEventListener('click', handleFirstInteraction);
      document.addEventListener('touchstart', handleFirstInteraction);
      document.addEventListener('keydown', handleFirstInteraction);

      return cleanup;
    }
  }, [nickname]);

  const handleUnlock = (name: string) => {
    setNickname(name);
    localStorage.setItem('carta-nickname', name);
  };

  const handleToggleBgMusic = () => {
    if (!audioRef.current) return;
    if (isBgMusicPlaying) {
      audioRef.current.pause();
      setIsBgMusicPlaying(false);
    } else {
      audioRef.current.volume = volume;
      audioRef.current.play()
        .then(() => setIsBgMusicPlaying(true))
        .catch(err => console.log("Manual play error:", err));
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
  };

  const handleResetLetters = () => {
    if (window.confirm('¿Quieres reiniciar todas las cartas y apodos para vivir la experiencia inicial?')) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsBgMusicPlaying(false);
      localStorage.clear();
      setNickname(null);
      setCards(DEFAULT_CARDS);
      setExpandedCardId(null);
    }
  };

  // If envelope is locked, show the entrance
  if (!nickname) {
    return (
      <AnimatePresence mode="wait">
        <EnvelopeIntro key="envelope" onUnlock={handleUnlock} />
      </AnimatePresence>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdfaf5] text-slate-800 pb-16 selection:bg-[#1a2a3a]/10 flex flex-col relative overflow-x-hidden">
      
      {/* Local static element downloaded from the public Google Drive link of Jungkook's "Still With You" */}
      <audio 
        ref={audioRef}
        src="/still-with-you.mp3"
        preload="auto"
        autoPlay
        loop
      />

      {/* Background decoration with requested Natural Tones organic shapes */}
      <div className="absolute top-[-100px] left-[-100px] w-96 h-96 organic-shape opacity-40 pointer-events-none" />
      <div className="absolute bottom-[-50px] right-[-50px] w-120 h-120 organic-shape opacity-30 pointer-events-none" />

      {/* Header containing Para: nickname and Jungkook Still With You global player */}
      <header className="sticky top-0 z-30 bg-[#fdfaf5]/85 backdrop-blur-md border-b border-[#1a2a3a]/5 px-4 py-3 sm:px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#1a2a3a]/5 flex items-center justify-center border border-[#1a2a3a]/10">
              <Feather className="w-4.5 h-4.5 text-[#1a2a3a]" />
            </div>
            <div>
              <p className="text-sm font-sans font-semibold text-[#1a2a3a]">Para: {nickname}</p>
            </div>
          </div>

          {/* Reproductor básico (Basic Music Player) */}
          <div className="flex items-center gap-3 bg-white/70 border border-slate-200 rounded-full px-4 py-1.5 shadow-sm max-w-[280px] sm:max-w-xs flex-1 sm:flex-initial">
            <button
              onClick={handleToggleBgMusic}
              className={`p-1.5 rounded-full flex items-center justify-center transition-all ${
                isBgMusicPlaying 
                  ? 'bg-indigo-950 text-white' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              title={isBgMusicPlaying ? "Pausar música" : "Reproducir música"}
              aria-label="Controles"
            >
              {isBgMusicPlaying ? (
                <Pause className="w-3 h-3" />
              ) : (
                <Play className="w-3 h-3 translate-x-0.5" />
              )}
            </button>

            <div className="flex-1 min-w-0 font-sans text-left">
              <p className="text-[10px] font-bold text-slate-800 truncate flex items-center gap-1">
                Still With You
              </p>
              <p className="text-[8px] text-slate-500 font-medium truncate">
                Jungkook (BTS)
              </p>
            </div>

            {/* Simple Volume Bar at exactly 50% by default */}
            <div className="flex items-center gap-1">
              <button 
                onClick={() => handleVolumeChange(volume > 0 ? 0 : 0.5)}
                className="text-slate-500 hover:text-slate-800 transition-colors"
              >
                {volume > 0 ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-10 sm:w-16 h-1 accent-indigo-950 cursor-pointer"
                title="Volumen"
              />
            </div>
          </div>

          <button
            onClick={handleResetLetters}
            className="p-2 rounded-full text-slate-400 hover:text-[#1a2a3a] hover:bg-white/60 transition-colors cursor-pointer shrink-0"
            title="Volver a empezar / Reiniciar apodo"
            aria-label="Reiniciar apodo"
          >
            <Reply className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Body Grid */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-10 flex-grow">
        
        {/* Title area with beautifully simple visual greeting strictly for Risi */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-5xl sm:text-6.5xl lg:text-7xl font-light italic text-[#1a2a3a] leading-none select-none font-serif">
            Para {nickname}
          </h2>
        </div>

        {/* Dynamic Card Dashboard Section */}
        <div className="relative">
          <AnimatePresence mode="popLayout">
            {/* Expanded fullscreen focused overlay modal for immersive typewriter reading */}
            {expandedCardId && (
              <div key="overlay" className="fixed inset-0 z-50 bg-[#111827]/40 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 15 }}
                  className="w-full max-w-2xl bg-[#fdfbf7] rounded-3xl overflow-hidden shadow-2xl relative"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Absolute close button */}
                  <button
                    onClick={() => setExpandedCardId(null)}
                    className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-white/75 backdrop-blur border border-slate-200/90 text-slate-650 hover:text-[#1a2a3a] hover:border-slate-350 transition-all font-sans text-xs uppercase tracking-wider shadow-sm cursor-pointer"
                  >
                    Guardar Carta
                  </button>

                  <div className="max-h-[85vh] overflow-y-auto">
                    {cards.find(c => c.id === expandedCardId) && (
                      <div className="relative">
                        <BurntPaperCard
                          card={cards.find(c => c.id === expandedCardId)!}
                          isExpanded={true}
                          onExpandedToggle={() => setExpandedCardId(null)}
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Cards grid list view with soft scroll loading animations */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 min-h-[200px]"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.08
                }
              }
            }}
          >
            {cards.map((card) => {
              const isFocussed = expandedCardId === card.id;
              return (
                <motion.div
                  key={card.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { 
                      opacity: isFocussed ? 0.35 : 1, 
                      y: 0,
                      transition: { type: 'spring', stiffness: 85, damping: 15 }
                    }
                  }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="w-full"
                >
                  <BurntPaperCard
                    card={card}
                    isExpanded={false}
                    onExpandedToggle={() => {
                      setExpandedCardId(card.id);
                    }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Empty status check */}
        {cards.length === 0 && (
          <div className="text-center py-20 bg-white/40 border border-dashed border-slate-200 rounded-3xl text-neutral-400 p-8">
            <Heart className="w-12 h-12 text-slate-350 mx-auto mb-3" />
            <p className="text-sm font-sans">No hay cartas guardadas.</p>
          </div>
        )}

      </main>

      {/* Footer credits and details */}
      <footer className="mt-20 border-t border-amber-900/5 pt-8 text-center px-4">
        <p className="text-xs uppercase tracking-widest text-slate-400 font-sans flex items-center justify-center gap-1.5">
          Con todo mi cariño para ti <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400/20" />
        </p>
        <p className="text-[10px] font-mono text-slate-350 mt-1">
          Cartas Interactivas • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
