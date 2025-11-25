export type PostCategory = 'general' | 'inspiration' | 'learn' | 'news';
export type Language = 'en' | 'ar';

export interface PostAnalysis {
  id: string;
  timestamp: number;
  original_content: string;
  category: PostCategory;
  media: {
    url?: string;
    type: 'image' | 'video' | 'none';
    alt?: string;
  };
  summary: string;
  sentiment: {
    score: number; // -1 to 1
    label: 'Positive' | 'Negative' | 'Neutral' | 'Mixed';
    explanation: string;
  };
  tags: string[];
  topics: string[];
  tone: string[];
  entities: string[];
  is_clickbait: boolean;
  intent: string;
  
  // Section Specific Data (Optional/Mocked)
  feynman?: {
    concept: string;
    explanation: string;
    analogy: string;
    why_it_matters: string;
  };
  inspiration?: {
    mood: string;
    key_takeaway: string;
    action_item: string;
  };
  news_context?: {
    headline: string;
    fact_check: string;
    bias_rating: 'Left' | 'Center' | 'Right' | 'None';
    credibility_score: number; // 0-100
  };
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}