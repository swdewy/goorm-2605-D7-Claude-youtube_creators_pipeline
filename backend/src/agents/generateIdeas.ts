import { IdeaGenerateRequest, Idea } from '../types/script';
import { generateWithClaude, parseJsonResponse } from '../services/claude';
import { buildIdeaGeneratePrompt } from '../prompts/hookPrompt';

export async function generateIdeas(req: IdeaGenerateRequest): Promise<Idea[]> {
  const prompt = buildIdeaGeneratePrompt(req);
  const rawText = await generateWithClaude(prompt);

  const ideas = parseJsonResponse<Idea[]>(rawText);
  return Array.isArray(ideas) ? ideas : [];
}
