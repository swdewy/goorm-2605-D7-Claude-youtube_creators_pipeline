import axios from 'axios';
import {
  Script,
  Idea,
  EmotionAnalysis,
  ToneValidationResult,
  ContentCalendarItem,
  ScriptGenerateRequest,
  IdeaGenerateRequest,
} from '../types/script';

const api = axios.create({ baseURL: '/api' });

function unwrap<T>(res: { data: { success: boolean; data?: T; error?: string } }): T {
  if (!res.data.success) throw new Error(res.data.error || '알 수 없는 오류');
  return res.data.data as T;
}

export async function generateScript(req: ScriptGenerateRequest): Promise<Script> {
  return unwrap(await api.post('/scripts/generate', req));
}

export async function analyzeEmotion(params: {
  script: string;
  hook: string;
  emotion?: string;
  topic?: string;
}): Promise<EmotionAnalysis> {
  return unwrap(await api.post('/scripts/analyze', params));
}

export async function validateTone(params: {
  script: string;
  hook: string;
  tone?: string;
}): Promise<ToneValidationResult> {
  return unwrap(await api.post('/scripts/validate', params));
}

export async function generateIdeas(req: IdeaGenerateRequest): Promise<Idea[]> {
  return unwrap(await api.post('/ideas/generate', req));
}

export async function generateCalendar(params: {
  scripts: { title: string; topic: string; emotion: string }[];
  startDate?: string;
}): Promise<ContentCalendarItem[]> {
  return unwrap(await api.post('/ideas/calendar', params));
}
