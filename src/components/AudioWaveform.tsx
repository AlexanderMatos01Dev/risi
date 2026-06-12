import { useEffect, useRef } from 'react';
import { audioSynth } from '../utils/audioSynth';

interface AudioWaveformProps {
  isPlaying: boolean;
  color: string; // Tailwind accent color hex representation or general style
}

export default function AudioWaveform({ isPlaying, color }: AudioWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth * window.devicePixelRatio;
        canvas.height = 64 * window.devicePixelRatio; // Fixed cozy height
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Dynamic wave phase
    let phase = 0;

    const draw = () => {
      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.height / window.devicePixelRatio;
      
      ctx.clearRect(0, 0, width, height);

      // Extract real audio frequencies or fall back to beautiful organic curves if ctx was just started
      const analyser = audioSynth.getAnalyser();
      let dataArray = new Uint8Array(0);
      let amplitudeFactor = 0;

      if (analyser && isPlaying) {
        dataArray = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteTimeDomainData(dataArray);
        amplitudeFactor = 1.0;
      } else if (isPlaying) {
        // Fallback simulation in case of slow browser initialization
        amplitudeFactor = 0.5;
      }

      // Draw horizontal baseline
      const centerY = height / 2;
      
      // We will draw MULTIPLE overlapping lines with different transparencies for an organic, handcrafted look
      const lineGlow = isPlaying ? 'rgba(30, 64, 175, 0.35)' : 'rgba(30, 64, 175, 0.12)';
      const lineCore = isPlaying ? '#1e3a8a' : '#2b4c7e';
      
      // Secondary supporting line for rich visual depth (blue shades)
      ctx.beginPath();
      ctx.strokeStyle = lineGlow;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([2, 4]); // Dotted retro layout
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();
      ctx.setLineDash([]); // Reset

      // Primary live wavy line
      ctx.beginPath();
      ctx.strokeStyle = lineCore;
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      phase += isPlaying ? 0.08 : 0.02;

      // Draw points along the line
      const pointsCount = 100;
      for (let i = 0; i <= pointsCount; i++) {
        const x = (i / pointsCount) * width;
        
        // Base sine wave mathematical modeling
        let waveHeight = 0;
        
        if (isPlaying) {
          // Dynamic amplitude from the analyzer!
          if (dataArray.length > 0) {
            const index = Math.floor((i / pointsCount) * dataArray.length);
            // Translate range 0-255 to -1 to 1
            const audioVal = (dataArray[index] - 128) / 128; 
            waveHeight = audioVal * (height * 0.45);
          } else {
            // Simulated sine wave
            const s1 = Math.sin(i * 0.15 - phase) * 12;
            const s2 = Math.cos(i * 0.3 + phase * 0.5) * 6;
            waveHeight = (s1 + s2) * amplitudeFactor;
          }
          
          // Dampen at the absolute left and right ends (fade to flat ends)
          const edgeDampening = Math.sin((i / pointsCount) * Math.PI);
          waveHeight *= edgeDampening;

        } else {
          // Sleeping/paused heartbeat wave (mostly flat, with a tiny cute bump in the center)
          // Represents a resting lover's heart
          const centerX = width / 2;
          const distFromCenter = Math.abs(x - centerX);
          if (distFromCenter < 24) {
            // Heartbeat spike sequence
            const relativeOffset = (x - (centerX - 24)) / 48; // 0 to 1
            const heartbeatSpike = Math.sin(relativeOffset * Math.PI * 4 - Math.PI/2) * 5;
            waveHeight = heartbeatSpike * Math.sin(relativeOffset * Math.PI); // Dampen at the edges of the box
          } else {
            waveHeight = 0;
          }
        }

        const y = centerY + waveHeight;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Overlap a warm glowing ambient dot that travels along the live wave line
      if (isPlaying) {
        const dotProgress = (phase * 8) % width;
        // Sample height at dotProgress
        const dotIndex = Math.floor((dotProgress / width) * pointsCount);
        let dotY = centerY;
        
        if (dataArray.length > 0) {
          const index = Math.floor((dotIndex / pointsCount) * dataArray.length);
          const audioVal = (dataArray[index] - 128) / 128;
          dotY += audioVal * (height * 0.45) * Math.sin((dotIndex / pointsCount) * Math.PI);
        } else {
          dotY += (Math.sin(dotIndex * 0.15 - phase) * 12) * Math.sin((dotIndex / pointsCount) * Math.PI);
        }

        ctx.beginPath();
        ctx.fillStyle = '#0f172a'; // Deep charcoal dot
        ctx.arc(dotProgress, dotY, 4, 0, Math.PI * 2);
        ctx.fill();

        // Plus subtle glowing aura
        ctx.beginPath();
        ctx.fillStyle = 'rgba(59, 130, 246, 0.4)';
        ctx.arc(dotProgress, dotY, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, color]);

  return (
    <div className="relative w-full h-16 bg-blue-900/[0.02] border border-blue-900/5 rounded-xl overflow-hidden px-1 py-1 flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full opacity-80" />
      <span id="wave-idle-label" className="absolute bottom-1 right-2 text-[10px] font-mono uppercase tracking-widest text-slate-400">
        {isPlaying ? 'Live Synth Signal' : 'Sintonía en Pausa'}
      </span>
    </div>
  );
}
