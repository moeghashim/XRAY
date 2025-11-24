import React from 'react';
import { PostAnalysis } from '../types';
import { 
  Tag, 
  Hash, 
  Zap, 
  Target, 
  Users, 
  AlertTriangle,
  BrainCircuit,
  Quote
} from 'lucide-react';

interface AnalysisResultProps {
  data: PostAnalysis;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ data }) => {
  const getSentimentColor = (score: number) => {
    if (score > 0.3) return 'text-brand-accent';
    if (score < -0.3) return 'text-red-500';
    return 'text-blue-400';
  };

  const getSentimentLabelColor = (score: number) => {
      if (score > 0.3) return 'bg-brand-accent/10 border-brand-accent text-brand-accent';
      if (score < -0.3) return 'bg-red-500/10 border-red-500 text-red-500';
      return 'bg-blue-400/10 border-blue-400 text-blue-400';
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Sentiment Card */}
        <div className="bg-brand-card border border-brand-border p-5 rounded-sm relative overflow-hidden group">
          <div className={`absolute top-0 right-0 p-3 opacity-20 ${getSentimentColor(data.sentiment.score)}`}>
            <Zap size={64} strokeWidth={1} />
          </div>
          <h3 className="text-brand-muted font-mono text-xs uppercase mb-2 flex items-center gap-2">
            <Zap size={14} /> Sentiment Analysis
          </h3>
          <div className="flex items-end gap-3 mb-2">
            <span className={`text-4xl font-bold font-sans ${getSentimentColor(data.sentiment.score)}`}>
              {data.sentiment.score > 0 ? '+' : ''}{data.sentiment.score}
            </span>
            <span className={`px-2 py-0.5 text-xs font-mono uppercase border rounded-full mb-1.5 ${getSentimentLabelColor(data.sentiment.score)}`}>
              {data.sentiment.label}
            </span>
          </div>
          <p className="text-sm text-brand-text/80 leading-relaxed relative z-10">
            {data.sentiment.explanation}
          </p>
        </div>

        {/* Intent Card */}
        <div className="bg-brand-card border border-brand-border p-5 rounded-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-20 text-brand-accent2">
            <Target size={64} strokeWidth={1} />
          </div>
          <h3 className="text-brand-muted font-mono text-xs uppercase mb-2 flex items-center gap-2">
            <Target size={14} /> Detected Intent
          </h3>
          <div className="text-2xl font-bold text-white font-sans mb-2">
            {data.intent}
          </div>
          <div className="mt-4 flex items-center gap-2">
             <div className={`text-xs px-2 py-1 border ${data.is_clickbait ? 'border-red-500 text-red-500 bg-red-500/10' : 'border-green-500 text-green-500 bg-green-500/10'} rounded-sm flex items-center gap-1`}>
                {data.is_clickbait ? <AlertTriangle size={12}/> : <BrainCircuit size={12}/>}
                {data.is_clickbait ? 'POTENTIAL CLICKBAIT' : 'ORGANIC CONTENT'}
             </div>
          </div>
        </div>

        {/* Tone Card */}
        <div className="bg-brand-card border border-brand-border p-5 rounded-sm relative overflow-hidden">
           <div className="absolute top-0 right-0 p-3 opacity-20 text-white">
            <Hash size={64} strokeWidth={1} />
          </div>
          <h3 className="text-brand-muted font-mono text-xs uppercase mb-2 flex items-center gap-2">
            <Users size={14} /> Tonal Profile
          </h3>
          <div className="flex flex-wrap gap-2 mt-2">
            {data.tone.map((t, i) => (
              <span key={i} className="text-sm font-mono text-white bg-white/5 border border-white/10 px-2 py-1 rounded-sm">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content & Tags Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Summary Column */}
        <div className="md:col-span-2 space-y-6">
           <div className="bg-brand-card border border-brand-border p-6 rounded-sm">
              <h3 className="text-brand-muted font-mono text-xs uppercase mb-4 flex items-center gap-2">
                <Quote size={14} /> Content Executive Summary
              </h3>
              <p className="text-lg text-white font-light leading-relaxed font-sans">
                {data.summary}
              </p>
           </div>
           
           {/* Entities */}
           {data.entities.length > 0 && (
             <div className="bg-brand-card border border-brand-border p-6 rounded-sm">
                <h3 className="text-brand-muted font-mono text-xs uppercase mb-4 flex items-center gap-2">
                  <Users size={14} /> Identified Entities
                </h3>
                <div className="flex flex-wrap gap-3">
                  {data.entities.map((entity, i) => (
                    <div key={i} className="flex items-center gap-2 bg-brand-dark border border-brand-border px-3 py-2 rounded-sm text-brand-accent2">
                      <span className="w-1.5 h-1.5 bg-brand-accent2 rounded-full"></span>
                      <span className="font-mono text-sm">{entity}</span>
                    </div>
                  ))}
                </div>
             </div>
           )}
        </div>

        {/* Tags Column */}
        <div className="md:col-span-1 space-y-4">
           {/* Smart Tags */}
           <div className="bg-brand-card border border-brand-border p-5 rounded-sm h-full">
              <h3 className="text-brand-muted font-mono text-xs uppercase mb-4 flex items-center gap-2">
                <Tag size={14} /> Smart Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.tags.map((tag, i) => (
                  <span key={i} className="inline-flex items-center text-brand-accent bg-brand-accent/5 hover:bg-brand-accent/10 border border-brand-accent/20 px-3 py-1 rounded-sm text-sm font-mono transition-colors cursor-default">
                    #{tag.replace(/\s+/g, '')}
                  </span>
                ))}
              </div>

               <h3 className="text-brand-muted font-mono text-xs uppercase mt-8 mb-4 flex items-center gap-2">
                <Hash size={14} /> Core Topics
              </h3>
              <ul className="space-y-2">
                {data.topics.map((topic, i) => (
                  <li key={i} className="flex items-center justify-between text-sm text-brand-text border-b border-brand-border/50 pb-2 last:border-0 last:pb-0">
                    <span>{topic}</span>
                    <span className="text-xs text-brand-muted font-mono">DETECTED</span>
                  </li>
                ))}
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;
