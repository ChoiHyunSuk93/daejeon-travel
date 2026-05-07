# 프로젝트 오버뷰

이 문서는 `daejeon-travel`의 기준 요구사항 명세서다.
구현 계획과 phase 로드맵은 이 문서를 기준으로 작성한다.

## 목적

- 대전 1박 2일 여행 계획을 정적 웹 페이지로 제공한다.
- Figma Make에서 옮긴 스타일리시한 여행 계획 레이아웃을 유지한다.
- GitHub Pages로 배포 가능한 Vite/React 프로젝트로 운영한다.

## 사용자와 운영자

- 여행 계획을 보는 사용자는 브라우저에서 일정, 장소, 비용, 팁, 지도 링크를 확인한다.
- 운영자는 여행계획이 바뀔 때 레이아웃을 건드리지 않고 데이터 내용만 갱신한다.

## 핵심 흐름

- 사용자는 페이지를 스크롤하며 여행 개요, 전체 동선, 일자별 일정을 확인한다.
- 사용자는 일정 행을 클릭해 상세 패널을 열고 비용, 주소, 전화번호, 팁, 지도 링크를 확인한다.
- 운영자는 [src/travelPlan.ts](src/travelPlan.ts)의 `TRIP`과 `DAYS` 데이터를 수정해 상세 계획 변경을 반영한다.
- `main` 브랜치 push 후 GitHub Actions가 빌드 산출물을 GitHub Pages에 배포한다.

## 구조

- Source root: `src/`
- 레이아웃/인터랙션: [src/App.tsx](src/App.tsx)
- 여행계획 데이터: [src/travelPlan.ts](src/travelPlan.ts)
- 여행계획 메모: [timeline.md](timeline.md)
- 스타일: [src/styles/](src/styles/)
- GitHub Pages workflow: [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)
- Non-runtime: `.codex/`, `rule/`, `docs/`, `subagents_docs/`, `.github/`, `node_modules/`, `dist/`

## 요구사항

- 현재 Figma Make 기반 레이아웃과 시각 구조를 유지한다.
- 여행계획 상세 내용 변경은 기본적으로 [src/travelPlan.ts](src/travelPlan.ts) 수정만으로 반영한다.
- 레이아웃, 섹션 구조, 애니메이션, 스타일 토큰 변경은 명시 요청이 있을 때만 수행한다.
- GitHub Pages 배포 기준으로 Vite `base`를 `/daejeon-travel/`로 유지한다.
- 배포 전 `npm run build`가 통과해야 한다.

## 비범위

- 여행 예약, 결제, 계정, 서버 API 기능은 현재 범위가 아니다.
- 여행계획 데이터를 외부 CMS나 API로 옮기는 것은 현재 범위가 아니다.
- 레이아웃 리디자인은 상세 계획 변경 작업의 기본 범위가 아니다.

## 제약과 결정

- 프로젝트의 단일 source root는 `src/`다.
- `dist/`는 빌드 산출물이므로 커밋하지 않는다.
- `node_modules/`는 설치 산출물이므로 커밋하지 않는다.
- GitHub Pages 배포는 GitHub Actions artifact 배포 방식을 사용한다.
- 상세 계획 업데이트 정책은 [rule/rules/travel-plan-content.md](rule/rules/travel-plan-content.md)를 따른다.

## 미해결 질문

- 최종 공개 URL에 커스텀 도메인을 붙일지 아직 정해지지 않았다.
- 사진 URL을 외부 Unsplash URL로 계속 둘지, 프로젝트 소유 asset으로 옮길지는 아직 정해지지 않았다.
