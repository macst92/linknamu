# 링크나무 (Link in Bio 서비스)
## 프로젝트 개요
Linktree처럼 내 모든 링크를 한 페이지에 모아 두고 하나의 URL로 공유할 수 있는 서비스입니다.
## 기술 스택
- Next.js 16 (App Router)
- Tailwind CSS
- MongoDB Atlas (클릭 수 저장)
- Vercel (배포)
## 주요 기능
- 프로필 표시 (이름, 소개, 사진)
- 링크 카드 목록
- 링크 클릭 수 집계
## 코드 규칙
- TypeScript 사용
- 컴포넌트는 src/components/ 아래에 작성
- 환경 변수는 .env.local에 저장 (절대 커밋하지 않음)
- 모바일 우선 반응형 디자인

## 명령어
`linknamu/` 에서 실행한다. Node.js 20.9 이상.

- `npm run dev` — 개발 서버 (http://localhost:3000)
- `npm run build` / `npm start` — 프로덕션 빌드와 실행
- `npm test` — 테스트 전체 (Vitest, `test/*.test.ts`)
- `npx vitest run test/links.test.ts -t "중복"` — 파일 하나, 이름이 맞는 테스트만
- `npm run lint` / `npm run typecheck`

## 구조
- 프로필과 링크 목록은 `src/config/site.ts` 에서만 고친다. `src/lib/site.ts` 가 불러올 때 `validateLinks` 로 검사하므로 잘못된 링크는 빌드에서 실패한다. 링크 `id` 는 클릭 수 저장 키이므로 바꾸지 않는다.
- 링크 카드는 실제 주소가 아니라 `/go/[id]` (`src/app/go/[id]/route.ts`) 를 가리킨다. 이 Route Handler 가 클릭 수를 올리고 302 로 보낸다. 저장이 실패해도 리다이렉트는 한다. prefetch 로 잘못 세지지 않도록 링크 카드는 `next/link` 가 아닌 `<a>` 를 쓴다.
- 클릭 수 저장소는 `src/lib/clicks.ts` 의 `getClickStore()`. `MONGODB_URI` 가 있으면 MongoDB (`clicks` 컬렉션, 문서 `{ _id: 링크 id, count }`), 없으면 메모리 (재시작 시 사라짐). 환경 변수 목록은 `.env.example`.
- `next.config.ts` 에서 Cache Components 가 켜져 있다. 요청마다 새로 읽어야 하는 데이터 (예: `/stats` 의 클릭 수) 는 `await connection()` 후 읽고 `<Suspense>` 로 감싼다. 홈(`/`)은 카드까지 정적으로 미리 렌더링되고, 카드의 클릭 수 배지(`ClickCount`)만 요청 때 채워진다. 한 요청 안의 클릭 수 조회는 `src/lib/click-counts.ts` 의 `getClickCounts` (React `cache`) 로 한 번만 한다.
- 색과 글꼴은 `src/app/globals.css` 의 `@theme` 토큰 (`leaf`(포인트 색), `ink`, `muted`, `card`, `card-hover`, `glass-edge`, `line` 등) 으로 쓴다. 배경은 크림색→살구색 그라데이션이고, 글래스 카드 뒤에 비칠 빛 번짐을 `body::before`·`::after` 로 깐다. Pretendard 는 npm 패키지에서 불러온다.
- `/stats` 는 인증이 없다 (검색 노출만 막음).

이 Next.js 버전은 학습 데이터와 다를 수 있다. 코드를 쓰기 전에 @AGENTS.md 의 안내대로 `node_modules/next/dist/docs/` 를 확인한다.
