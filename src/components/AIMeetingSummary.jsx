import React, { useState } from 'react';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { callAnthropicApi } from '../utils/anthropic';

export default function AIMeetingSummary() {
  const [rawNotes, setRawNotes] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!rawNotes.trim()) return;
    setIsLoading(true);
    setError('');
    
    try {
      const systemPrompt = "You are a B2B sales assistant. Given raw meeting notes, produce a structured summary with: Key Discussion Points, Action Items, Stakeholder Sentiment, and Recommended Next Steps. Be concise and professional.";
      const result = await callAnthropicApi(systemPrompt, rawNotes);
      setSummary(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-500/20 rounded-xl p-5 relative overflow-hidden group hover:border-blue-500/30 transition-colors">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
        <Sparkles className="w-32 h-32 text-blue-400" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-blue-400" />
          <h4 className="text-sm font-semibold text-white">AI Meeting Summary</h4>
        </div>

        {!summary ? (
          <div className="space-y-3">
            <textarea 
              value={rawNotes}
              onChange={(e) => setRawNotes(e.target.value)}
              placeholder="Paste raw meeting notes or transcript here..."
              className="w-full bg-background border border-border rounded-lg p-3 text-sm text-text focus:outline-none focus:border-blue-500/50 transition-colors resize-none h-24 placeholder-textMuted/70"
            />
            
            {error && (
              <div className="flex items-start gap-2 text-red-400 text-xs bg-red-500/10 p-2.5 rounded border border-red-500/20">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}
            
            <button 
              onClick={handleGenerate}
              disabled={isLoading || !rawNotes.trim()}
              className="flex items-center justify-center gap-2 w-full bg-blue-600/90 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600/90 text-white rounded-lg py-2.5 text-sm font-medium transition-colors shadow-sm"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {isLoading ? 'Analyzing Notes...' : 'Generate Summary'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="prose prose-sm prose-invert max-w-none text-textMuted bg-background/50 p-4 rounded-lg border border-border/50 whitespace-pre-wrap">
              {summary}
            </div>
            <button 
              onClick={() => { setSummary(''); setRawNotes(''); }}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium hover:underline"
            >
              Start Over with New Notes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
