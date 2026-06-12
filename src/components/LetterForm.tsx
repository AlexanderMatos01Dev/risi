import React, { useState } from 'react';
import { RomanticCard, CardAudio } from '../types';
import { Calendar, Image as ImageIcon, Music, Heart, Sparkles, Smile } from 'lucide-react';

interface LetterFormProps {
  onAddCard: (card: RomanticCard) => void;
  onClose: () => void;
}

export default function LetterForm({ onAddCard, onClose }: LetterFormProps) {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [date, setDate] = useState('En la noche del 6/10/2026 pensando en ti');
  const [author, setAuthor] = useState('Ale');
  const [audioType, setAudioType] = useState<'piano' | 'chimes' | 'heartbeat' | 'melody'>('piano');
  const [imagePreset, setImagePreset] = useState<string>('coffee');
  const [customImageURL, setCustomImageURL] = useState('');

  // Fixed romantic templates
  const AUDIO_PRESETS: { type: 'piano' | 'chimes' | 'heartbeat' | 'melody'; label: string; desc: string }[] = [
    { type: 'piano', label: 'Cajita de Música', desc: 'Melodía a piano suave, dulce y soñadora.' },
    { type: 'chimes', label: 'Campanas del Viento', desc: 'Dings altos cristalinos flotando en el aire.' },
    { type: 'heartbeat', label: 'Latido Latiendo', desc: 'Latido profundo y sincrónico del corazón.' },
    { type: 'melody', label: 'Marea Celestial', desc: 'Arpegios que suben y bajan como olas.' }
  ];

  const IMAGE_PRESETS = [
    {
      id: 'coffee',
      label: 'Café Caliente',
      url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
      desc: 'Tazas calientes, vapor y un ambiente reconfortante.'
    },
    {
      id: 'stars',
      label: 'Noche Estrellada',
      url: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=600&auto=format&fit=crop',
      desc: 'Paisaje estrellado bajo una luna suave dorada.'
    },
    {
      id: 'vinyl',
      label: 'Tocadiscos Retro',
      url: 'https://images.unsplash.com/photo-1539628390771-e231e28798e1?q=80&w=600&auto=format&fit=crop',
      desc: 'Elegancia clásica de discos de vinilo flotantes.'
    },
    {
      id: 'sunset',
      label: 'Olas Doradas',
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop',
      desc: 'Atardecer cálido y pacífico junto a orillas del mar.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;

    // Pick correct image URL
    let finalImageUrl = '';
    if (imagePreset === 'custom') {
      finalImageUrl = customImageURL.trim() || IMAGE_PRESETS[0].url;
    } else {
      const selected = IMAGE_PRESETS.find(p => p.id === imagePreset);
      finalImageUrl = selected ? selected.url : IMAGE_PRESETS[0].url;
    }

    // Match audio label
    const audioLabel = AUDIO_PRESETS.find(a => a.type === audioType)?.label || 'Sintonía Dulce';

    const newCard: RomanticCard = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      text: text.trim(),
      date: date.trim() || new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }),
      author: author.trim() || 'Tu Novio',
      image: finalImageUrl,
      audio: {
        type: audioType,
        label: audioLabel
      },
      isCustom: true,
      colorTheme: {
        accent: 'text-blue-900',
        borderAccent: 'border-blue-200',
        glow: 'shadow-blue-500/10',
        bgLight: 'bg-blue-50/20'
      }
    };

    onAddCard(newCard);
    onClose();
  };

  return (
    <div className="bg-[#fdfbf6] p-6 md:p-8 rounded-3xl border border-amber-900/10 shadow-xl burnt-paper-card max-h-[85vh] overflow-y-auto">
      {/* Burned paper header effect */}
      <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-b from-[#6c4835] via-[#a3795c]/20 to-transparent" />
      
      <div className="flex justify-between items-center pb-4 border-b border-amber-900/10 mb-6">
        <div>
          <h3 className="text-2xl font-serif text-indigo-950 font-semibold flex items-center gap-2">
            <Heart className="w-5 h-5 text-blue-900 fill-blue-900/15" /> Escribir Nueva Carta
          </h3>
          <p className="text-xs text-neutral-500 font-sans mt-1">
            Redacta un momento, elige un fondo, asóciale música e inmortalízalo con mimo.
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-neutral-400 hover:text-indigo-950 font-sans text-sm px-3 py-1.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
        >
          Cerrar
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Title input */}
        <div className="space-y-1.5">
          <label className="block text-xs uppercase tracking-widest font-semibold font-sans text-indigo-900">
            Título de la Carta
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Aquel paseo nocturno... / Razones por las que te amo"
            className="w-full px-4 py-2.5 bg-[#fdfdfc] border border-neutral-300 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 rounded-xl font-serif text-lg text-neutral-800 placeholder:text-neutral-300 focus:outline-none"
          />
        </div>

        {/* Text Area */}
        <div className="space-y-1.5">
          <label className="block text-xs uppercase tracking-widest font-semibold font-sans text-indigo-900">
            Tu Mensaje Especial (Saldrá poco a poco)
          </label>
          <textarea
            required
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escribe lo que sientes, cariño... Las palabras se revelarán de forma gradual con máquina de escribir."
            className="w-full px-4 py-3 bg-[#fdfdfc] border border-neutral-300 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 rounded-xl font-handwritten text-xl text-neutral-800 placeholder:text-neutral-300 focus:outline-none"
          />
        </div>

        {/* Grid of metadata inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs uppercase tracking-widest font-semibold font-sans text-indigo-900 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-neutral-400" /> Fecha del recuerdo
            </label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="Ej: 14 de Febrero, o 'Para Siempre'"
              className="w-full px-4 py-2.5 bg-[#fdfdfc] border border-neutral-300 focus:ring-1 focus:ring-blue-900 focus:border-blue-900 rounded-xl font-sans text-sm text-neutral-800 placeholder:text-neutral-300 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs uppercase tracking-widest font-semibold font-sans text-indigo-900 flex items-center gap-1">
              <Smile className="w-3.5 h-3.5 text-neutral-400" /> Firma del Autógrafo
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Ej: Con amor, tu novio / Solo Yo"
              className="w-full px-4 py-2.5 bg-[#fdfdfc] border border-neutral-300 focus:ring-1 focus:ring-blue-900 focus:border-blue-900 rounded-xl font-sans text-sm text-neutral-800 placeholder:text-neutral-300 focus:outline-none"
            />
          </div>
        </div>

        {/* Image Presets Selector */}
        <div className="space-y-3">
          <label className="block text-xs uppercase tracking-widest font-semibold font-sans text-indigo-900 flex items-center gap-1">
            <ImageIcon className="w-4 h-4 text-neutral-400" /> Ilustración de Fondo
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {IMAGE_PRESETS.map((preset) => (
              <div
                key={preset.id}
                onClick={() => setImagePreset(preset.id)}
                className={`cursor-pointer group rounded-xl overflow-hidden p-1.5 border transition-all ${
                  imagePreset === preset.id 
                    ? 'border-blue-900 bg-blue-50/20 shadow-md ring-1 ring-blue-900/10' 
                    : 'border-neutral-200 hover:border-neutral-300 bg-[#fdfdfc]'
                }`}
              >
                <div className="aspect-4/3 rounded-lg overflow-hidden position-relative">
                  <img 
                    src={preset.url} 
                    alt={preset.label} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-1 pt-1.5">
                  <p className="text-xs font-semibold text-neutral-800">{preset.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Option for custom image url to bypass standard previews */}
          <div className="mt-2.5 flex items-center gap-2">
            <input
              type="checkbox"
              id="enable-custom-img"
              checked={imagePreset === 'custom'}
              onChange={() => setImagePreset(imagePreset === 'custom' ? 'coffee' : 'custom')}
              className="rounded text-blue-950 focus:ring-blue-900 cursor-pointer"
            />
            <label htmlFor="enable-custom-img" className="text-xs text-neutral-600 font-sans cursor-pointer select-none">
              Quiero utilizar un enlace de imagen personalizado propio
            </label>
          </div>

          {imagePreset === 'custom' && (
            <input
              type="url"
              required
              value={customImageURL}
              onChange={(e) => setCustomImageURL(e.target.value)}
              placeholder="Pega la URL de tu imagen de internet, ej: https://unsplash.com/..."
              className="w-full px-4 py-2 bg-[#fdfdfc] border border-neutral-300 focus:border-blue-900 rounded-xl font-sans text-xs text-neutral-800 placeholder:text-neutral-300 focus:outline-none"
            />
          )}
        </div>

        {/* Audio selector */}
        <div className="space-y-3">
          <label className="block text-xs uppercase tracking-widest font-semibold font-sans text-indigo-900 flex items-center gap-1">
            <Music className="w-4 h-4 text-neutral-400" /> Sintonía de Audio de Acompañamiento
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {AUDIO_PRESETS.map((audio) => (
              <div
                key={audio.type}
                onClick={() => setAudioType(audio.type)}
                className={`cursor-pointer p-3.5 rounded-xl border transition-all ${
                  audioType === audio.type 
                    ? 'border-blue-900 bg-blue-50/10 shadow-inner' 
                    : 'border-neutral-200 hover:border-neutral-300 bg-[#fdfdfc]'
                }`}
              >
                <p className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${audioType === audio.type ? 'bg-blue-900' : 'bg-slate-350'}`} />
                  {audio.label}
                </p>
                <p className="text-[10px] text-neutral-400 font-sans mt-0.5">{audio.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Actions */}
        <div className="pt-4 flex items-center justify-end gap-3 border-t border-amber-900/10">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-xs uppercase tracking-wider text-neutral-500 font-sans font-medium rounded-xl hover:bg-neutral-100 transition-colors border border-transparent cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-950 text-white rounded-xl shadow-lg hover:bg-slate-900 transition-colors font-sans text-xs font-semibold uppercase tracking-widest flex items-center gap-2 cursor-pointer"
          >
            Guardar Recuerdo <Sparkles className="w-3.5 h-3.5 text-amber-200" />
          </button>
        </div>

      </form>
    </div>
  );
}
