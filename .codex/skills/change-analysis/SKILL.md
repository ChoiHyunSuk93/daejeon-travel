---
name: change-analysis
description: 요구사항 해석, 영향 범위 파악, acceptance criteria 정리, non-goal과 위험 식별 같은 변경 분석 작업에 사용한다. 구현이 확정되지 않은 상태에서는 이 skill을 우선 사용한다.
---

# Change Analysis

작성 전에 [`rule/index.md`](../../../rule/index.md), [`rule/rules/instruction-model.md`](../../../rule/rules/instruction-model.md), [`rule/rules/subagent-orchestration.md`](../../../rule/rules/subagent-orchestration.md), [`rule/rules/planning-roadmap.md`](../../../rule/rules/planning-roadmap.md), [`rule/rules/cycle-document-contract.md`](../../../rule/rules/cycle-document-contract.md), [`rule/rules/language-policy.md`](../../../rule/rules/language-policy.md)를 읽는다.

이 저장소는 기존 프로젝트를 관찰한 뒤 Codex 구조를 얹은 상태다. 변경 분석은 아래 관찰 신호부터 시작한다.

## 관찰된 source root

- `src/`

## 관찰된 최상위 구조

- `dist/`
- `node_modules/`
- `src/`

## 관찰된 docs 신호

- 관찰된 top-level docs 신호가 아직 없다.

- 영향 범위, acceptance criteria, non-goal, 위험 요소를 위 관찰 영역 기준으로 정리한다.
- 작업을 `small`, `medium`, `large-clear`, `large-ambiguous`로 분류한 뒤 하네스 경로를 고른다.
- 독립적인 문서 분석 질문은 병렬 `explorer` 호출을 우선 고려한다.
- 기존 docs/rule 신호가 있으면 generic placeholder보다 우선 참조한다.
- 구현 자체를 대신하지 않고, 관련 근거는 cycle 문서와 rule 문서에 참조형으로 남긴다.
