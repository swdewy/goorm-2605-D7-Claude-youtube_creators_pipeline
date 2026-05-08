import { Script } from '../types/script';

export function buildEmotionAnalysisPrompt(script: Pick<Script, 'script' | 'hook' | 'emotion' | 'topic'>): string {
  return `다음 쇼츠 대본의 감정 문법을 분석해주세요.

## 대본
훅: ${script.hook}
내용: ${script.script}
핵심 감정: ${script.emotion}
주제: ${script.topic}

## 분석 기준
1. 캐릭터 일관성 (유유노마드 스타일 유지 여부)
2. 감정 흐름의 자연스러움
3. 공감 포인트의 명확성
4. 과도한 정보 전달 여부 (없어야 함)
5. 교훈적 말투 여부 (없어야 함)

## 출력 형식 (JSON)
{
  "primaryEmotion": "주요 감정",
  "emotionFlow": ["흐름1", "흐름2", "흐름3"],
  "empathyPoints": ["공감 포인트1", "공감 포인트2"],
  "characterConsistency": 85,
  "suggestions": ["개선 제안1", "개선 제안2"]
}`;
}
