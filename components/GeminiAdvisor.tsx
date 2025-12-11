import React, { useState } from 'react';
import { Loader2, Sparkles, Send } from 'lucide-react';
import { getFrequencyRecommendation } from '../services/geminiService';
import { GeminiRecommendation } from '../types';

interface GeminiAdvisorProps {
  onRecommendation: (rec: GeminiRecommendation) => void;
}

const GeminiAdvisor: React.FC<GeminiAdvisorProps> = ({ onRecommendation }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError('');
    
    try {
      const rec = await getFrequencyRecommendation(input);
      onRecommendation(rec);
      setInput('');
    } catch (err) {
      setError('Could not connect to the spirit guide. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 glass-panel rounded-2xl mt-8">
      <div className="flex items-center gap-2 mb-4 text-fuchsia-300">
        <Sparkles size={20} />
        <h3 className="font-semibold text-lg">AI Spirit Guide</h3>
      </div>
      <p className="text-sm text-gray-300 mb-4">
        Describe how you are feeling in your own words. The AI will curate a unique frequency recipe and affirmation for you.
      </p>
      
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g., I feel overwhelmed with deadlines and my shoulders are tight..."
          className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3 px-4 pr-12 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-all"
        />
        <button 
          type="submit"
          disabled={loading || !input.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-white"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
        </button>
      </form>
      {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
    </div>
  );
};

export default GeminiAdvisor;
