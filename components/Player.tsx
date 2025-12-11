import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, Info, ArrowLeft, Headphones } from 'lucide-react';
import { FrequencyPreset, FrequencyType } from '../types';
import { audioEngine } from '../services/audioEngine';
import WaveVisualizer from './WaveVisualizer';

interface PlayerProps {
  preset: FrequencyPreset;
  affirmation?: string;
  onBack: () => void;
}

const Player: React.FC<PlayerProps> = ({ preset, affirmation, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    // Stop audio when component unmounts or preset changes
    return () => {
      audioEngine.stop();
    };
  }, [preset]);

  const togglePlay = () => {
    if (isPlaying) {
      audioEngine.stop();
    } else {
      audioEngine.play(preset.type, preset.baseFrequency, preset.beatFrequency);
      audioEngine.setVolume(volume);
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    audioEngine.setVolume(newVol);
  };

  return (
    <div className="max-w-2xl mx-auto w-full animate-[fadeIn_0.5s_ease-out]">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center text-slate-400 hover:text-white transition-colors gap-2 text-sm font-medium"
      >
        <ArrowLeft size={16} /> Back to Categories
      </button>

      <div className="glass-panel rounded-3xl p-8 relative overflow-hidden">
        {/* Dynamic Background Glow based on preset color */}
        <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${preset.color.replace('bg-', 'from-').replace('400', '500')} to-transparent opacity-75`}></div>
        
        <div className="relative z-10 flex flex-col items-center text-center">
          
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${preset.color} bg-opacity-20 shadow-[0_0_30px_rgba(255,255,255,0.1)]`}>
             <Headphones size={40} className="text-white opacity-90" />
          </div>

          <h2 className="text-3xl font-bold mb-2 text-white">{preset.name}</h2>
          <p className="text-slate-300 mb-6 max-w-md">{preset.description}</p>

          {affirmation && (
            <div className="mb-8 p-4 bg-white/5 rounded-xl border border-white/10 max-w-lg">
              <p className="italic font-serif text-lg text-fuchsia-200">"{affirmation}"</p>
            </div>
          )}

          {/* Visualizer */}
          <div className="w-full mb-8 bg-black/20 rounded-xl overflow-hidden border border-white/5 relative h-32 md:h-48 flex items-center justify-center">
            <WaveVisualizer isPlaying={isPlaying} />
             {preset.type === FrequencyType.BINAURAL_BEAT && (
               <div className="absolute top-2 right-2 text-xs bg-black/40 px-2 py-1 rounded text-slate-400">
                 Binaural • Headphones Required
               </div>
             )}
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center gap-6 w-full max-w-xs">
            
            <button
              onClick={togglePlay}
              className={`
                w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300
                shadow-lg hover:shadow-2xl hover:scale-110 active:scale-95
                ${isPlaying ? 'bg-rose-500 hover:bg-rose-600' : 'bg-emerald-500 hover:bg-emerald-600'}
              `}
            >
              {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
            </button>

            <div className="flex items-center gap-3 w-full">
              <Volume2 size={20} className="text-slate-400" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>
          </div>

          {/* Technical Info Toggle */}
          <button 
            onClick={() => setShowInfo(!showInfo)}
            className="mt-8 text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1 transition-colors"
          >
            <Info size={12} /> Technical Details
          </button>
          
          {showInfo && (
            <div className="mt-4 text-xs text-slate-400 bg-slate-900/50 p-4 rounded-lg text-left w-full">
              <p><span className="font-semibold text-slate-300">Type:</span> {preset.type === FrequencyType.PURE_TONE ? 'Pure Tone (Sine Wave)' : 'Binaural Beat'}</p>
              <p><span className="font-semibold text-slate-300">Carrier Frequency:</span> {preset.baseFrequency} Hz</p>
              {preset.beatFrequency && (
                 <p><span className="font-semibold text-slate-300">Beat Frequency:</span> {preset.beatFrequency} Hz (Delta/Theta range)</p>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Player;
