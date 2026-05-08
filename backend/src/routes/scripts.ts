import { Router, Request, Response } from 'express';
import { generateScript } from '../agents/generateScript';
import { analyzeEmotion } from '../agents/analyzeEmotion';
import { validateTone } from '../agents/validateTone';
import { ScriptGenerateRequest, ScriptGenerateResponse } from '../types/script';

const router = Router();

// POST /api/scripts/generate
router.post('/generate', async (req: Request, res: Response) => {
  try {
    const body = req.body as ScriptGenerateRequest;

    if (!body.topic || !body.painPoint || !body.emotion) {
      return res.status(400).json({
        success: false,
        error: '주제, Pain Point, 감정은 필수 입력값입니다.',
      } satisfies ScriptGenerateResponse);
    }

    const script = await generateScript({
      topic: body.topic,
      painPoint: body.painPoint,
      emotion: body.emotion,
      tone: body.tone || 'friendly',
      duration: body.duration || 45,
      character: body.character,
    });

    return res.json({ success: true, data: script } satisfies ScriptGenerateResponse);
  } catch (error) {
    console.error('Script generation error:', error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : '대본 생성 중 오류가 발생했습니다.',
    } satisfies ScriptGenerateResponse);
  }
});

// POST /api/scripts/analyze
router.post('/analyze', async (req: Request, res: Response) => {
  try {
    const { script, hook, emotion, topic } = req.body;

    if (!script || !hook) {
      return res.status(400).json({ success: false, error: '대본과 훅은 필수입니다.' });
    }

    const analysis = await analyzeEmotion({ script, hook, emotion, topic });
    return res.json({ success: true, data: analysis });
  } catch (error) {
    console.error('Emotion analysis error:', error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : '감정 분석 중 오류가 발생했습니다.',
    });
  }
});

// POST /api/scripts/validate
router.post('/validate', async (req: Request, res: Response) => {
  try {
    const { script, hook, tone } = req.body;

    if (!script || !hook) {
      return res.status(400).json({ success: false, error: '대본과 훅은 필수입니다.' });
    }

    const validation = await validateTone({ script, hook, tone: tone || 'friendly' });
    return res.json({ success: true, data: validation });
  } catch (error) {
    console.error('Tone validation error:', error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : '톤 검증 중 오류가 발생했습니다.',
    });
  }
});

export default router;
