export interface AnalysisResponse {
  id: string;
  url: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  extractedContent?: {
    title?: string;
    description?: string;
    pageType?: string;
    headlines?: Array<{ text: string; included?: boolean }>;
    valueProposition?: string;
    targetAudience?: string;
    keyPoints?: string[];
  };
  media?: { images?: Array<{ url: string; alt?: string; relevance?: string; selected?: boolean }>; videos?: any[] };
  branding?: { brandName?: string; colors?: string[]; logoUrl?: string };
}

export interface ScriptScene {
  id: string;
  order: number;
  duration: number;
  text?: string;
  voiceOver?: string;
  visuals?: { type: string; url?: string; animation?: string };
  transition?: string;
}

export interface GenerateScriptResponse {
  id: string;
  scenes: ScriptScene[];
  totalDuration: number;
}

export interface Suggestion {
  id: string;
  priority: string;
  category: string;
  title: string;
  description?: string;
  sceneId?: string;
  autoApplicable?: boolean;
}

export interface SuggestionsResponse {
  suggestions: Suggestion[];
  qualityScores?: Record<string, number>;
}

export interface VoiceOverResponse {
  id: string;
  audioUrl: string;
  duration: number;
  format?: string;
  sampleRate?: number;
}

export interface VoicePreset {
  id: string;
  name: string;
  gender?: string;
  language?: string;
  provider?: string;
  previewUrl?: string;
  tags?: string[];
}

export interface Project {
  id: string;
  name: string;
  status?: string;
  createdAt?: string;
  config?: Record<string, any>;
  layers?: any[];
  scenes?: any[];
}

export interface Asset {
  id: string;
  url: string;
  type: string;
  name?: string;
  size?: number;
  dimensions?: { width: number; height: number };
  createdAt?: string;
}

export interface RenderJob {
  jobId: string;
  status: string;
  progress?: number;
  currentStep?: string;
  outputUrl?: string | null;
  error?: string | null;
}

export interface TemplateItem {
  id: string;
  name: string;
  thumbnail?: string;
  platform?: string;
  aspectRatio?: string;
  duration?: number;
  industry?: string;
}
