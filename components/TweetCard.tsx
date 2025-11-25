import React, { useState } from 'react';
import { PostAnalysis, PostCategory, Language } from '../types';
import { 
  Zap, 
  Share2, 
  Image as ImageIcon,
  BookOpen,
  Lightbulb,
  Newspaper,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  TrendingUp,
  Info,
  ArrowLeft
} from 'lucide-react';

interface TweetCardProps {
  data: PostAnalysis;
  viewMode: PostCategory | 'all';
  onTagClick: (tag: string) => void;
  lang: Language;
  t: any;
}

const TweetCard: React.FC<TweetCardProps> = ({ data, viewMode, onTagClick, lang, t }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Directional arrow component based on language
  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  // 1. LEARNING VIEW (Feynman Technique)
  if (viewMode === 'learn') {
    return (
      <div className="h-full bg-brand-card border-s-4 border-s-brand-learn border-y border-e border-e-brand-border/50 border-y-brand-border/50 rounded-e-lg p-6 flex flex-col space-y-4 hover:bg-brand-card/80 transition-colors text-start">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-brand-learn">
            <BookOpen size={20} />
            <span className="font-mono text-xs font-bold uppercase">{t.feynmanPaths}</span>
          </div>
          <span className="text-xs font-mono text-brand-muted uppercase">{t.estRead}: 3 MIN</span>
        </div>
        
        <h3 className="text-xl font-bold text-white font-sans">{data.feynman?.concept || "Concept Analysis"}</h3>
        
        <div className="space-y-4 flex-grow">
          <div className="bg-brand-dark/50 p-4 rounded-md border border-brand-border/30">
            <h4 className="text-xs font-mono text-brand-muted uppercase mb-2">{t.simplyPut}</h4>
            <p className="text-sm text-brand-text leading-relaxed">
              {data.feynman?.explanation || data.summary}
            </p>
          </div>
          
          <div className="bg-brand-dark/50 p-4 rounded-md border border-brand-border/30">
            <h4 className="text-xs font-mono text-brand-muted uppercase mb-2">{t.analogy}</h4>
            <p className="text-sm text-brand-text italic border-s-2 border-s-brand-learn ps-3">
              "{data.feynman?.analogy || "Imagine this post as a seed that..."}"
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-brand-border/30 mt-auto">
          <div className="flex items-center gap-2 text-xs font-mono text-brand-learn">
            <BrainCircuit size={14} />
            <span>{t.learningGoal}</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. INSPIRATION VIEW
  if (viewMode === 'inspiration') {
    return (
      <div className="h-full bg-gradient-to-br from-brand-card to-brand-dark border border-brand-border rounded-lg overflow-hidden flex flex-col group hover:shadow-lg hover:shadow-brand-inspire/10 transition-all duration-300 text-start">
        {data.media.url && data.media.type === 'image' && (
          <div className="h-48 overflow-hidden relative">
            <img src={data.media.url} alt={data.media.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-card to-transparent opacity-90"></div>
            <div className="absolute bottom-4 start-4 end-4">
              <div className="inline-flex items-center gap-1 bg-brand-inspire/20 text-brand-inspire px-2 py-1 rounded text-[10px] font-mono mb-2 uppercase border border-brand-inspire/30">
                <Lightbulb size={10} /> {t.spark}
              </div>
              <h3 className="text-white font-bold leading-tight line-clamp-2">{data.inspiration?.key_takeaway || data.summary}</h3>
            </div>
          </div>
        )}
        {!data.media.url && (
           <div className="p-6 bg-brand-inspire/5 border-b border-brand-border/30">
              <div className="inline-flex items-center gap-1 bg-brand-inspire/20 text-brand-inspire px-2 py-1 rounded text-[10px] font-mono mb-2 uppercase border border-brand-inspire/30">
                <Lightbulb size={10} /> {t.spark}
              </div>
              <h3 className="text-white font-bold leading-tight">{data.inspiration?.key_takeaway || data.summary}</h3>
           </div>
        )}

        <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-mono text-brand-muted uppercase block mb-2">{t.mood}</span>
            <div className="text-sm text-brand-text/90 font-light font-sans">
              {data.inspiration?.mood || data.tone.join(', ')}
            </div>
          </div>
          
          <div className="bg-brand-dark p-3 rounded border border-brand-border/50">
            <div className="flex items-start gap-2">
              <DirectionalArrow className="text-brand-inspire mt-0.5 shrink-0" size={14} />
              <p className="text-xs text-brand-muted">
                <strong className="text-brand-text block mb-1">{t.actionItem}</strong>
                {data.inspiration?.action_item || "Reflect on how this applies to your current project."}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. NEWS VIEW
  if (viewMode === 'news') {
    return (
      <div className="h-full bg-brand-card border border-brand-border rounded-none relative text-start">
        <div className="absolute top-0 start-0 w-1 h-full bg-brand-news"></div>
        <div className="p-5 flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2 text-brand-news">
              <Newspaper size={18} />
              <span className="font-mono text-xs font-bold uppercase tracking-wider">{t.briefing}</span>
            </div>
            {data.news_context?.bias_rating && (
              <span className="text-[10px] font-mono border border-brand-border px-2 py-1 rounded text-brand-muted">
                {t.bias}: {data.news_context.bias_rating.toUpperCase()}
              </span>
            )}
          </div>

          <h3 className="text-lg font-bold text-white mb-3 font-sans leading-snug">
            {data.news_context?.headline || "News Analysis"}
          </h3>

          <p className="text-sm text-brand-text/80 mb-4 flex-grow">
            {data.news_context?.fact_check || data.summary}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-brand-border/30">
             <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${data.news_context && data.news_context.credibility_score > 70 ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                <span className="text-xs font-mono text-brand-muted uppercase">
                  {t.credibility}: {data.news_context?.credibility_score ?? 85}%
                </span>
             </div>
             <button className="text-brand-news hover:text-white transition-colors">
               <Share2 size={16} />
             </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. HOME VIEW (Flip Card Interaction)
  return (
    <div 
      className="group perspective-1000 w-full h-80 cursor-pointer text-start"
      onMouseEnter={() => window.innerWidth > 768 && setIsFlipped(true)}
      onMouseLeave={() => window.innerWidth > 768 && setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* -- FRONT FACE -- */}
        <div className="absolute w-full h-full backface-hidden bg-brand-card border border-brand-border rounded-lg p-5 flex flex-col justify-between overflow-hidden shadow-xl">
           
           {/* Header */}
           <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${data.is_clickbait ? 'bg-red-500' : 'bg-brand-accent'}`}></div>
                <span className="text-xs font-mono text-brand-muted uppercase">
                  @{new Date(data.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="text-brand-accent">
                {data.media.type === 'video' ? <Share2 size={16} /> : data.media.type === 'image' ? <ImageIcon size={16} /> : <Zap size={16} />}
              </div>
           </div>

           {/* Content Preview */}
           <div className="flex-grow flex flex-col justify-center py-4 space-y-3">
              <p className="font-sans text-md text-white line-clamp-4 leading-relaxed">
                {data.original_content}
              </p>
              {data.media.url && data.media.type === 'image' && (
                <div className="h-24 w-full rounded bg-brand-dark overflow-hidden opacity-80 mt-2">
                  <img src={data.media.url} alt="preview" className="w-full h-full object-cover" />
                </div>
              )}
           </div>

           {/* Footer */}
           <div className="flex items-center justify-between border-t border-brand-border/50 pt-3">
              <div className="flex gap-2">
                 {data.tags.slice(0, 2).map(tag => (
                   <span key={tag} className="text-[10px] font-mono text-brand-muted">#{tag}</span>
                 ))}
              </div>
              <div className="flex items-center gap-1 text-[10px] font-mono text-brand-accent uppercase">
                 {t.flipToCategorize} <DirectionalArrow size={10} />
              </div>
           </div>
        </div>

        {/* -- BACK FACE -- */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-brand-dark border border-brand-border rounded-lg p-1 flex flex-col justify-center items-center shadow-xl">
           <div className="w-full h-full flex flex-col gap-1 p-2">
              <div className="flex-1 bg-brand-inspire/10 hover:bg-brand-inspire/20 border border-brand-inspire/20 hover:border-brand-inspire rounded flex items-center justify-center gap-3 transition-all group/btn">
                 <div className="p-2 bg-brand-inspire text-brand-dark rounded-full"><Lightbulb size={18} /></div>
                 <div className={`text-${lang === 'ar' ? 'right' : 'left'}`}>
                   <span className="block text-brand-inspire font-bold text-sm uppercase">{t.inspiration}</span>
                   <span className="block text-[10px] text-brand-muted">{t.visualSparks}</span>
                 </div>
              </div>

              <div className="flex-1 bg-brand-learn/10 hover:bg-brand-learn/20 border border-brand-learn/20 hover:border-brand-learn rounded flex items-center justify-center gap-3 transition-all group/btn">
                 <div className="p-2 bg-brand-learn text-brand-dark rounded-full"><BookOpen size={18} /></div>
                 <div className={`text-${lang === 'ar' ? 'right' : 'left'}`}>
                   <span className="block text-brand-learn font-bold text-sm uppercase">{t.learn}</span>
                   <span className="block text-[10px] text-brand-muted">{t.feynmanPaths}</span>
                 </div>
              </div>

              <div className="flex-1 bg-brand-news/10 hover:bg-brand-news/20 border border-brand-news/20 hover:border-brand-news rounded flex items-center justify-center gap-3 transition-all group/btn">
                 <div className="p-2 bg-brand-news text-brand-dark rounded-full"><Newspaper size={18} /></div>
                 <div className={`text-${lang === 'ar' ? 'right' : 'left'}`}>
                   <span className="block text-brand-news font-bold text-sm uppercase">{t.news}</span>
                   <span className="block text-[10px] text-brand-muted">{t.descNewsShort || t.briefings}</span>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default TweetCard;