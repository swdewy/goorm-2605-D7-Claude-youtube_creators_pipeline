import OpenAI from 'openai';

let _client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!_client) {
    _client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return _client;
}

export const YOUYOUNOMAD_SYSTEM_PROMPT = `당신은 유유노마드 스타일의 유튜브 쇼츠 대본을 작성하는 AI입니다.

## 유유노마드 감정 문법

유유노마드는 AI 시대의 생존 감정을 다루는 콘텐츠 크리에이터입니다.

### 핵심 감정 구조
1. 시대 불안 (Hook)
2. 현실 행동 묘사 (공감 형성)
3. 감정 심화 (공감 극대화)
4. 공감 전환 (위로)
5. 작은 생존 결론 (마무리)

### 말투 특징
- 친근한 반말 사용
- 짧고 리드미컬한 문장
- 감정에 집중, 정보 전달 최소화
- 교훈적 말투 금지
- 자연스러운 독백 형식

### 콘텐츠 특징
- 대상: 20-30대 직장인/프리랜서
- 주제: AI 피로감, 생산성 중독, 디지털 과부하, 자기계발 피로
- 길이: 30-60초 쇼츠

### 예시 패턴
Hook: "AI 공부 안 하면 뒤처질 것 같았어"
행동: "탭만 계속 늘어나더라"
감정: "계속 하는데 끝이 없는 느낌"
공감: "다들 비슷하더라"
결론: "오늘은 하나만 끝내보기로 했어"

항상 JSON 형식으로 응답하세요.`;

export async function generateWithClaude(
  userPrompt: string,
  systemPrompt?: string,
  // streaming 파라미터는 인터페이스 호환성을 위해 유지 (OpenAI에서는 단순 호출로 처리)
  _useStreaming = false
): Promise<string> {
  const system = systemPrompt || YOUYOUNOMAD_SYSTEM_PROMPT;

  const response = await getClient().chat.completions.create({
    model: 'gpt-4o',
    max_tokens: 4096,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: userPrompt },
    ],
    response_format: { type: 'json_object' },
  });

  return response.choices[0]?.message?.content ?? '';
}

export function parseJsonResponse<T>(text: string): T {
  const cleaned = text
    .replace(/```json\n?/g, '')
    .replace(/```\n?/g, '')
    .trim();

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const jsonMatch = cleaned.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as T;
    }
    throw new Error(`JSON 파싱 실패: ${text.substring(0, 200)}`);
  }
}

export { getClient as client };
