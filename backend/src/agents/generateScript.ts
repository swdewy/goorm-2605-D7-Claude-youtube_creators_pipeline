import { v4 as uuidv4 } from 'uuid';
import { ScriptGenerateRequest, Script } from '../types/script';
import { generateWithClaude, parseJsonResponse } from '../services/claude';
import { buildScriptPrompt } from '../prompts/scriptPrompt';

interface RawScriptResponse {
  title: string;
  hook: string;
  script: string;
  emotionFlow: string[];
  sceneGuide: string;
  subtitleStyle: string;
  bgmMood: string;
}

export async function generateScript(req: ScriptGenerateRequest): Promise<Script> {
  const prompt = buildScriptPrompt(req);
  const rawText = await generateWithClaude(prompt, undefined, true);

  const parsed = parseJsonResponse<RawScriptResponse>(rawText);

  return {
    id: uuidv4(),
    title: parsed.title,
    topic: req.topic,
    painPoint: req.painPoint,
    emotion: req.emotion,
    hook: parsed.hook,
    script: parsed.script,
    sceneGuide: parsed.sceneGuide,
    subtitleStyle: parsed.subtitleStyle,
    bgmMood: parsed.bgmMood,
    tone: req.tone,
    duration: req.duration,
    createdAt: new Date().toISOString(),
  };
}
