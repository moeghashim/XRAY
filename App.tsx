import React, { useState, useMemo, useEffect } from 'react';
import { AnalysisStatus, PostAnalysis, PostCategory, Language } from './types';
import { analyzeContent } from './services/geminiService';
import Header from './components/Header';
import TweetCard from './components/TweetCard';
import { 
  ArrowRight, 
  ArrowLeft,
  Loader2, 
  Search, 
  Sparkles,
  Filter,
  X,
  LayoutGrid,
  Lightbulb,
  BookOpen,
  Newspaper
} from 'lucide-react';

// --- Translation Dictionary ---
const TRANSLATIONS = {
  en: {
    feed: 'Feed',
    inspiration: 'Inspiration',
    learn: 'Learn',
    news: 'News',
    analyze: 'ANALYZE',
    analyzing: 'ANALYZING',
    inputPlaceholder: 'Paste Tweet URL or text to analyze...',
    feedTitle: 'Feed',
    feedSubtitle: 'Decoder',
    visualSparks: 'Visual Sparks',
    feynmanPaths: 'Feynman Paths',
    briefings: 'Briefings',
    descInspire: 'Creative takeaways and mood boards extracted from your feed.',
    descLearn: 'Complex topics broken down into simple explanations and analogies.',
    descNews: 'Fact-checked summaries and credibility scores.',
    descNewsShort: 'Fact check',
    filters: 'FILTERS',
    all: 'ALL',
    noContent: 'NO CONTENT FOUND IN THIS SECTION.',
    estRead: 'EST. READ',
    simplyPut: 'SIMPLY PUT',
    analogy: 'ANALOGY',
    learningGoal: 'LEARNING GOAL: COMPLETED',
    spark: 'SPARK',
    mood: 'MOOD',
    actionItem: 'ACTION ITEM',
    briefing: 'BRIEFING',
    bias: 'BIAS',
    credibility: 'CREDIBILITY',
    potentialClickbait: 'POTENTIAL CLICKBAIT',
    organicContent: 'ORGANIC CONTENT',
    flipToCategorize: 'FLIP TO CATEGORIZE'
  },
  ar: {
    feed: 'الرئيسية',
    inspiration: 'إلهام',
    learn: 'تعلم',
    news: 'أخبار',
    analyze: 'تحليل',
    analyzing: 'جاري التحليل',
    inputPlaceholder: 'ضع رابط التغريدة أو النص للتحليل...',
    feedTitle: 'تحليل',
    feedSubtitle: 'المحتوى',
    visualSparks: 'شرارة إبداعية',
    feynmanPaths: 'مسارات فاينمان',
    briefings: 'ملخصات',
    descInspire: 'أفكار إبداعية ولوحات مزاجية مستخلصة من المحتوى.',
    descLearn: 'مواضيع معقدة مشروحة ببساطة باستخدام التشبيهات.',
    descNews: 'ملخصات تم التحقق من صحتها مع درجات المصداقية.',
    descNewsShort: 'تدقيق حقائق',
    filters: 'تصفية',
    all: 'الكل',
    noContent: 'لا يوجد محتوى في هذا القسم.',
    estRead: 'وقت القراءة',
    simplyPut: 'ببساطة',
    analogy: 'تشبيه',
    learningGoal: 'هدف التعلم: مكتمل',
    spark: 'إلهام',
    mood: 'المزاج',
    actionItem: 'خطوة عملية',
    briefing: 'موجز',
    bias: 'انحياز',
    credibility: 'المصداقية',
    potentialClickbait: 'عنصر جذب محتمل',
    organicContent: 'محتوى عضوي',
    flipToCategorize: 'اقلب للتصنيف'
  }
};

