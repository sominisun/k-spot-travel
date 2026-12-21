# Gate 6 - Measurement and Monetization 검수 기록

> **현재 실행 기준 (2026-09-17):** [44번 전체 웹 기준표](44-WEB-MASTER-AND-DISCOVERY-2026-09-17.md)를 따릅니다. 아래 내용은 작성 시점의 계획·기록이며, Gate 완료 표시가 현재 전체 웹 완성 또는 도메인 릴리즈 승인을 뜻하지 않습니다.

> 판정: 완료  
> 검수일: 2026-09-10  
> 범위: GA4 이벤트, 구매 퍼널, AdSense 지면 경계, 동의·개인정보 문구

## 1. 완료 기준

Korea Lens, My Korea Lens, Trip Edition의 핵심 행동이 동의 후 GA4로 전달되고, 광고는 허용된 무료 편집 지면에서만 표시된다. 분석·광고 쿠키는 동의 전에 활성화되지 않으며 사용자가 하단의 `Cookie settings`에서 선택을 다시 열 수 있어야 한다.

## 2. 이벤트 분류

### Korea Lens 참여

| 단계 | 이벤트 | 주요 매개변수 |
|---|---|---|
| 진입 | `lens_viewed` | `lens_slug`, `locale` |
| 취향 선택 | `lens_route_choice` | `lens_slug`, `choice` |
| 탐색 | `lens_place_expand`, `lens_map_toggle` | `experience` 또는 `choice`, `state` |
| 신뢰 확인 | `lens_official_source_click`, `lens_sources_toggle` | `experience` 또는 `state` |
| 무료 가치 도달 | `lens_trip_cut_viewed` | `lens_slug`, `choice` |
| 저장·이동 | `lens_save`, `lens_next_action` | `choice`, `state` 또는 `destination` |

### My Korea Lens 퍼널

| 단계 | 이벤트 | 주요 매개변수 |
|---|---|---|
| 진입 | `my_lens_viewed` | `locale`, `entry` |
| 시작 | `my_lens_started` | `entry` |
| 구성 | `my_lens_title_selected`, `my_lens_title_removed` | `show_slug`, `selected_count` |
| 결과 | `my_lens_generated` | `result_id`, `primary_region`, `selected_count` |
| 보존·확산 | `my_lens_saved`, `my_lens_shared`, `my_lens_resumed` | `result_id`, `selected_count` |
| 다음 행동 | `my_lens_recommendation_opened` | `result_id`, `destination` |
| 재시작 | `my_lens_reset` | `previous_count` |

### Trip Edition 구매 퍼널

| 단계 | 이벤트 | 주요 매개변수 |
|---|---|---|
| 상품 조회 | `trip_edition_viewed` | `edition_slug` |
| 결제 시작 | `trip_edition_checkout_started` | `edition_slug`, `source` |
| 연결 실패 | `trip_edition_checkout_error` | `edition_slug`, `source` |
| 구매 완료 | GA4 권장 `purchase` | `transaction_id`, `value=실결제액-세금`, `tax`, `currency=USD`, `items` |
| 파일 전달 | `trip_edition_downloaded` | `edition_slug`, `transaction_id` |

2026-09-20 보완: 주문 ID를 기준으로 브라우저의 `localStorage`와 메모리에서 중복을 억제한다. 분석 동의 후 GA 전송 큐가 이벤트를 수락한 뒤에만 표시한다. 브라우저가 달라지거나 저장소가 초기화되면 GA4의 `transaction_id` 중복 방지도 사용한다. 큐 수락은 Google 서버 수신 보장이 아니다. 결제 확인 화면을 열어 둔 채 나중에 동의하면 그 화면에서 확인한 구매를 전송한다.

테스트 결제는 `trip_edition_test_checkout_started`, `trip_edition_test_purchased`, `trip_edition_test_downloaded`로 분리하고 GA4 표준 `purchase`로 변환하지 않는다. 로컬 모의 결제는 구매 이벤트를 전송하지 않는다. 다운로드는 클릭이 아닌 PDF 응답 수신 후 집계하며 기기에 저장됐다는 증명은 아니다. 현재 운영 판정과 검증 한계는 `62-PAID-EDITION-OPERATIONS-CLOSEOUT-2026-09-20.md`를 따른다.

## 3. AdSense 지면 경계

코드의 허용 경로는 다음 무료 편집 콘텐츠로 제한한다.

- `/[locale]/shows/[slug]`
- `/[locale]/guide/[slug]`
- `/[locale]/food`, `/[locale]/food/[slug]`
- `/[locale]/beauty`

다음 핵심 지면은 제외한다.

- 홈과 Hero
- My Korea Lens 입력·결과
- Trip Edition 상품·요금·결제·구매 완료·다운로드
- 지도·저장·퀴즈·스탬프 등 도구 화면
- About·Contact·Privacy·Terms
- 안전·예약 판단 정보 내부

AdSense 클라이언트·슬롯이 비어 있으면 광고와 광고 자리표시자를 모두 렌더링하지 않는다. 값이 설정돼도 사용자가 동의했고 현재 경로가 허용 목록에 있을 때만 스크립트와 슬롯을 활성화한다. Korea Lens의 광고 위치는 무료 Trip Cut 뒤 한 곳으로 유지한다.

## 4. 동의와 개인정보 문구

- 배너의 `anonymous analytics` 표현을 삭제하고 선택적 사이트 분석이라고 명시했다.
- `Accept all`과 `Reject all`을 같은 단계에 제공한다.
- 동의 전 Google 저장소 기본값은 analytics·ads 모두 `denied`다.
- 하단 `Cookie settings`로 선택을 지우고 다시 결정할 수 있다.
- 5개 언어 개인정보처리방침에 분석 데이터, 광고 허용·제외 지면, 동의 철회 방법을 반영했다.
- EEA·영국·스위스 광고 운영 전 Google 인증 CMP 적용 여부를 Gate 7 AdSense 신청 단계에서 다시 확인한다.

## 5. 검증

- Creem 테스트 결제 1건: $4.90 결제 완료, 성공 URL 복귀, 서버 재검증 통과
- 보호 PDF: `200`, `application/pdf`, 10페이지, 64,166바이트
- GA4 측정 ID: 로컬 환경에 설정됨
- GA 수집 엔드포인트: `lens_viewed`, `my_lens_generated`, `trip_edition_viewed` 디버그 전송 모두 HTTP `204`
- GA4 DebugView: 동의 후 로컬 `ga_debug=1` 세션에서 27개 이벤트 수신 확인
- Korea Lens 실수신: `lens_viewed`, `lens_route_choice`, `lens_map_toggle`, `lens_trip_cut_viewed`
- My Korea Lens 실수신: `my_lens_viewed`, `my_lens_started`, `my_lens_title_selected`, `my_lens_generated`, `my_lens_reset`
- Trip Edition 실수신: `trip_edition_viewed`, `purchase`, `trip_edition_downloaded`
- AdSense 클라이언트·슬롯: 아직 비어 있음. 승인 전 광고 미표시가 정상 상태
- 광고 경로 정책 표본 10개: 10/10 통과
- 대상 ESLint: 통과
- `npx tsc --noEmit`: 통과
- `npm run build`: 통과, 654개 정적 페이지 생성

## 6. 다음 단계

Gate 6를 닫는다. 다음 단계는 `Gate 7 - Domain Release`이며 프로덕션 반영, Search Console, 색인 확인, AdSense 신청은 Gate 7에서 진행한다.
