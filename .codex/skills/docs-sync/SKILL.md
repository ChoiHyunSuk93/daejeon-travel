---
name: docs-sync
description: 코드나 규칙 변경에 맞춰 README, guide, rule, implementation briefing을 동기화하는 문서 정리 작업에 사용한다.
---

# Docs Sync

작성 전에 [`rule/index.md`](../../../rule/index.md), [`rule/rules/documentation-boundaries.md`](../../../rule/rules/documentation-boundaries.md), [`rule/rules/readme-maintenance.md`](../../../rule/rules/readme-maintenance.md), [`rule/rules/planning-roadmap.md`](../../../rule/rules/planning-roadmap.md), [`rule/rules/language-policy.md`](../../../rule/rules/language-policy.md)를 읽는다.

이 저장소는 기존 문서 신호를 가진 상태에서 초기화되므로 문서 동기화는 아래 관찰값부터 시작한다.

## 관찰된 docs 항목

- 관찰된 top-level docs 항목이 아직 없다.

## 관찰된 주요 최상위 파일

- `.gitignore`
- `ATTRIBUTIONS.md`
- `index.html`
- `package-lock.json`
- `package.json`
- `postcss.config.mjs`
- `timeline.md`
- `tsconfig.json`
- `tsconfig.node.json`
- `vite.config.ts`

- 기존 README와 docs 구조가 의미 있으면 generic 재서술보다 우선 보존·보강한다.
- README, guide, rule, implementation briefing의 경계를 유지한다.
- 실제로 바뀐 사용자 영향과 운영 사실만 반영하고, stable rule text는 참조형으로 연결한다.
