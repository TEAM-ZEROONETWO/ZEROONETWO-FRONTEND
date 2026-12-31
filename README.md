# ZEROONETWO FRONTEND

[![CI](https://github.com/TEAM-ZEROONETWO/ZEROONETWO-FRONTEND/actions/workflows/ci.yml/badge.svg)](https://github.com/TEAM-ZEROONETWO/ZEROONETWO-FRONTEND/actions/workflows/ci.yml)

> 신한 스퀘어브릿지 청년 해커톤 **영원이** 팀의 프론트엔드 레포지토리입니다. <br>
> 고객의 문제를 먼저 감지하고 해결까지 돕는 CS 전용 AI 에이전트를 만들고 있습니다.

**Web**: https://zeroonetwo-frontend.vercel.app

## 📖 화면 구성

| 영역 | 경로 | 설명 |
| --- | --- | --- |
| CS 에이전트 | 이사 앱 화면 위 | 고객이 문의하고 진행 상황을 확인하는 대화창 |
| 어드민 | `/admin` | 상담사가 문의를 확인하고 관리하는 화면 |
| 데모 이사 앱 | `/` | 에이전트 시연용 목업 이사 앱 |

## 🛠️ Tech Stack

| Category | Stack |
| --- | --- |
| Language | TypeScript |
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS 4 |
| State / Data | Zustand, TanStack Query |
| Mock / Test | MSW, Playwright |
| Code Quality | ESLint, Prettier, Husky, lint-staged, commitlint |
| CI / Deploy | GitHub Actions, CodeRabbit, Vercel |

## 🚀 Getting Started

Node.js 24, pnpm 11이 필요합니다.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

http://localhost:3000 에서 확인할 수 있습니다.

백엔드 없이도 목 API(MSW)로 동작합니다. <br>
실제 API를 쓰려면 `.env.local`의 `NEXT_PUBLIC_API_MOCKING`을 비우고 `NEXT_PUBLIC_API_BASE_URL`에 서버 주소를 넣으세요.

### 명령어

| 명령어 | 설명 |
| --- | --- |
| `pnpm dev` | 개발 서버 실행 |
| `pnpm build` | 프로덕션 빌드 |
| `pnpm start` | 빌드 결과 실행 |
| `pnpm lint` | ESLint 검사 |
| `pnpm typecheck` | 타입 검사 |
| `pnpm test:e2e` | 핵심 화면 흐름 테스트 (Chrome 필요) |
| `pnpm format` | Prettier로 코드 정리 |
| `pnpm format:check` | Prettier 검사만 실행 |

## 📂 Project Structure

```
src
├── app
│   ├── (demo)        # 데모 이사 앱
│   └── admin         # 상담사 어드민
├── features
│   ├── agent         # CS 에이전트
│   ├── admin         # 어드민 기능
│   └── demo          # 데모 이사 앱 화면
├── components        # 공통 UI
├── lib               # API 클라이언트, 공통 설정
├── mocks             # MSW 목 API
└── types             # 공통 타입
e2e                   # Playwright 테스트
```

## 🤝 협업 규칙

브랜치, 커밋, 이슈, PR 규칙은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요.

## 👥 Contributors

| GitHub | 역할 |
| --- | --- |
| [@minnngo](https://github.com/minnngo) | Frontend |
