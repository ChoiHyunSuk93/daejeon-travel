---
name: code-implementation
description: 승인된 변경 계획을 기준으로 코드, 설정, 스크립트, 템플릿을 수정하고 집중된 검증을 수행하는 구현 작업에 사용한다.
---

# Code Implementation

편집 전에 [`rule/index.md`](../../../rule/index.md), [`rule/rules/instruction-model.md`](../../../rule/rules/instruction-model.md), [`rule/rules/subagent-orchestration.md`](../../../rule/rules/subagent-orchestration.md), [`rule/rules/planning-roadmap.md`](../../../rule/rules/planning-roadmap.md), [`rule/rules/cycle-document-contract.md`](../../../rule/rules/cycle-document-contract.md), [`rule/rules/language-policy.md`](../../../rule/rules/language-policy.md)를 읽는다.

이 저장소는 기존 프로젝트 신호를 관찰한 상태이므로 구현은 아래 영역과 툴링부터 우선 고려한다.

## 관찰된 source root

- `src/`

## 관찰된 툴링 또는 설정 파일

- `package-lock.json`
- `package.json`
- `tsconfig.json`

- 승인된 변경 계획 기준으로 위 source root를 우선 수정 대상으로 본다.
- 관찰된 툴링과 설정 파일이 있으면 그 신호에 맞춰 검증과 편집 범위를 맞춘다.
- user-facing 문서와 working record를 섞지 않고, 구현 근거는 cycle 문서와 rule 문서를 참조형으로 남긴다.
