# Gate 5 - Local Implementation 검수 기록

> 판정: 완료  
> 검수일: 2026-09-09  
> 범위: 로컬 코드·UX·모의 결제·보호 다운로드, 프로덕션 미배포

## 1. 완료 기준

기존 브랜드와 URL을 유지하면서 홈, 대표 Korea Lens, My Korea Lens, Trip Edition을 하나의 로컬 흐름으로 연결한다. 광고가 없는 상태에서 모바일·데스크톱·다국어 회귀를 통과하고, 결제 후 PDF 전달 경계와 `K-SPOT Companion`을 구현한다.

## 2. 연결한 사용자 흐름

- 홈의 대표 Lens 3편에서 각 작품의 Korea Lens로 이동한다.
- 홈과 My Korea Lens 결과가 `Old Seoul on Screen` Trip Edition으로 이어진다.
- Trip Edition의 히어로·구매 카드·요금 페이지가 같은 서버 결제 엔드포인트를 사용한다.
- 결제 완료 화면은 서버가 checkout 상태와 상품 ID를 다시 확인한 경우에만 다운로드 링크를 발급한다.
- PDF는 공개 폴더가 아닌 `output/pdf`에서 서명된 토큰을 확인한 뒤 전달한다.

## 3. 결제와 파일 전달 구현

- `POST /api/editions/old-seoul-on-screen/checkout`: Creem checkout 생성
- `GET /[locale]/editions/old-seoul-on-screen/success`: 결제 상태·상품 일치 확인
- `GET /api/editions/old-seoul-on-screen/download?token=...`: HMAC 서명 토큰 검증 후 PDF 전달
- 개발 환경에만 로컬 모의 결제를 허용한다. 운영 빌드에는 모의 성공 경로가 없다.
- 다운로드 응답은 `private, no-store`, `noindex, nofollow`로 제공한다.
- 기존 정적 결제 링크 환경변수는 임시 호환 경로로만 남겼다.

로컬 모의 결제에서 성공 화면, 64,166바이트 PDF의 `%PDF` 헤더, 잘못된 토큰의 `403` 응답을 확인했다. 이어서 `CREEM_TEST_MODE=1`, 테스트 API 키, 원본 상품 ID를 연결해 공식 테스트 카드로 $4.90 샌드박스 주문 1건을 완료했다. Creem 완료 화면에서 로컬 성공 URL로 복귀했고, 서버가 결제 완료 상태와 상품 ID를 다시 확인한 뒤 보호 다운로드 링크를 발급했다. 다운로드 응답은 `200`, `application/pdf`, 10페이지, 64,166바이트로 확인했다.

## 4. K-SPOT Companion

- 기존 `ChatDock` 계약을 유지하면서 화면 제품명을 `K-SPOT Companion`으로 바꿨다.
- 작은 여행 동행 캐릭터는 클릭할 때만 대화창을 연다. 자동 팝업과 마우스 추적은 없다.
- 현재 경로, 서버 카탈로그에 존재하는 저장 ID, My Korea Lens 선택 ID만 문맥으로 보낸다.
- 서버가 전달된 ID를 자체 카탈로그와 대조하므로 클라이언트가 임의로 보낸 장소명을 사실로 사용하지 않는다.
- Reality Check는 확인된 촬영지와 에디터 추천 동선을 구분한다.
- 운영시간과 예약 가능 여부를 추측하지 않고 공식 출처 재확인을 안내한다.
- 캐릭터 애니메이션은 CSS·SVG 컴포넌트, 답변은 API 라우트로 분리했다. 답변 실패 시 문의 링크로 복구한다.

## 5. 회귀와 시각 검수

- `npx eslint` 대상 파일: 통과
- `npx tsc --noEmit`: 통과
- `npm run build`: 통과, 654개 정적 페이지 생성
- 5개 언어(`en`, `ko`, `ja`, `zh`, `es`) × 홈·요금·My Korea Lens·Trip Edition: 20개 URL 모두 `200`
- 데스크톱: Trip Edition 히어로, 구매 CTA, Companion 닫힘·열림 상태 확인
- 모바일 390 × 844: 실제 디바이스 메트릭에서 `clientWidth=390`, `scrollWidth=390`; 히어로와 결제 완료 카드 가로 넘침 없음
- Companion의 월요일 대체안과 Korea Lens Reality Check 문맥 응답 확인
- 프로덕션 배포: 수행하지 않음

## 6. 판정

코드, 로컬 사용자 흐름, Creem 샌드박스 결제, 성공 복귀, 보호 PDF 전달이 모두 Gate 5 완료 기준을 충족했다. Catalog의 `(copy)` 상품은 API 키 복제가 아니라 별도 테스트 상품이며, 현재 환경 파일은 `(copy)`가 없는 원본 상품 ID를 사용한다.

다음 단계는 `Gate 6 - Measurement and Monetization`이다.
