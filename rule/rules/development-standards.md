# 개발 표준 규칙

## 목적

이 저장소의 Vite/React 정적 웹 페이지 구현 품질 기준을 규정한다.

## 관찰된 프로젝트 신호

- Source root: `src/`
- Runtime entry: [index.html](../../index.html), [src/main.tsx](../../src/main.tsx)
- Main layout: [src/App.tsx](../../src/App.tsx)
- Travel plan data: [src/travelPlan.ts](../../src/travelPlan.ts)
- Styles: [src/styles/](../../src/styles/)
- Package manager lockfile: [package-lock.json](../../package-lock.json)
- Build command: `npm run build`
- Deployment workflow: [.github/workflows/deploy-pages.yml](../../.github/workflows/deploy-pages.yml)

## 구조 기반 규정

- 구현 파일은 단일 source root인 `src/` 아래에 둔다.
- 상세 여행계획 내용은 [src/travelPlan.ts](../../src/travelPlan.ts)에 둔다.
- 레이아웃과 인터랙션은 [src/App.tsx](../../src/App.tsx)에 둔다.
- GitHub Pages 배포 전제 때문에 Vite `base`는 `/daejeon-travel/`을 유지한다.
- `dist/`와 `node_modules/`는 산출물이므로 구현 대상으로 취급하지 않는다.

## 작업 대원칙

### 구현 전 사고

- 구현 전에 가정, 불확실성, 가능한 해석, 주요 절충점을 명시한다.
- 요구가 불명확하면 조용히 해석을 고르지 말고 무엇이 혼란스러운지 밝히고 질문한다.
- 더 단순한 접근이 있거나 요청 자체에 조정이 필요하면 구현 전에 말한다.

### 단순성 우선

- 요청받은 문제를 해결하는 최소 변경만 작성한다.
- 요청받지 않은 기능, 단일 사용처를 위한 추상화, 불필요한 유연성이나 설정 가능성을 추가하지 않는다.
- 같은 요구를 훨씬 적은 코드로 해결할 수 있다면 더 단순하게 다시 쓴다.

### 외과적 변경

- 변경한 모든 줄은 사용자 요청과 직접 연결되어야 한다.
- 상세 여행계획 변경 요청에서는 [src/travelPlan.ts](../../src/travelPlan.ts)를 우선 수정하고, 레이아웃 파일은 수정하지 않는다.
- 기존 스타일을 따른다. 선호하는 방식이 달라도 현재 코드베이스의 관례를 우선한다.
- 변경으로 인해 새로 생긴 unused import, 변수, 함수, dead code만 정리한다.

### 목표 기반 실행

- 작업을 검증 가능한 성공 기준으로 바꾼다.
- 브라우저 화면에 영향을 주는 변경은 `npm run build`를 기본 검증으로 실행한다.
- 배포 관련 변경은 GitHub Actions workflow와 Vite base path를 함께 확인한다.

## 기본 품질 기대치

- 레이아웃 변경과 여행계획 데이터 변경을 분리한다.
- 표시되는 텍스트와 링크 데이터는 [src/travelPlan.ts](../../src/travelPlan.ts)의 구조를 통해 관리한다.
- 오류는 올바른 경계에서 처리하고, 조용히 실패하는 동작은 피한다.
- 동작이 바뀌면 관련 문서와 규칙도 함께 맞춘다.

## 검증 기대치

- 기본 검증 명령은 `npm run build`다.
- 의존성 보안 상태는 필요 시 `npm audit --omit=dev`로 확인한다.
- 자동화 테스트가 아직 없으므로, 사용자 표면 확인이 필요한 경우 브라우저 수동 검증 메모를 남긴다.
