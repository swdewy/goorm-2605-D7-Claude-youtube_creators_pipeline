import { Script, EmotionAnalysis } from '../types/script';
import { generateWithClaude, parseJsonResponse } from '../services/claude';
import { buildEmotionAnalysisPrompt } from '../prompts/emotionPrompt';

export async function analyzeEmotion(
  script: Pick<Script, 'script' | 'hook' | 'emotion' | 'topic'>
): Promise<EmotionAnalysis> {
  const prompt = buildEmotionAnalysisPrompt(script);
  const rawText = await generateWithClaude(prompt);

  return parseJsonResponse<EmotionAnalysis>(rawText);
}
