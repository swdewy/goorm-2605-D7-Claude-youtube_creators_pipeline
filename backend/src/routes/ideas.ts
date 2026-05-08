import { Router, Request, Response } from 'express';
import { generateIdeas } from '../agents/generateIdeas';
import { generateWithClaude, parseJsonResponse } from '../services/claude';
import { buildCalendarPrompt } from '../prompts/hookPrompt';
import { ContentCalendarItem } from '../types/script';

const router = Router();

// POST /api/ideas/generate
router.post('/generate', async (req: Request, res: Response) => {
  try {
    const { topic, target, count } = req.body;

    if (!topic) {
      return res.status(400).json({ success: false, error: '주제는 필수 입력값입니다.' });
    }

    const ideas = await generateIdeas({ topic, target, count: count || 5 });
    return res.json({ success: true, data: ideas });
  } catch (error) {
    console.error('Idea generation error:', error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : '아이디어 생성 중 오류가 발생했습니다.',
    });
  }
});

// POST /api/calendar/generate
router.post('/calendar', async (req: Request, res: Response) => {
  try {
    const { scripts, startDate } = req.body;

    if (!scripts || !Array.isArray(scripts) || scripts.length === 0) {
      return res.status(400).json({ success: false, error: '콘텐츠 목록은 필수입니다.' });
    }

    const prompt = buildCalendarPrompt(scripts, startDate || new Date().toISOString().split('T')[0]);
    const rawText = await generateWithClaude(prompt);
    const calendar = parseJsonResponse<ContentCalendarItem[]>(rawText);

    return res.json({ success: true, data: Array.isArray(calendar) ? calendar : [] });
  } catch (error) {
    console.error('Calendar generation error:', error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : '캘린더 생성 중 오류가 발생했습니다.',
    });
  }
});

export default router;
