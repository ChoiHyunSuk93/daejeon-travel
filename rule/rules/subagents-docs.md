# Subagents Docs 규칙

## 목적

`subagents_docs/`를 cycle-backed implementation work에서 메인 에이전트와 subagent가 공유하는 작업 문서 영역으로 정의한다.

## 범위

- `subagents_docs/`는 subagent working area다.
- `docs/guide/`와 `docs/implementation/`는 사람이 읽는 문서 영역이다.
- subagent 작업 기록은 `subagents_docs/`에만 둔다.
- `subagents_docs/` 작업 문서는 선택된 언어 설정을 따른다.
- `subagents_docs/roadmap.md`는 `PROJECT_OVERVIEW.md` 기준의 phase 로드맵과 완료 체크리스트를 관리한다.
- 메인 에이전트는 작업 분류, 계획 승인, 구현 통합, handoff 결정을 담당한다.
- 메인 에이전트는 필요할 때 subagent를 자율적으로 호출할 수 있고, 독립적인 분석 질문은 병렬 `explorer` 호출을 우선 고려한다.

## 디렉토리 역할

- `subagents_docs/roadmap.md`: phase와 완료 체크리스트를 관리하는 작업 로드맵
- `subagents_docs/cycles/`: planner, generator, evaluator가 함께 참조하는 phase별 단일 working document

## 문서 계약

- exact cycle 문서 경로, header 상태 전이, append-only section, provenance는 [\`rule/rules/cycle-document-contract.md\`](cycle-document-contract.md)를 기준으로 한다.
- 문서 본문 언어와 path 표기 규칙은 [\`rule/rules/language-policy.md\`](language-policy.md)를 기준으로 한다.
- overview, roadmap, phase gate는 [\`rule/rules/planning-roadmap.md\`](planning-roadmap.md)를 기준으로 한다.

## 순환 규칙

- 작은 직접 변경은 cycle 문서를 생략할 수 있다.
- 구현 cycle은 `subagents_docs/roadmap.md`의 한 phase 또는 phase section에 연결한다.
- 의존 관계가 있는 다음 phase는 선행 phase가 `PASS`가 되고 필수 체크리스트가 충족되기 전에는 시작하지 않는다.
- 중간 변경은 `main(plan+implementation) -> evaluator`로 진행한다.
- 큰 변경이지만 비교적 명확하면 `main-led decomposition + delegated implementation + evaluator`로 진행한다.
- 큰 변경이면서 모호하면 병렬 `explorer` 분석, 필요 시 planner assist, main-approved plan, delegated implementation, evaluator 순으로 진행한다.
- evaluator는 generator가 만든 구현 결과를 해당 plan과 acceptance criteria 기준으로 대표 사용자 surface 직접 검증을 포함한 strongest feasible 검증으로 평가한다.
- evaluator가 구현 결과에서 부족한 점이나 blocker를 확인하면 해당 phase의 checklist와 notes를 갱신하고, `FAIL`이면 외부 입력이 정말 필요한 경우가 아니면 같은 phase에서 다시 계획, 구현, 평가한다.
- 여러 계획이 독립이면 병렬로 돌릴 수 있지만, 의존성이 있으면 순차로 처리한다.
- 문서 분석 단계에서는 독립적인 질문을 explorer 병렬 호출로 나누고, implementation cycle 진입 전까지는 evaluation handoff를 열지 않는다.

## 문서 경계

- `subagents_docs/`에는 작업용 문서만 둔다.
- 신규 working record는 `subagents_docs/cycles/`에 쓴다.
- 사용자-facing 최종 브리핑은 evaluator pass 이후 [\`docs/implementation/AGENTS.md\`](../../docs/implementation/AGENTS.md)를 기준으로 `docs/implementation/`의 관심사 카테고리 안에 짧고 읽기 쉽게 남긴다.
- plan-only 상태나 generator-only 상태를 근거로 [\`docs/implementation/AGENTS.md\`](../../docs/implementation/AGENTS.md) 아래 최종 브리핑을 만들거나 갱신하지 않는다.
- 역할별 소유 문서를 섞어 쓰지 않는다.
- top-level `docs/implementation/briefings/` 디렉토리는 만들지 않는다.
