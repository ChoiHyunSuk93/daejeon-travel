# 여행계획 내용 관리 규칙

## 목적

이 저장소에서 여행계획 상세 내용 변경과 레이아웃 변경의 경계를 정의한다.

## 기준 파일

- 데이터 기준 파일: [src/travelPlan.ts](../../src/travelPlan.ts)
- 레이아웃 기준 파일: [src/App.tsx](../../src/App.tsx)
- 사람이 읽는 여행계획 메모: [timeline.md](../../timeline.md)
- 업데이트 가이드: [docs/guide/travel-plan-updates.md](../../docs/guide/travel-plan-updates.md)

## 기본 규칙

- 여행 일정, 장소, 비용, 주소, 전화번호, 태그, 팁, 사진 URL, 지도 검색어 변경은 [src/travelPlan.ts](../../src/travelPlan.ts)에서 처리한다.
- [timeline.md](../../timeline.md)가 수정되면 화면 반영은 [src/travelPlan.ts](../../src/travelPlan.ts) 데이터 변경으로 수행한다.
- 레이아웃, 섹션 구조, 애니메이션, 상세 패널 표시 방식, 지도 영역 구조는 [src/App.tsx](../../src/App.tsx)의 책임이다.
- 사용자가 상세 여행계획 변경만 요청한 경우 [src/App.tsx](../../src/App.tsx)를 수정하지 않는다.
- 레이아웃 변경이 필요하면 여행계획 내용 변경과 별도 범위로 다루고, 요청 또는 승인 근거를 남긴다.

## 데이터 구조 규칙

- `TRIP`은 여행 전체 요약을 담는다.
- `DAYS`는 일자별 계획을 담는다.
- `Activity.type`은 `move`, `food`, `see`, `stay`, `cafe`, `shop` 중 하나를 사용한다.
- 선택 일정은 `optional: true`로 표시한다.
- 지도 링크 검색 품질이 필요하면 `search` 또는 `mapQuery` 값을 명시한다.

## 검증

- 데이터 변경 후 `npm run build`를 실행한다.
- 화면 표시가 의심되는 경우 브라우저에서 일정 목록과 상세 패널을 확인한다.
