import React, { useState } from 'react';
import MoodSelector from './components/MoodSelector';
import Player from './components/Player';
import GeminiAdvisor from './components/GeminiAdvisor';
import { MoodCategory, FrequencyPreset, GeminiRecommendation } from './types';
import { FREQUENCY_PRESETS, MOOD_CATEGORIES } from './constants';
import { Wind } from 'lucide-react';

const App: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<MoodCategory | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<FrequencyPreset | null>(null);
  const [customRecommendation, setCustomRecommendation] = useState<GeminiRecommendation | null>(null);

  const handleMoodSelect = (mood: MoodCategory) => {
    setSelectedMood(mood);
    setCustomRecommendation(null); // Reset custom rec when changing moods
    setSelectedPreset(null);
  };

  const handlePresetSelect = (presetId: string) => {
    const preset = FREQUENCY_PRESETS.find(p => p.id === presetId);
    if (preset) {
      setSelectedPreset(preset);
    }
  };

  const handleGeminiRecommendation = (rec: GeminiRecommendation) => {
    setCustomRecommendation(rec);
    setSelectedPreset(rec.suggestedPreset);
  };

  const handleBackToMoods = () => {
    setSelectedMood(null);
    setSelectedPreset(null);
    setCustomRecommendation(null);
  };

  const handleBackToPresets = () => {
    setSelectedPreset(null);
  };

  // Determine background gradient based on mood
  const bgClass = selectedMood 
    ? `bg-gradient-to-br ${selectedMood.gradient}`
    : 'bg-gradient-to-br from-slate-900 via-slate-800 to-black';

  return (
    <div className={`min-h-screen w-full transition-all duration-1000 ${bgClass} text-white flex flex-col`}>
      
      {/* Decorative Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 md:p-10 flex items-center justify-center flex-col">
        <div className="flex items-center gap-3 mb-2">
          <Wind size={32} className="text-teal-400" />
          <h1 className="text-3xl md:text-4xl font-light tracking-wide font-sans">Serenity</h1>
        </div>
        <p className="text-slate-400 text-sm md:text-base font-light">Find your frequency. Heal your mind.</p>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow px-4 pb-10 flex flex-col items-center">
        
        {/* Step 1: Select Mood */}
        {!selectedMood && (
          <div className="w-full max-w-5xl animate-[fadeIn_0.5s_ease-out]">
             <h2 className="text-xl md:text-2xl text-center mb-8 font-light text-slate-200">How are you feeling right now?</h2>
             <MoodSelector 
               selectedMoodId={null} 
               onSelectMood={handleMoodSelect} 
             />
          </div>
        )}

        {/* Step 2: Select Preset (if standard mood) OR Gemini Input (if custom) */}
        {selectedMood && !selectedPreset && (
          <div className="w-full max-w-4xl animate-[fadeIn_0.5s_ease-out]">
            <button 
              onClick={handleBackToMoods}
              className="mb-8 mx-auto block text-slate-400 hover:text-white transition-colors"
            >
              ← Change Mood
            </button>

            {selectedMood.id === 'custom' ? (
              <GeminiAdvisor onRecommendation={handleGeminiRecommendation} />
            ) : (
              <div>
                <h2 className="text-2xl text-center mb-2 font-bold">{selectedMood.label}</h2>
                <p className="text-center text-slate-400 mb-8">Select a frequency to begin therapy</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                  {selectedMood.presets.map(presetId => {
                    const preset = FREQUENCY_PRESETS.find(p => p.id === presetId);
                    if (!preset) return null;
                    return (
                      <button
                        key={preset.id}
                        onClick={() => handlePresetSelect(preset.id)}
                        className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-6 text-left transition-all hover:scale-[1.02] active:scale-95"
                      >
                        <div className={`w-2 h-2 rounded-full ${preset.color} mb-3 shadow-[0_0_10px_currentColor]`}></div>
                        <h3 className="font-semibold text-lg mb-1">{preset.name}</h3>
                        <p className="text-sm text-slate-400">{preset.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Player */}
        {selectedPreset && (
          <Player 
            preset={selectedPreset} 
            affirmation={customRecommendation?.affirmation}
            onBack={selectedMood?.id === 'custom' ? handleBackToMoods : handleBackToPresets}
          />
        )}

      </main>

      <footer className="relative z-10 p-6 text-center text-xs text-slate-600">
        <p>Use headphones for best results with Binaural Beats.</p>
        <p className="mt-1">Not a substitute for professional medical advice.</p>
      </footer>
    </div>
  );
};

export default App;
