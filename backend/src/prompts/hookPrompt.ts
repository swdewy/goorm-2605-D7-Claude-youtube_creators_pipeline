import { IdeaGenerateRequest } from '../types/script';

export function buildIdeaGeneratePrompt(req: IdeaGenerateRequest): string {
  const { topic, target = '20-30대 직장인/프리랜서', count = 5 } = req;

  return `다음 주제로 유튜브 쇼츠 콘텐츠 아이디어를 ${count}개 생성해주세요.

## 입력 정보
- 주제: ${topic}
- 타겟 시청자: ${target}

## AI 시대 주요 Pain Point 예시
- AI 피로감 / 업데이트 스트레스
- 생산성 중독 / 끊임없는 비교
- 자기계발 피로 / 번아웃
- 디지털 과부하 / 정보 홍수
- AI 불안 / 뒤처질 것 같은 두려움

## 요구사항
1. 각 아이디어는 명확한 Pain Point 기반
2. 클릭을 유도하는 제목
3. 감정을 자극하는 훅
4. 콘텐츠 유형 분류

## 출력 형식 (JSON 배열)
[
  {
    "title": "콘텐츠 제목",
    "painPoint": "Pain Point",
    "emotion": "핵심 감정",
    "hook": "첫 문장 훅",
    "contentType": "콘텐츠 유형 (감정공감/생존로그/고백/관찰)"
  }
]`;
}

export function buildCalendarPrompt(
  scripts: { title: string; topic: string; emotion: string }[],
  startDate: string
): string {
  const scriptList = scripts
    .map((s, i) => `${i + 1}. "${s.title}" (주제: ${s.topic}, 감정: ${s.emotion})`)
    .join('\n');

  return `다음 콘텐츠로 2주 업로드 캘린더를 구성해주세요.

## 보유 콘텐츠
${scriptList}

## 업로드 규칙
- 월요일: 감정 공감 콘텐츠 (주초 시작 에너지)
- 수요일: 자유 주제
- 금요일: 생존 로그 (주말 직전 위로)
- 시작일: ${startDate}

## 콘텐츠 균형
- 연속으로 같은 감정/주제 배치 금지
- 감정 강도 변화 (강 → 약 → 강 패턴)

## 출력 형식 (JSON 배열)
[
  {
    "dayOfWeek": "요일",
    "contentType": "감정공감/생존로그",
    "title": "콘텐츠 제목",
    "emotion": "핵심 감정",
    "topic": "주제",
    "suggestedDate": "YYYY-MM-DD"
  }
]`;
}
