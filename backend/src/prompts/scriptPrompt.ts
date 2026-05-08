import { ScriptGenerateRequest } from '../types/script';

export function buildScriptPrompt(req: ScriptGenerateRequest): string {
  const { topic, painPoint, emotion, tone, duration, character = '유유노마드' } = req;

  return `다음 입력값으로 유튜브 쇼츠 대본을 생성해주세요.

## 입력 정보
- 주제: ${topic}
- 시대 Pain Point: ${painPoint}
- 핵심 감정: ${emotion}
- 말투: ${tone === 'friendly' ? '친근한 반말' : '차분한 반말'}
- 길이: ${duration}초
- 캐릭터: ${character}

## 요구사항
1. 유유노마드 감정 문법 구조를 따를 것
2. 교훈적이거나 정보 전달적인 내용 금지
3. 감정 공감에 집중
4. ${duration}초에 맞는 분량 (1초당 약 3-4단어)
5. 자막 리듬을 위한 끊어읽기 표시 (/ 사용)

## 출력 형식 (JSON)
{
  "title": "영상 제목 (20자 이내, 클릭 유도)",
  "hook": "첫 1-2초 훅 (가장 강렬한 감정 문장)",
  "script": "전체 대본 (/ 로 자막 끊기 표시)",
  "emotionFlow": ["단계1", "단계2", "단계3", "단계4", "단계5"],
  "sceneGuide": "씬별 연출 가이드 (초반/중반/후반)",
  "subtitleStyle": "자막 스타일 설명",
  "bgmMood": "BGM 분위기 및 추천 장르"
}`;
}
