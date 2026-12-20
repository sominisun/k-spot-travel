# 핵심 여행 준비 가이드 6편 보강

검토일: 2026-10-02. 로컬 반영 완료, 운영 배포·AdSense 재검토 요청 미진행.

## 범위와 결과

기존 디자인과 섹션을 유지했다. 한국어·영어·일본어·간체·번체·스페인어의 다음 6편만 원고를 수정했다. 다른 가이드의 검토일은 갱신하지 않았다.

| 가이드 | 추가한 결정 정보 |
|---|---|
| airport-to-seoul | T1/T2 일반열차 성인 교통카드 요금, 2인 왕복 계산, 1회권 추가요금·환급 보증금, 막차 환승 실패 대안, 공항 방향별 패스 제한 |
| tmoney-and-subway | 기본요금과 3일권 비교, 새 카드 비용, 과금 이동과 환승 태그 구분, 충전일 시작, 30일권 충전 종료, 결제 실패 대안 |
| booking-restaurants-catchtable | Trid 실제 점심 가격과 2인 예산, 예약금 차감·환급 계산 예시 구분, 국내·Global 지점 차이, 대기열·확정 예약 차이, 결제 실패·매진 대안 |
| sim-esim-apps | LG U+ SIM 상품 가격 예시, 음성 추가 요금, 한국 번호·문자 수신·본인인증 구분, 데이터 실패 복구 순서 |
| how-to-plan-kdrama-trip | 1인 교통·식비 예산 계산, 유료·무료 항목과 제외 비용, 귀환 알림 계산, 늦음·휴관 시 줄일 장소 판단 |
| best-time-to-visit-korea | 계절별 야외 구간 판단, 취소 손실과 대체 비용 구분, 가까운 무료 실내 대안·교통비, 박물관 휴관·입장 마감·어린이 예약 예외 |

서울공예박물관은 문화 대안이며 촬영지로 소개하지 않았다. 15,000원 식비는 업체 견적이 아닌 편집상 예산이다. 예약금 20,000원 예시는 Trid의 실제 예약금 규정이 아니다. 해당 구분을 모든 언어에 명시했다.

## 사실 근거

- [AREX 일반열차 요금표](https://www.airportrailroad.com/train/normal/fare): 성인 교통카드 서울역–T1 4,750원, T2 5,350원. 1회권 추가 100원, 환급 보증금 500원.
- [서울시 지하철 요금](https://english.seoul.go.kr/policy/transportation/modes-of-transport/subway/): 성인 카드 기본요금 1,550원, 거리 추가요금 별도.
- [서울시 기후동행카드](https://english.seoul.go.kr/policy/transportation/climate-card/): 1/2/3/5/7일권 5,000/8,000/10,000/15,000/20,000원, 실물 3,000원. 충전일 시작. 인천공항 하차 허용과 승차 불가 구분. 페이지 하단의 오래된 30일권 표보다 상단의 2026-08-31 충전 종료 공지를 우선했다.
- [KTO CATCHTABLE Global 안내](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=1590988): 해외 방문자의 계정·해외 카드·예약과 원격 대기 구분.
- [Trid Global 메뉴](https://www.catchtable.net/shop/trid/menus): 브라우저 실제 메뉴에서 Lunch Tasting Course 150,000원 확인. 메뉴 표시 갱신일 2026-08-29. 점심 2인 300,000원은 부가 주문 전 계산.
- [LG U+ 여행 SIM](https://www.lguplus.com/korea-sim/eng/pc/product/simcard?tab=data-voice): 공개 SIM 가격 및 음성 요율. 모든 eSIM·다른 통신사 동일 가격으로 확대하지 않았다.
- [기상청 한국 기후](https://www.weather.go.kr/w/climate/statistics/korea.do): 계절 특성. 실제 방문일 예보나 개화 보장을 의미하지 않는다.
- [서울공예박물관 관람 안내](https://craftmuseum.seoul.go.kr/preview/visit): 일반 전시 무료, 대관 전시 유료 가능, 통상 10:00–18:00, 30분 전 입장 마감, 월요일 공휴일 예외와 어린이박물관 예외.

## 검증

- `node scripts/check-guide-decisions.mjs --http`: 20편 × 6언어 데이터 회귀 검사, 변경 36페이지 HTTP 200 및 실제 HTML 원고·출처·검토일·h1 검사, 관련 48페이지 HTTP 200 통과.
- `node scripts/check-restaurant-booking.mjs`: 식당 12편 × 6언어, 코스 식사 연결 48건 통과.
- 변경 TS와 검사 스크립트 ESLint 통과. 전체 lint는 이번 범위가 아니며 기존 CMP 검사 파일 오류를 해결한 것으로 보고하지 않는다.
- `npm run build`: TypeScript 및 865개 정적 페이지 생성 통과. 첫 빌드는 작업용 `.ts` 백업이 컴파일 대상이 되어 실패했고, 백업을 `.txt`로 바꾼 뒤 재실행 통과.
- 브라우저: 한국어 공항 가이드 실제 표시, 비용 바로가기 이동, 본문 스크린샷 확인. 이번 작업에서 실제 휴대폰 검수는 수행하지 않았다.
- 보강은 해당 6편 × 6언어로 제한했으며 가격·정책의 현장 구매나 통신 개통을 직접 시험한 것은 아니다.

## 다음 수정안

작품·장소·무료 코스·식당·여행 준비 가이드 사이의 통합 사실·행동 검수. 반복 소개, 상충하는 비용/예약 조건, 결정을 마친 뒤 연결이 끊기는 페이지를 찾아 필요한 부분만 수정한다. 그 후 보완 버전 운영 배포와 공개 URL 확인을 거쳐 AdSense 재신청 준비 여부를 판단한다. 콘텐츠 보강만으로 승인을 확정할 수는 없다.
