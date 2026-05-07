# 여행계획 내용 업데이트

## 원칙

상세 여행계획 변경은 기본적으로 [src/travelPlan.ts](../../src/travelPlan.ts)만 수정한다.
[src/App.tsx](../../src/App.tsx)는 레이아웃과 인터랙션을 담당하므로, 레이아웃 변경 요청이 없으면 수정하지 않는다.

## 수정 대상

- [timeline.md](../../timeline.md): 사람이 읽는 원본 여행계획 메모
- `TRIP`: 여행 제목, 부제, 날짜, 인원, 예산, 이동 요약
- `DAYS`: 일자별 도시, 테마, 날씨, 일정 항목
- 일정 항목: 시간, 제목, 장소, 유형, 비용, 주소, 전화번호, 태그, 팁, 사진 URL, 지도 검색어

## 작업 절차

1. [timeline.md](../../timeline.md)나 사용자가 준 최신 상세 계획을 기준으로 변경 내용을 확인한다.
2. [src/travelPlan.ts](../../src/travelPlan.ts)를 연다.
3. 기존 데이터 구조를 유지한 채 필요한 값만 수정한다.
4. 일정 항목의 `type`은 `move`, `food`, `see`, `stay`, `cafe`, `shop` 중 하나로 유지한다.
5. 선택 일정은 `optional: true`를 사용한다.
6. 수정 후 빌드한다.

```bash
npm run build
```

## 주의

- 레이아웃, 스타일, 애니메이션, 지도 영역 구조는 상세 계획 변경만으로 수정하지 않는다.
- 새 필드가 필요하면 먼저 [src/App.tsx](../../src/App.tsx)가 그 필드를 어떻게 표시할지 확인한다.
- 외부 사진 URL을 바꾸는 경우 HTTPS URL을 사용한다.
