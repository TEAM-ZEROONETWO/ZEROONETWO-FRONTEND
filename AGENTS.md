# ZEROONETWO-FRONTEND

주문·배송 데이터에서 문제를 먼저 감지하고, 하나의 대화창에서 해결까지 이어가는 CS 전용 AI 에이전트의 프론트엔드. 5주 안에 완성하는 해커톤 프로젝트이며 프론트엔드는 1명이 개발한다. 단순한 구현을 우선한다.

## 영역

| 영역 | 내용 | 비중 |
| --- | --- | --- |
| `agent` | 고객용 CS 에이전트: 플로팅 제안, 대화창, 알림 | 메인 |
| `admin` | 상담사용 어드민: 문의 관리, 승인·반려, 인계, 행동 로그, 리포트 | 메인 |
| `demo` | 에이전트를 띄워 보여주는 목업 이사 앱 | 최소한으로 |

- 서비스 이름은 미확정이다. 폴더, 파일, 변수 이름에 서비스 이름을 쓰지 말고 `agent`를 쓴다.
- 문의 상태는 에이전트 처리 중, 승인 대기, 고객 응답 대기, 해결 완료의 4가지다.

## 폴더 구조

아직 없는 폴더는 필요할 때 이 구조에 맞춰 만든다.

```
src/
├─ app/
│  ├─ (demo)/     # 목업 이사 앱 라우트, 에이전트를 띄운다
│  └─ admin/      # 어드민 라우트
├─ features/
│  ├─ agent/      # 에이전트 컴포넌트, 훅, API, 타입
│  ├─ admin/      # 어드민 컴포넌트, 훅, API, 타입
│  └─ demo/       # 목업 이사 앱 화면, 컴포넌트, 고정 데이터
├─ components/    # 여러 영역에서 쓰는 공통 UI
├─ lib/           # API 클라이언트 등 공통 유틸
├─ mocks/         # MSW 목 API
├─ stores/        # 여러 영역에서 쓰는 Zustand 스토어
└─ types/         # 여러 영역에서 쓰는 타입
```

- `features/agent`는 `demo`와 `features/admin`의 코드를 import하지 않는다. 주문 번호 같은 값은 props로 받는다.
- `app/`에는 라우트와 레이아웃만 두고, 실제 구현은 `features/`에 둔다.
- 한 영역에서만 쓰는 코드는 그 영역 안에 둔다.

## 명령어

패키지 매니저는 pnpm만 사용한다.

| 명령어 | 용도 |
| --- | --- |
| `pnpm dev` | 개발 서버 |
| `pnpm lint:fix` | ESLint 검사 및 자동 수정 |
| `pnpm typecheck` | 타입 검사 |
| `pnpm format` | Prettier 적용 |
| `pnpm build` | 프로덕션 빌드 |
| `pnpm test:e2e` | Playwright로 핵심 화면 흐름 테스트 |

코드를 수정했으면 `pnpm lint`, `pnpm typecheck`, `pnpm format:check`를 통과시킨다. 화면 동작, 라우트, 설정을 바꿨으면 `pnpm test:e2e`도 통과시킨다. 이 명령은 빌드까지 확인한다.

`e2e/`에는 시연에 쓰는 핵심 흐름만 테스트로 남긴다. 요소는 클래스가 아니라 역할과 화면 문구로 찾는다.

## 코드 규칙

- 서버 컴포넌트를 기본으로 하고, 상태나 이벤트가 필요한 가장 작은 컴포넌트에만 `"use client"`를 붙인다.
- 서버 데이터는 TanStack Query로, 화면 상태는 Zustand나 `useState`로 관리한다. 서버 데이터를 Zustand에 복사하지 않는다.
- `cacheComponents`가 켜져 있다. 요청 시점 데이터를 다루기 전에 `node_modules/next/dist/docs/`의 관련 문서를 확인한다.
- API 호출은 `@/lib/api-client`의 `api`를 쓴다. 실패하면 `ApiError`가 던져진다.
- 쿼리는 영역별 `api/` 폴더에 `queryOptions`로 정의하고, query key는 `[대상, 종류, 조건]` 순서로 쓴다. 예시는 `src/features/admin/api/inquiries.ts`에 있다.
- API 명세가 나오기 전에는 `src/mocks/handlers/`에 목 응답을 추가한다. `NEXT_PUBLIC_API_MOCKING=enabled`일 때만 동작한다.
- 스타일은 Tailwind CSS 클래스로 작성한다.
- `any`를 쓰지 않는다. 다른 폴더의 코드는 `@/` 경로로 import한다.
- `NEXT_PUBLIC_` 환경 변수는 브라우저에 노출되므로 비밀 값을 넣지 않는다. 환경 변수를 추가하면 `.env.example`도 수정한다.
- 화면 문구와 주석은 한국어로 쓴다.

## 협업 규칙

브랜치, 커밋, 이슈, PR은 [CONTRIBUTING.md](CONTRIBUTING.md)를 따른다. 커밋 메시지는 `타입: 작업 내용 [#이슈번호]` 형식이며 전체 50자 이내다.

아래 Next.js 블록은 자동 생성되므로 수정하지 않는다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
