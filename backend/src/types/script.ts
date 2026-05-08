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

export interface ScriptGenerateRequest {
  topic: string;
  painPoint: string;
  emotion: string;
  tone: 'friendly' | 'calm';
  duration: number;
  character?: string;
}

export interface ScriptGenerateResponse {
  success: boolean;
  data?: Script;
  error?: string;
}

export interface Idea {
  title: string;
  painPoint: string;
  emotion: string;
  hook: string;
  contentType: string;
}

export interface IdeaGenerateRequest {
  topic: string;
  target?: string;
  count?: number;
}

export interface IdeaGenerateResponse {
  success: boolean;
  data?: Idea[];
  error?: string;
}

export interface EmotionAnalysis {
  primaryEmotion: string;
  emotionFlow: string[];
  empathyPoints: string[];
  characterConsistency: number;
  suggestions: string[];
}

export interface ContentCalendarItem {
  dayOfWeek: string;
  contentType: string;
  title: string;
  emotion: string;
  topic: string;
  suggestedDate?: string;
}

export interface CalendarGenerateRequest {
  scripts: Pick<Script, 'title' | 'topic' | 'emotion'>[];
  startDate?: string;
}

export interface CalendarGenerateResponse {
  success: boolean;
  data?: ContentCalendarItem[];
  error?: string;
}
