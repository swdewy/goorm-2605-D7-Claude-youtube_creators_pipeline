import { Script } from '../types/script';
import { generateWithClaude, parseJsonResponse } from '../services/claude';

interface ToneValidationResult {
  isValid: boolean;
  score: number;
  issues: string[];
  correctedScript?: string;
}

const VALIDATION_PROMPT_SYSTEM = `당신은 유유노마드 콘텐츠의 품질을 검수하는 에디터입니다.
다음 기준으로 대본을 평가하고 교정합니다:
- 교훈적/설명적 말투 제거
- 과도한 정보 전달 제거
- 감정 공감 강화
- 캐릭터 일관성 유지
항상 JSON 형식으로 응답하세요.`;

export async function validateTone(script: Pick<Script, 'script' | 'hook' | 'tone'>): Promise<ToneValidationResult> {
  const prompt = `다음 대본의 톤을 검사해주세요.

훅: ${script.hook}
대본: ${script.script}
톤: ${script.tone === 'friendly' ? '친근한 반말' : '차분한 반말'}

## 검사 항목
1. 교훈적 말투 여부 (있으면 감점)
2. 과도한 정보 전달 (있으면 감점)
3. 감정 공감 부족 (부족하면 감점)
4. 캐릭터 일관성 (흔들리면 감점)
5. 현실 행동 묘사 (없으면 감점)

## 출력 형식 (JSON)
{
  "isValid": true/false,
  "score": 0-100,
  "issues": ["발견된 문제1", "문제2"],
  "correctedScript": "수정된 대본 (문제가 있을 경우에만)"
}`;

  const rawText = await generateWithClaude(prompt, VALIDATION_PROMPT_SYSTEM);
  return parseJsonResponse<ToneValidationResult>(rawText);
}
