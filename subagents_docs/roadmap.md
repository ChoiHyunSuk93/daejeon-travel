# 프로젝트 로드맵

이 로드맵은 [PROJECT_OVERVIEW.md](../PROJECT_OVERVIEW.md)를 기준으로 phase를 나누고 완료 기준을 추적한다.
의존 관계가 있는 다음 phase는 선행 phase가 `PASS`가 되기 전에는 시작하지 않는다.

## 운영 규칙

- 각 phase는 `Status`, `Goal`, `Scope`, `Non-goals`, `Required Checklist`, `Verification`, `Cycle`, `Notes`를 유지한다.
- 구현 cycle은 한 phase 또는 명확한 phase section에 연결한다.
- evaluator가 `FAIL`을 기록하면 해당 phase의 checklist와 notes를 갱신하고 같은 phase에서 다시 순환한다.
- phase가 `PASS`가 되면 검수 근거와 연결 cycle을 이 문서에 반영한 뒤 다음 phase로 넘어간다.

## 관찰 신호

- Source root: `src/`
- Runtime entry: [index.html](../index.html), [src/main.tsx](../src/main.tsx)
- Layout surface: [src/App.tsx](../src/App.tsx)
- Travel plan data: [src/travelPlan.ts](../src/travelPlan.ts)
- Travel plan memo: [timeline.md](../timeline.md)
- Build command: `npm run build`
- Deployment: [.github/workflows/deploy-pages.yml](../.github/workflows/deploy-pages.yml)
- 테스트 디렉토리: 현재 없음

## Phase 0 - 프로젝트 기준선 정리

- `Status`: `PASS`
- `Goal`: 기존 Vite/React 화면을 기준으로 Codex 구조, 오버뷰, 로드맵, 규칙을 정리한다.
- `Scope`: `hs-init-project` scaffold, source root/non-runtime 경계, README, 프로젝트 오버뷰, 규칙 인덱스, guide 인덱스
- `Non-goals`: 여행 페이지 리디자인, 서버 기능 추가
- `Required Checklist`:
  - [x] [PROJECT_OVERVIEW.md](../PROJECT_OVERVIEW.md)가 실제 앱 목적과 현재 요청을 반영한다.
  - [x] source root와 non-runtime 경계가 rule 문서에 반영되어 있다.
  - [x] GitHub Pages 배포 전제가 문서와 설정에 반영되어 있다.
  - [x] 상세 여행계획 업데이트 범위가 데이터 파일 중심으로 정리되어 있다.
- `Verification`: `npm run build`, `npm audit --omit=dev`
- `Cycle`: small direct change, shared cycle document 생략
- `Notes`: 기준선 정리 완료. 후속 상세 일정 변경은 Phase 2 규칙을 따른다.

## Phase 1 - GitHub Pages 배포 안정화

- `Status`: `PASS`
- `Goal`: `main` push 후 GitHub Pages에 정적 산출물을 배포할 수 있게 한다.
- `Scope`: Vite base path, GitHub Actions Pages workflow, 배포 가이드
- `Non-goals`: GitHub 저장소 Pages UI 설정 직접 변경, 커스텀 도메인 설정
- `Required Checklist`:
  - [x] Vite `base`가 `/daejeon-travel/`로 설정되어 있다.
  - [x] Pages workflow가 `npm ci`, `npm run build`, artifact upload, deploy 순서로 구성되어 있다.
  - [x] 배포 가이드가 [docs/guide/github-pages.md](../docs/guide/github-pages.md)에 정리되어 있다.
- `Verification`: `npm run build`
- `Cycle`: small direct change, shared cycle document 생략
- `Notes`: GitHub 저장소 UI의 Pages source는 GitHub Actions로 설정해야 한다.

## Phase 2 - 여행계획 내용 갱신

- `Status`: `pending`
- `Goal`: 여행계획 상세 내용 변경 요청을 레이아웃 변경 없이 반영한다.
- `Scope`: [src/travelPlan.ts](../src/travelPlan.ts)의 `TRIP`, `DAYS`, 일정 항목 데이터
- `Non-goals`: 레이아웃 리디자인, 애니메이션 구조 변경, 데이터 외부화
- `Required Checklist`:
  - [ ] 요청된 변경이 데이터 내용 변경인지 레이아웃 변경인지 구분한다.
  - [ ] 데이터 내용 변경이면 [src/travelPlan.ts](../src/travelPlan.ts)만 수정한다.
  - [ ] 레이아웃 변경이 필요한 경우 별도 요청 또는 승인 근거를 남긴다.
  - [ ] `npm run build`로 검증한다.
- `Verification`: `npm run build`, 필요 시 브라우저 수동 확인
- `Cycle`: `subagents_docs/cycles/[NN-travel-plan-update].md`
- `Notes`: 상세 계획 변경의 기본 단위는 내용 갱신이다.
