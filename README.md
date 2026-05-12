# daejeon-travel

대전 2박 3일 여행 계획을 보여주는 정적 웹 페이지 프로젝트다.
Figma Make에서 옮겨온 레이아웃을 Vite/React로 유지하고, GitHub Pages에 배포한다.

## 현재 화면

- 여행 제목, 일정, 예산, 이동 정보가 있는 히어로 영역
- DAY 01 / DAY 02 / DAY 03 일정 목록
- Google Maps 기반 전체 동선 영역
- 일정 항목 클릭 시 열리는 상세 패널
- 패킹, 예약, 메모 푸터

## 업데이트 원칙

- 레이아웃과 인터랙션은 [src/App.tsx](src/App.tsx)에 둔다.
- 여행 일정, 장소, 비용, 팁, 사진 URL 같은 상세 계획 내용은 [src/travelPlan.ts](src/travelPlan.ts)에서 관리한다.
- [timeline.md](timeline.md)는 사람이 읽는 여행계획 메모이며, 화면에 반영할 때는 `src/travelPlan.ts` 데이터로 옮긴다.
- 상세 여행계획이 수정되면 `src/travelPlan.ts`의 내용만 바꾸고, 레이아웃 변경은 별도 요청이 있을 때만 한다.

## 실행

```bash
npm install
npm run dev
```

기본 개발 서버는 Vite가 안내하는 로컬 주소에서 확인한다.

## 검증

```bash
npm run build
npm audit --omit=dev
```

`npm run build`는 TypeScript 타입 검사를 수행한 뒤 GitHub Pages용 정적 파일을 `dist/`에 만든다.

## 배포

`main` 브랜치에 push하면 [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)이 `dist/`를 GitHub Pages artifact로 배포한다.
Vite `base`는 저장소명 기준 경로인 `/daejeon-travel/`로 설정되어 있다.

GitHub 저장소의 Pages 설정은 GitHub Actions 배포 소스를 사용해야 한다.
자세한 절차는 [docs/guide/github-pages.md](docs/guide/github-pages.md)를 따른다.

## 문서 진입점

- 프로젝트 요구사항: [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)
- Codex 규칙 인덱스: [rule/index.md](rule/index.md)
- 작업 로드맵: [subagents_docs/roadmap.md](subagents_docs/roadmap.md)
- 사용자 가이드: [docs/guide/README.md](docs/guide/README.md)
