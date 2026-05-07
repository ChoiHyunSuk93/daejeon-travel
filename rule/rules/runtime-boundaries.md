# Runtime 경계 규칙

## 목적

이 저장소에서 단일 source root와 non-runtime 영역을 어떻게 나누는지 정의한다.

## Source Root 디렉토리

- `src/`

## Runtime Entry

- [index.html](../../index.html)
- [src/main.tsx](../../src/main.tsx)
- [src/App.tsx](../../src/App.tsx)
- [src/travelPlan.ts](../../src/travelPlan.ts)
- [src/styles/](../../src/styles/)

## Non-Runtime 디렉토리

- `.codex/`
- `.github/`
- `rule/`
- `docs/`
- `subagents_docs/`
- `node_modules/`
- `dist/`

## 산출물 처리

- `dist/`는 `npm run build`로 생성되는 GitHub Pages 배포 산출물이다.
- `node_modules/`는 `npm install` 또는 `npm ci`로 생성되는 의존성 산출물이다.
- 산출물 디렉토리는 source root로 재분류하지 않는다.

## 모호성 처리

- 구현체는 단일 source root인 `src/` 아래에 둔다.
- 프로젝트 루트에 새로운 runtime 디렉토리를 추가해야 하는 요구가 생기면 먼저 source root 경계를 재검토한다.
- source root와 non-runtime 경계가 바뀌면 이 문서와 [rule/index.md](../index.md)를 같은 변경에서 갱신한다.
