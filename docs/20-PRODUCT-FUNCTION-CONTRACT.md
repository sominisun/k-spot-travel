# K-SPOT 상품·기능 계약

기준일: 2026-09-11

이 문서는 현재 사이트에서 사용자에게 약속할 수 있는 상품과 기능의 기준입니다. 과거 기획 문서와 충돌하면 이 문서를 우선합니다.

## 확정 상품

| 상품 | 가격 | 제공 내용 | 제공하지 않는 내용 |
|---|---:|---|---|
| My Korea Lens | 무료 | 작품 3–5편 선택, 에디터가 구성한 취향·도시·Korea Lens 매칭, 브라우저 저장·공유 | AI 맞춤 일정, 예약 대행, 캘린더 파일, 계정 동기화 |
| Trip Edition 01 — Old Seoul on Screen | USD 4.90 1회 | 고정형 10쪽 PDF, 시간순 서울 하루, 이동·도보 버퍼, 한국어 주소·지도 QR, 우천·저강도·요일 대안, 출처·버전 | 개인 맞춤 일정, 구독, 무제한 재생성, 이메일 일정 컨설팅 |

Route Pass와 Insider는 판매하지 않습니다. 관련 과거 문구는 사용자 화면과 실행 경로에서 제거했으며, 과거 문서에는 보관 문서임을 표시합니다.

## 기능 노출 조건

| 기능 | 화면 노출 조건 | 미설정 상태 |
|---|---|---|
| K-SPOT Companion | 항상 | FAQ와 사이트 카탈로그를 검색하는 에디터 검수 모드 |
| AI 보조 답변 | `ANTHROPIC_API_KEY` | AI 표현 없이 에디터 검수 검색으로 동작 |
| Companion 피드백 | `DISCORD_WEBHOOK_URL` | 👍/👎 버튼 숨김 |
| Discord 커뮤니티 | `NEXT_PUBLIC_DISCORD_INVITE` | 참여 기능과 채널 소개를 숨기고 보류 안내만 표시 |
| 문의 폼 | `DISCORD_WEBHOOK_URL` 또는 `RESEND_API_KEY` + `CONTACT_FORWARD_EMAIL` | 폼 숨김, 직접 이메일만 표시 |
| 뉴스레터 | `RESEND_API_KEY` + `RESEND_AUDIENCE_ID` | 구독 폼 숨김 |
| Trip Edition 결제 | `CREEM_API_KEY` + `CREEM_EDITION_PRODUCT_ID` + `EDITION_ACCESS_SECRET` | 상품 설명은 유지하고 구매 버튼에 준비 중 표시 |

## 분석 이벤트 계약

모든 브라우저 이벤트는 `ks2:analytics` 버스와 `src/lib/analytics-events.ts`의 상수를 사용합니다.

- Korea Lens: `korea_lens_viewed`, `korea_lens_choice_selected`, `korea_lens_saved`, `korea_lens_place_expanded`, `korea_lens_source_opened`, `korea_lens_trip_cut_viewed`, `korea_lens_map_toggled`, `korea_lens_next_action_opened`, `korea_lens_sources_toggled`
- My Korea Lens: `my_korea_lens_viewed`, `my_korea_lens_started`, `my_korea_lens_title_selected`, `my_korea_lens_title_removed`, `my_korea_lens_generated`, `my_korea_lens_saved`, `my_korea_lens_shared`, `my_korea_lens_resumed`, `my_korea_lens_reset`, `my_korea_lens_recommendation_opened`
- Trip Edition: `trip_edition_viewed`, `trip_edition_checkout_started`, `trip_edition_checkout_error`, `trip_edition_purchased`, `trip_edition_downloaded`, `trip_edition_download_error`

GA4는 사용자가 분석 쿠키에 동의하고 `NEXT_PUBLIC_GA_MEASUREMENT_ID`가 설정된 경우에만 이 이벤트를 전송합니다.

2026-09-20 결제 구분: 실결제 구매는 실제 주문 ID·세전 결제액·세금으로 `purchase`에 연결한다. 테스트는 `trip_edition_test_checkout_started` / `trip_edition_test_purchased` / `trip_edition_test_downloaded`로 분리한다. 로컬 모의 결제는 매출로 집계하지 않는다. 다운로드 완료 이벤트는 PDF 응답을 브라우저가 받은 시점이며 저장 완료 증빙이나 환불 거절 근거로 사용하지 않는다.
