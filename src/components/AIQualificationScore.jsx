import React, { useState } from 'react';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { callAnthropicApi } from '../utils/anthropic';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function AIQualificationScore({ lead }) {
  const [scoreData, setScoreData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleScore = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const systemPrompt = "You are a B2B sales qualification expert. Given this lead's details, output a qualification score from 0-100, a one-sentence rationale, and a recommended action (Nurture / Fast-Track / Disqualify). Return only JSON: { \"score\": 85, \"rationale\": \"...\", \"action\": \"Nurture\" }";
      const leadDetails = `Company: ${lead.company}\nContact: ${lead.contact}\nSource: ${lead.source}\nNotes: ${lead.notes || 'None'}`;
      
      const result = await callAnthropicApi(systemPrompt, leadDetails);
      const jsonStr = result.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(jsonStr);
      setScoreData(parsed);
    } catch (err) {
      setError(err.message || 'Failed to generate score.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!scoreData && !isLoading && !error) {
    return (
      <button 
        onClick={handleScore}
        className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 hover:from-purple-600/30 hover:to-blue-600/30 text-purple-400 border border-purple-500/30 rounded-lg py-3 text-sm font-medium transition-colors shadow-sm mb-6"
      >
        <Sparkles className="w-4 h-4" /> Score This Lead with AI
      </button>
    );
  }

  return (
    <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/20 rounded-xl p-5 mb-6 relative overflow-hidden">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-6">
          <Loader2 className="w-8 h-8 text-purple-400 animate-spin mb-3" />
          <p className="text-sm text-purple-300 font-medium">Analyzing lead data points...</p>
        </div>
      ) : error ? (
        <div className="text-red-400 text-sm flex flex-col items-center py-2">
          <AlertCircle className="w-8 h-8 text-red-500/50 mb-2" />
          <p className="mb-3 text-center">{error}</p>
          <button 
            onClick={handleScore} 
            className="px-4 py-1.5 bg-red-500/10 hover:bg-red-500/20 rounded-lg border border-red-500/20 transition-colors"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="relative z-10 animate-in fade-in zoom-in-95 duration-300">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              AI Qualification Score
            </h4>
            <span className={cn(
              "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
              scoreData.action === 'Fast-Track' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
              scoreData.action === 'Disqualify' ? "bg-red-500/10 text-red-400 border-red-500/20" :
              "bg-blue-500/10 text-blue-400 border-blue-500/20"
            )}>
              {scoreData.action}
            </span>
          </div>
          
          <div className="flex items-end gap-5 mb-4">
            <div className="text-5xl font-bold text-white tracking-tighter leading-none">
              {scoreData.score}
              <span className="text-xl text-textMuted font-normal ml-1">/100</span>
            </div>
            <div className="flex-1 h-3 bg-surfaceHover rounded-full overflow-hidden mb-2">
              <div 
                className={cn(
                  "h-full rounded-full transition-all duration-1000",
                  scoreData.score >= 70 ? "bg-emerald-500" :
                  scoreData.score >= 40 ? "bg-yellow-500" : "bg-red-500"
                )}
                style={{ width: `${scoreData.score}%` }}
              />
            </div>
          </div>
          
          <div className="bg-background/50 p-4 rounded-lg border border-border/50">
            <h5 className="text-[10px] text-textMuted uppercase tracking-wider font-semibold mb-1">AI Rationale</h5>
            <p className="text-sm text-text">
              {scoreData.rationale}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
