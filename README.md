# MediCheck FE

새 약을 먹기 전, 내 복용약과 기저질환에 부딪히지 않는지 확인하는 맞춤 약물 안전 웹 서비스의 프론트엔드입니다.

## 시작하기

Node.js 22.22 이상이 필요합니다.

```bash
npm install
npm run dev
```

`http://localhost:5173`에서 확인합니다. `/api` 요청은 `http://localhost:8080`(BE)으로 전달되므로 로컬에서는 환경 변수와 CORS 설정이 필요 없습니다. 배포할 때는 `.env.template`을 참고해 `VITE_API_BASE_URL`을 설정합니다.

## 명령어

| 명령어              | 설명                       |
| ------------------- | -------------------------- |
| `npm run dev`       | 개발 서버 실행             |
| `npm run build`     | 타입 검사 후 프로덕션 빌드 |
| `npm run typecheck` | 타입 검사                  |
| `npm run lint`      | 린트 (oxlint)              |
| `npm run format`    | 코드 정렬 (Prettier)       |

## 기술 스택

React 19, TypeScript, Vite, React Router, TanStack Query, axios, Tailwind CSS

## 폴더 구조

```
src/
├─ api/          API 클라이언트, 공통 응답 타입, 에러
├─ components/   공용 컴포넌트 (layout: 화면 틀, 하단 탭)
├─ constants/    경로 등 상수
├─ pages/        화면
└─ router.tsx    라우트 정의
```

`@/`는 `src/`를 가리킵니다.

## API 호출

`request`는 BE 공통 응답에서 `data`만 꺼내 반환하고, 실패하면 `ApiError`(`code`, `message`, `status`)를 던집니다.

```ts
const drugs = await request<Drug[]>({ url: '/api/drugs', params: { keyword } })
```
