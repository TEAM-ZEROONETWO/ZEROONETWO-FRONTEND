# ZEROONETWO-FRONTEND
영원히영원이...

주문·배송 데이터에서 문제를 먼저 감지하고, 하나의 대화창에서 해결까지 이어가는 CS 전용 AI 에이전트의 프론트엔드입니다.

## 기술 스택

Next.js (App Router) · TypeScript · Tailwind CSS · Zustand · TanStack Query

## 시작하기

Node.js 24, pnpm 11이 필요합니다.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

- 데모 쇼핑몰: http://localhost:3000
- 상담사 어드민: http://localhost:3000/admin

백엔드 없이도 목 API(MSW)로 동작합니다. 실제 API를 쓰려면 `.env.local`의 `NEXT_PUBLIC_API_MOCKING`을 비우세요.

## 명령어

| 명령어 | 설명 |
| --- | --- |
| `pnpm dev` | 개발 서버 실행 |
| `pnpm build` | 프로덕션 빌드 |
| `pnpm start` | 빌드 결과 실행 |
| `pnpm lint` | ESLint 검사 |
| `pnpm typecheck` | 타입 검사 |
| `pnpm format` | Prettier로 코드 정리 |
| `pnpm format:check` | Prettier 검사만 실행 |

## 협업 규칙

브랜치, 커밋, 이슈, PR 규칙은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요.
