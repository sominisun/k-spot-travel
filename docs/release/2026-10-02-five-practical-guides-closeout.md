# 실용 가이드 5편 보강 · 변경분 검수 · 재신청 판단

확인일: 2026-10-02. 공개 기준: https://www.kspottravel.com

## 완료 기준과 판정

직전 공개 검수에서 남긴 5편을 6개 언어로 보강하고, 변경한 원고·숫자 조건·출처·다음 행동과 모바일 가독성을 확인한 뒤 동일 빌드를 운영 도메인에 반영한다.

**정의한 5편 보완 범위 완료. AdSense 재신청 진행 가능 권장.** 이는 직전 전체 공개 검수와 이번 변경분 검수를 합친 편집·기술 판단이며 Google 승인 보장이 아니다. 새 작품 추가나 전면 재설계를 추가 조건으로 제시하지 않는다. 재신청 제출은 실행하지 않았다.

## 변경 내용

| 가이드 | 추가 효용 |
| --- | --- |
| money-cards-tax-refund | 외국인 방문자 자격·제외 조건, 즉시 환급/일반 환급 선택, 금액 한도, 기내/위탁 상품 처리 순서, 서류 누락 및 결제 보류 대처 |
| jjimjilbang-first-timer | 부산 센텀시티 스파랜드의 실제 요금·입장 조건·4시간/연장 비용, 캐리어 비용, 입장부터 환복·정산·퇴장까지 순서와 부산 후속 동선 |
| kpop-concert-tickets | 외국인 예매 계정·여권 이름·모바일 티켓·입장 확인 흐름, 이름 오류·결제 보류·매진 대처, 과거 공식 공연 사례와 현재 판매 구분 |
| kdrama-food-bucket-list | 혼밥/최소 주문 인분 선택, 총액 계산 예시, 한국어 주문 질문, 육수·재료 확인, 대기를 포기할 기준, 정확한 식당 지점 연결 |
| kbeauty-shopping-seoul | 동일 용량 단가와 실제 추가 지출 비교, 구매량·행리 비용, 액체 용기 제한과 미개봉 환급 조건을 하나의 구매 결정으로 연결 |

한국어·영어·일본어·간체·번체·스페인어 총 30개 원고. 번체는 대만 중심 용어로 직접 작성했다. 사실 금액과 설명용 가상 계산을 명시적으로 분리했다. 현장 실측·현재 공연 판매·알레르기 안전·화장품 효과를 보장하지 않는다.

주제별 제목과 상단 선택·비용·실행 바로가기를 적용하고 긴 문단을 분리했다. 기존 폰트·색·공통 룩은 유지했다. 다른 가이드 원고는 이번에 변경하지 않았다.

## 근거 확인

- [한국관광공사 환급 자격·조건](https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=489&vcontsId=248768)
- [인천공항 환급 절차](https://www.airport.kr/ap_en/1425/subview.do)
- [신세계 스파랜드 공식 이용 안내](https://www.shinsegae.com/store/entertainment/centum-spaland.do?storeCd=SC00008)
- [NOL 공식 ENHYPEN 과거 공연 사례](https://world.nol.com/ticket/places/25001039/products/25012729) — 2025-10-24~26 사례이며 현재 판매로 안내하지 않는다.
- [한국관광공사 음식·채식 주문 참고](https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140732)
- [인천공항 국제선 반입 제한](https://www.airport.kr/ap_en/1433/subview.do)

환급 카운터·게이트 위치는 관광공사와 공항 안내 간 차이가 있어 고정 번호로 단정하지 않았다. 공항 현재 안내에 연결하고, 위탁 상품은 항공사에 먼저 알리고 지시받는 순서를 제시했다. 공식 게시 요금도 방문일에 바뀔 수 있다는 안내와 확인일을 함께 제공한다.

## 실행 증거

| 검사 | 결과 |
| --- | --- |
| 5편 × 6언어 데이터 | 30개 통과. 금액·시간·수량 조건 및 번역 누락 검사 |
| 변경 파일 ESLint | 통과. 전체 저장소 lint 재검수는 아님 |
| git diff 공백 오류 | 통과 |
| 로컬 실제 HTTP | 새 원고·제목·출처·확인일 30페이지, 연결 대상 42페이지 통과 |
| Vercel 운영 후보 빌드 | TypeScript 및 865개 정적 페이지 생성 통과 |
| 보호된 후보 요청 | Vercel 인증 요청으로 한국어 스파랜드 새 제목·비용·확인일 확인 |
| 운영 공개 HTTP | 변경 원고 30페이지 + 연결 대상 42페이지, 모두 PASS |

- 390×844 브라우저: 30개 언어별 페이지의 제목·앵커 대상·가로 넘침 확인. 360×800 대표 화면에서 한국어 요금 안내·번체 연결 확인. 영어 환급 바로가기와 한국어 비용 바로가기의 헤더 아래 도착 및 줄바꿈 시각 확인.
- 공개 사이트에서 찜질방 → 부산 가이드, 번체 쇼핑 → 번체 환급, 음식 가이드 → 명동교자 본점 실제 클릭 도착 확인.
- 실제 아이폰 신규 테스트가 아닌 데스크톱 브라우저 모바일 크기 검수다.
- 검수용 크기 설정 해제 후 1280×720 복원 확인.
- 원본 로그: `tmp/five-guides-20261002/local-http.log`, `public-http.log`, `deploy-archive.log`, `promote.log`.

## 운영 반영

- 배포: https://k-spot-travel-v2-g0t7rrn2q-somins-projects-d79c4fb5.vercel.app
- 배포 ID: `dpl_5oRt48XhqpQ3bHAfUZCWXqWBQxUC`
- 운영 환경 후보를 도메인 미연결 상태로 빌드한 뒤 동일 빌드를 promote. 성공 결과 및 공개 도메인 새 원고 확인 완료.
- 직전 배포: `dpl_9LnPEuUGz3e3Dyj5Lkg67g9yw1ch`.
- 변경 파일: `src/data/l10n/guide-decisions.json`, `src/data/guide-decisions.ts`, `src/app/[locale]/guide/[slug]/page.tsx`, `scripts/check-guide-decisions.mjs`.
- 광고 활성화 설정·CMP·결제는 변경하지 않았다. 공개 환급 표본 페이지 광고 슬롯 0개 확인. CMP 검증 완료를 의미하지 않으며 실제 광고 활성화 전 별도 완료해야 한다.

## 다음 행동

AdSense → 사이트 → kspottravel.com → 문제를 수정했음을 확인 → 검토 요청.

이번 콘텐츠 보완의 완료와 광고 활성화 조건을 구분한다. 재신청 판단을 위해 동일 전면 검수를 다시 반복할 필요는 없다. Google은 사이트 전체의 독창성·유용성·탐색 경험을 종합 평가하므로 승인 확률을 수치로 보장하지 않는다. [Google 공식 콘텐츠 문제 해결 안내](https://support.google.com/adsense/answer/81904?hl=ko).