const MOCK_DATA: PostAnalysis[] = [
  {
    id: 'mock-1',
    timestamp: Date.now() - 1000 * 60 * 5,
    original_content: "Just got my hands on the new Vision Pro. The spatial computing interface is unlike anything I've ever experienced. It feels like the future is finally here, though the weight is definitely noticeable after an hour. 🥽✨ #AppleVisionPro #Tech #Review",
    category: 'inspiration',
    media: { 
      type: 'image', 
      url: 'https://images.unsplash.com/photo-1626387813204-740d7c2f0f4a?auto=format&fit=crop&q=80&w=800', 
      alt: 'VR Headset environment' 
    },
    summary: "Early impression of Apple Vision Pro highlighting the revolutionary interface while noting comfort issues regarding weight.",
    sentiment: { score: 0.8, label: 'Positive', explanation: 'High praise for the interface.' },
    tags: ['Tech', 'VR', 'Apple', 'Review'],
    topics: ['Consumer Electronics', 'Spatial Computing'],
    tone: ['Excited', 'Analytical'],
    entities: ['Apple Vision Pro'],
    is_clickbait: false,
    intent: 'Review',
    inspiration: {
      mood: 'Futuristic, High-Tech, Awe',
      key_takeaway: 'Spatial computing is the next frontier of UI/UX design.',
      action_item: 'Research spatial UI patterns for upcoming web projects.'
    }
  },
  {
    id: 'mock-2',
    timestamp: Date.now() - 1000 * 60 * 30,
    original_content: "Why do CSS vertical centers have to be so complicated? I've been a dev for 10 years and flexbox still confuses me sometimes. 😅 #DevLife #CSS #Programming",
    category: 'learn',
    media: { type: 'none', url: undefined, alt: undefined },
    summary: "Humorous complaint about CSS complexity.",
    sentiment: { score: -0.2, label: 'Mixed', explanation: 'Frustration mixed with humor.' },
    tags: ['Coding', 'CSS', 'DevHumor'],
    topics: ['Web Development'],
    tone: ['Humorous', 'Exasperated'],
    entities: [],
    is_clickbait: false,
    intent: 'Relate/Vent',
    feynman: {
      concept: "CSS Centering (Flexbox)",
      explanation: "Imagine a box (container) with items inside. To center an item, you tell the box two things: 'Align items in the middle vertically' (align-items: center) and 'Pack items in the center horizontally' (justify-content: center). It's like telling a packer to put the gift right in the middle of the crate.",
      analogy: "Like hanging a picture frame. You measure the wall width to find the horizontal center, and height for vertical center. Flexbox does the measuring for you.",
      why_it_matters: "Mastering layout control is fundamental to building responsive UIs."
    }
  },
  {
    id: 'mock-3',
    timestamp: Date.now() - 1000 * 60 * 60 * 50,
    original_content: "Breaking: Central Bank announces unexpected interest rate hike of 0.5%. Markets are reacting sharply with major indices down 2% in pre-market trading. 📉🏦",
    category: 'news',
    media: { 
      type: 'image', 
      url: 'https://images.unsplash.com/photo-1611974765270-ca1258634369?auto=format&fit=crop&q=80&w=800', 
      alt: 'Stock market board red numbers' 
    },
    summary: "News report on central bank interest rate hike.",
    sentiment: { score: -0.6, label: 'Negative', explanation: 'Reporting on negative financial news.' },
    tags: ['Finance', 'Economy', 'News'],
    topics: ['Monetary Policy', 'Stock Market'],
    tone: ['Serious', 'Informative'],
    entities: ['Central Bank'],
    is_clickbait: false,
    intent: 'Inform',
    news_context: {
      headline: "Markets Tumble as Rates Spike Unexpectedly",
      fact_check: "Confirmed by official Central Bank press release at 08:00 AM.",
      bias_rating: "Center",
      credibility_score: 95
    }
  },
  {
    id: 'mock-5',
    timestamp: Date.now() - 1000 * 60 * 60 * 12,
    original_content: "Check out the new gameplay trailer for Cyber Odyssey 2078! The lighting engine is insane. 🎮🕹️",
    category: 'inspiration',
    media: { 
      type: 'video', 
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 
      alt: 'Cyber Odyssey Gameplay Trailer' 
    },
    summary: "Enthusiastic reaction to a new video game trailer.",
    sentiment: { score: 0.85, label: 'Positive', explanation: 'Excitement.' },
    tags: ['Gaming', 'NewRelease', 'Tech'],
    topics: ['Video Games', 'Graphics'],
    tone: ['Excited'],
    entities: ['Cyber Odyssey 2078'],
    is_clickbait: false,
    intent: 'Inform/Share',
    inspiration: {
      mood: 'Neon, Cyberpunk, Adrenaline',
      key_takeaway: 'Real-time ray tracing is redefining immersive storytelling.',
      action_item: 'Analyze the color grading used in the trailer for the dark mode UI.'
    }
  },
  {
    id: 'mock-7',
    timestamp: Date.now() - 1000 * 60 * 60 * 48,
    original_content: "Quantum Computing explained in 30 seconds: Imagine a coin spinning. It's heads AND tails until you catch it. That's a qubit. Normal bits are just heads OR tails on the table. ⚛️",
    category: 'learn',
    media: { type: 'none', url: undefined, alt: undefined },
    summary: "Simple explanation of quantum superposition.",
    sentiment: { score: 0.1, label: 'Neutral', explanation: 'Educational.' },
    tags: ['Science', 'Quantum', 'Tech'],
    topics: ['Physics', 'Computing'],
    tone: ['Educational'],
    entities: [],
    is_clickbait: false,
    intent: 'Teach',
    feynman: {
      concept: "Superposition (Quantum Computing)",
      explanation: "A regular computer bit is like a light switch: strictly ON or OFF. A quantum bit (qubit) is like a dimmer switch that can be at any level between on and off simultaneously, until you actually look at it.",
      analogy: "A spinning coin vs a coin lying flat.",
      why_it_matters: "Allows computers to calculate millions of possibilities at once rather than one by one."
    }
  }
];

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [posts, setPosts] = useState<PostAnalysis[]>(MOCK_DATA);
  const [error, setError] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'all' | PostCategory>('all');
  const [lang, setLang] = useState<Language>('en');

  const t = TRANSLATIONS[lang];

  // Effect to update the document direction
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setStatus(AnalysisStatus.ANALYZING);
    setError(null);

    try {
      const data = await analyzeContent(input);
      // Prepend new post to the list
      setPosts(prev => [data, ...prev]);
      setStatus(AnalysisStatus.SUCCESS);
      setInput(''); // Clear input on success
    } catch (err: any) {
      setStatus(AnalysisStatus.ERROR);
      setError(err.message || "Failed to analyze content");
    }
  };

  // Filter posts based on active tag AND active view mode
  const filteredPosts = useMemo(() => {
    let filtered = posts;
    
    // Filter by View Mode (Category)
    if (viewMode !== 'all') {
      filtered = filtered.filter(post => post.category === viewMode);
    }

    // Filter by Tag
    if (activeTag) {
      filtered = filtered.filter(post => post.tags.includes(activeTag));
    }

    return filtered;
  }, [posts, activeTag, viewMode]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    posts.forEach(post => {
      post.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [posts]);

  const DirectionalArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div 
      className="min-h-screen bg-brand-dark text-brand-text font-sans pb-20 selection:bg-brand-accent selection:text-brand-dark"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <Header lang={lang} setLang={setLang} />

      <main className="container mx-auto px-4 max-w-7xl">
        
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-brand-card border border-brand-border rounded-full p-1 inline-flex gap-1">
             {[
               { id: 'all', icon: LayoutGrid, label: t.feed },
               { id: 'inspiration', icon: Lightbulb, label: t.inspiration, activeColor: 'bg-brand-inspire text-brand-dark' },
               { id: 'learn', icon: BookOpen, label: t.learn, activeColor: 'bg-brand-learn text-brand-dark' },
               { id: 'news', icon: Newspaper, label: t.news, activeColor: 'bg-brand-news text-brand-dark' }
             ].map((tab) => (
               <button
                 key={tab.id}
                 onClick={() => setViewMode(tab.id as any)}
                 className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-mono transition-all duration-300 ${
                   viewMode === tab.id 
                     ? (tab.activeColor || 'bg-brand-text text-brand-dark font-bold shadow-lg')
                     : 'text-brand-muted hover:text-white hover:bg-brand-border/50'
                 }`}
               >
                 <tab.icon size={16} />
                 <span className={viewMode === tab.id ? 'block' : 'hidden md:block'}>{tab.label}</span>
               </button>
             ))}
          </div>
        </div>

        {/* Input Section (Only visible on 'All' view) */}
        {viewMode === 'all' && (
          <div className="mb-12 max-w-3xl mx-auto animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-white tracking-tight">
              {t.feedTitle} <span className="text-brand-accent">{t.feedSubtitle}</span>.
            </h2>
            <form onSubmit={handleSubmit} className="relative group z-20">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-accent to-brand-accent2 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-stretch bg-brand-card rounded-lg border border-brand-border p-1 focus-within:border-brand-accent/50 transition-colors">
                <div className="ps-4 flex items-center text-brand-muted">
                  {input.startsWith('http') ? <Search size={20} /> : <Sparkles size={20} />}
                </div>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.inputPlaceholder}
                  className="flex-1 bg-transparent border-none text-white px-4 py-4 focus:ring-0 placeholder:text-brand-muted/50 font-mono text-sm"
                />
                <button
                  type="submit"
                  disabled={status === AnalysisStatus.ANALYZING || !input.trim()}
                  className="bg-brand-text hover:bg-white text-brand-dark font-bold px-6 py-2 rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {status === AnalysisStatus.ANALYZING ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <>
                      {t.analyze} <DirectionalArrowIcon size={20} />
                    </>
                  )}
                </button>
              </div>
            </form>
            {status === AnalysisStatus.ERROR && (
              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-mono rounded flex items-center gap-2 animate-fade-in">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                {error}
              </div>
            )}
          </div>
        )}

        {/* Section Headers */}
        {viewMode !== 'all' && (
           <div className="text-center mb-10 animate-fade-in">
              <h2 className={`text-4xl font-bold mb-2 ${
                viewMode === 'inspiration' ? 'text-brand-inspire' : 
                viewMode === 'learn' ? 'text-brand-learn' : 'text-brand-news'
              }`}>
                {viewMode === 'inspiration' ? t.visualSparks : viewMode === 'learn' ? t.feynmanPaths : t.briefings}
              </h2>
              <p className="text-brand-muted font-light">
                 {viewMode === 'inspiration' ? t.descInspire : 
                  viewMode === 'learn' ? t.descLearn : t.descNews}
              </p>
           </div>
        )}

        {/* Filter Bar */}
        {posts.length > 0 && (
          <div className="mb-8 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex items-center gap-2 min-w-max">
              <div className="flex items-center gap-2 text-brand-muted text-xs font-mono uppercase me-4">
                <Filter size={14} /> {t.filters}
              </div>
              <button
                 onClick={() => setActiveTag(null)}
                 className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all ${
                   activeTag === null 
                     ? 'bg-brand-text text-brand-dark border-brand-text font-bold' 
                     : 'bg-brand-card text-brand-muted border-brand-border hover:border-brand-text/50'
                 }`}
              >
                {t.all}
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag === activeTag ? null : tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono border whitespace-nowrap transition-all ${
                    activeTag === tag
                      ? 'bg-brand-accent text-brand-dark border-brand-accent font-bold'
                      : 'bg-brand-card text-brand-muted border-brand-border hover:border-brand-accent/50 hover:text-brand-accent'
                  }`}
                >
                  #{tag.replace(/\s+/g, '')}
                </button>
              ))}
              {activeTag && (
                <button 
                  onClick={() => setActiveTag(null)}
                  className="ms-2 p-1.5 hover:bg-brand-border/50 rounded-full text-brand-muted transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          
          {status === AnalysisStatus.ANALYZING && viewMode === 'all' && (
            <div className="bg-brand-card border border-brand-border rounded-lg p-5 space-y-4 animate-pulse h-80">
              <div className="flex justify-between">
                <div className="w-20 h-4 bg-brand-border/50 rounded"></div>
                <div className="w-16 h-4 bg-brand-border/50 rounded-full"></div>
              </div>
              <div className="space-y-2">
                <div className="w-full h-4 bg-brand-border/30 rounded"></div>
                <div className="w-full h-4 bg-brand-border/30 rounded"></div>
                <div className="w-2/3 h-4 bg-brand-border/30 rounded"></div>
              </div>
              <div className="w-full h-32 bg-brand-dark/50 rounded border border-brand-border/30 mt-4"></div>
            </div>
          )}

          {filteredPosts.map((post) => (
            <TweetCard 
              key={post.id} 
              data={post} 
              viewMode={viewMode}
              onTagClick={(tag) => setActiveTag(tag)}
              lang={lang}
              t={t}
            />
          ))}

          {filteredPosts.length === 0 && status !== AnalysisStatus.ANALYZING && (
            <div className="col-span-full py-20 text-center text-brand-muted opacity-50 border-2 border-dashed border-brand-border rounded-lg">
              <Sparkles className="mx-auto mb-4" size={48} strokeWidth={1} />
              <p className="font-mono text-sm">{t.noContent}</p>
            </div>
          )}
          
        </div>
      </main>
    </div>
  );
};

export default App;