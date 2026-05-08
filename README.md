# 유유노마드 스크립트 파이프라인

AI 시대의 감정 콘텐츠 자동화 시스템. 유유노마드 스타일의 유튜브 쇼츠 대본을 생성하고 관리합니다.

## 주요 기능

| 기능 | 설명 |
|---|---|
| 아이디어 생성 | 주제 입력 → AI가 Pain Point 기반 콘텐츠 아이디어 생성 |
| 대본 생성 | 유유노마드 감정 문법(시대불안 → 공감 → 생존결론) 기반 대본 자동 작성 |
| 감정 분석 | 생성된 대본의 감정 흐름 및 캐릭터 일관성 분석 |
| 톤 검증 | 교훈적 말투 제거, 공감 강도 점수화 |
| 콘텐츠 캘린더 | 월/수/금 업로드 스케줄 자동 구성 |

## 기술 스택

**Frontend**
- React 18 + TypeScript + Vite
- Tailwind CSS
- Zustand (상태 관리)
- TanStack Query (서버 상태)
- React Router v6

**Backend**
- Node.js + Express + TypeScript
- OpenAI API (`gpt-4o`)

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경변수 설정

```bash
cp backend/.env.example backend/.env
```

`backend/.env` 파일에 OpenAI API 키를 입력합니다:

```
OPENAI_API_KEY=sk-...
PORT=3002
```

> API 키는 [platform.openai.com](https://platform.openai.com)에서 발급받을 수 있습니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

- 백엔드: http://localhost:3002
- 프론트엔드: http://localhost:5173

## API 엔드포인트

| Method | Endpoint | 설명 |
|---|---|---|
| POST | `/api/scripts/generate` | 대본 생성 |
| POST | `/api/scripts/analyze` | 감정 분석 |
| POST | `/api/scripts/validate` | 톤 검증 |
| POST | `/api/ideas/generate` | 아이디어 생성 |
| POST | `/api/ideas/calendar` | 콘텐츠 캘린더 생성 |

## 프로젝트 구조

```
├── backend/
│   ├── src/
│   │   ├── agents/        # AI 에이전트 (generateScript, generateIdeas 등)
│   │   ├── prompts/       # 프롬프트 빌더
│   │   ├── routes/        # Express 라우터
│   │   ├── services/      # OpenAI 클라이언트
│   │   ├── types/         # TypeScript 타입 정의
│   │   └── server.ts
│   └── .env.example
└── frontend/
    └── src/
        ├── components/    # Navigation, ScriptCard, LoadingSpinner
        ├── pages/         # Dashboard, IdeaGenerator, ScriptGenerator, ContentCalendar
        ├── services/      # API 호출
        ├── store/         # Zustand 스토어
        └── types/
```

## 유유노마드 감정 문법

콘텐츠는 다음 5단계 구조로 생성됩니다:

1. **시대 불안** — Hook (클릭 유도)
2. **현실 행동 묘사** — 공감 형성
3. **감정 심화** — 공감 극대화
4. **공감 전환** — 위로
5. **작은 생존 결론** — 마무리
