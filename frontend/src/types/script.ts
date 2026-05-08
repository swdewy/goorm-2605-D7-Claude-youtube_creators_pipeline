export interface Script {
  id: string;
  title: string;
  topic: string;
  painPoint: string;
  emotion: string;
  hook: string;
  script: string;
  sceneGuide: string;
  subtitleStyle: string;
  bgmMood: string;
  tone: 'friendly' | 'calm';
  duration: number;
  createdAt: string;
}

export interface Idea {
  title: string;
  painPoint: string;
  emotion: string;
  hook: string;
  contentType: string;
}

export interface EmotionAnalysis {
  primaryEmotion: string;
  emotionFlow: string[];
  empathyPoints: string[];
  characterConsistency: number;
  suggestions: string[];
}

export interface ToneValidationResult {
  isValid: boolean;
  score: number;
  issues: string[];
  correctedScript?: string;
}

export interface ContentCalendarItem {
  dayOfWeek: string;
  contentType: string;
  title: string;
  emotion: string;
  topic: string;
  suggestedDate?: string;
}

export interface ScriptGenerateRequest {
  topic: string;
  painPoint: string;
  emotion: string;
  tone?: 'friendly' | 'calm';
  duration?: number;
  character?: string;
}

export interface IdeaGenerateRequest {
  topic: string;
  target?: string;
  count?: number;
}
