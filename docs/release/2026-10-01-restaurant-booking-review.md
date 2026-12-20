# 식당 12편 예약 실용성 보강 — 2026-10-01

## 범위와 판정

기존 디자인 안에서 식당 12편의 지점·예약 경로·가격 조건·실패 시 대안을 6개 언어에 반영했다. 코스의 식사 후보 8개 배치(6개 언어 48개 연결)는 같은 식당 데이터를 사용한다. 최신 가격이나 해외 예약을 모두 확정했다는 의미는 아니다. 온라인 공개 근거와 예약 페이지를 검토했으며, 실제 예약·결제·현장 방문은 수행하지 않았다. 로컬 반영이며 운영 배포/AdSense 재신청은 이번 작업에 포함하지 않았다.

## 지점별 결과

| 식당 | 수정·선택 기준 | 예약·가격의 확인 범위 |
|---|---|---|
| VIA TOLEDO | 잘못된 마포 주소 삭제. 기존 공개 주소는 용산. 코스의 확정 식사에서 제외하고 지도 방문 버튼 숨김 | 기존 Global 링크가 매장을 찾지 못함. 영업 종료라고 단정하지 않고 현재 예약 미확인으로 표시. 재개 시 메뉴·필수 음료·취소 조건 재확인 |
| Trid | 청담 선릉로162길 16 2층. 준우승자라는 잘못된 원고 삭제 | Global 매장/메뉴 확인. 점심 150,000·저녁 240,000원, 페어링 90,000–170,000원 별도 |
| Choi Dot | 도산대로457 3층. 막연한 예약 성공 예상 삭제 | Global 확인. 점심 118,000·저녁 198,000–218,000원 표시. 미성년자·반려동물 제한 및 식이 문의 안내 |
| Tianmimi | 홍대 머큐어 4층으로 지점 고정 | Global 확인. 딤섬·식사·세트 금액 구분. 호텔 조식 가격을 딤섬 식사비로 사용하지 않음 |
| Fabri Kitchen | 용산 → 강남 도산, 언주로152길14 2층. 용산 저녁 코스에서 제외 | 한국어 매장 공지의 예약제·90분 확인. 해외 직접 예약 미검증. 봉골레25,000+돼지안심29,000=음식만54,000원; 음료 별도 |
| Deepin | 옥수점 혼합 안내 → 신당 Dining & Wine, 퇴계로411 | Global 확인. 미성년자 제한·1인1음료(무알코올 포함)·2.5시간. 게시 가격대는 총액이 아니며 룸 최소400,000원 별도 |
| Mosu | 회나무로41길4, 2026년 2스타. 과거 3스타와 구분 | 공식 홈페이지가 연결한 Global 확인. 전화·메일·SNS 예약 불가. 메뉴420,000/콜키지200,000은 2025-11 갱신, 첫 화면320,000도 있어 선택일 최종가 확인 필요 |
| 명동교자 | 명동10길29 본점으로 고정 | 해외 예약 링크 미확인. 현장 대기·전화 문의. 최신 공식 가격 미확보, 국수/만두/추가 주문 구분. 무료 리필 보장 삭제 |
| 토속촌 | 자하문로5길5, 경복궁·서촌 식사 후보 | 해외 예약 미검증. 영·일·중 메뉴와 직원 언어 응대를 구분. 현재 공식 메뉴 금액·무료 인삼주 미확인. 예약 불가/대기20–40분 단정 삭제 |
| 을지면옥 | 옛 을지로 → 종로 낙원, 삼일대로30길12 | 현행 업체 목록은 2차 출처임을 명시. 해외 예약/최신 공식 가격 미확인. 냉면과 편육 별도 주문 안내 |
| 해녀의 부엌 | 종달점, 해맞이해안로2265. 북촌점 및 법인 주소와 구분 | 공식 영문 사이트→Global 확인. 정규 목–일12/17시,140분,7세 이상59,000원. 공연·식사 포함, 교통 별도. 영어 공연은 보장하지 않음 |
| 광장시장 먹자골목 | 단일 예약 식당이 아닌 여러 점포. 시장 핀≠특정 촬영 좌석 | 통일 가격/예약 없음. 접시·인원별 가격·최소 주문·합계 확인 후 주문, 점포별 결제 조건 구분 |

## 구현

- `src/data/restaurant-review.ts`: 지점·주소·예약 유형·원문 출처·온라인 확인일.
- `src/data/l10n/restaurant-review.json`: 선택 이유 / 예약 / 가격 조건 / 대안 원고. 번체는 대만 용어 조정 포함.
- 기존 영어 데이터와 언어 오버레이를 통과해도 오래된 식당 원고가 되살아나지 않도록 `lRestaurant`에서 검토 원고 우선 적용.
- 식당 상세와 카드의 모호한 `$` 등급 대신 예약 유형 표시. 지점명+주소로 Google/NAVER 지도 검색 연결.
- 식당 상세는 예약 안내 → 가격·포함 조건 → 예약 실패 시 대안 → 지점 지도 → 출처 순서. 기존 폰트·색상·종이/카드 룩 유지.
- 근거가 없는 전통 식당의 일반적인 촬영 주장 삭제. 목록 제목도 ‘현지 식사·다이닝 체험’으로 정리.
- 코스에 `restaurantSlug`를 연결하고 예약 조건·가격 안내를 재사용. 종달점13시를12시 정규 회차로 수정. 용산 일정의 Toledo/Fabri 확정 후보 제거.
- 시장과 예약 미확인 장소는 Restaurant 구조화 데이터로 단정하지 않음.

## 출처

각 상세 화면에 출처 링크를 표시한다. 주요 원문:

- [CATCHTABLE 셰프 매장 안내 — Toledo 기존 주소와 예약 보류](https://www.catchtable.net/discovery/the-restaurants-behind-culinary-class-war-chefs.html)
- [Trid 메뉴](https://www.catchtable.net/shop/trid/menus)
- [Choi Dot](https://www.catchtable.net/shop/choidot)
- [Tianmimi Hongdae 메뉴](https://www.catchtable.net/shop/tianmimihongdae/menus), [호텔 공식 지점 안내](https://m.ambatel.com/mercure/hongdae/en/diningView.do?dining_contents_seq=131)
- [Fabri Kitchen 매장 공지·메뉴](https://app.catchtable.co.kr/ct/shop/fabri_kitchen)
- [Deepin 신당 조건](https://www.catchtable.net/shop/deepin/info)
- [Mosu 공식](https://mosuseoul.com), [Global 메뉴](https://www.catchtable.net/shop/tempmosuseoul/menus)
- [명동교자 본점 MICHELIN](https://guide.michelin.com/en/seoul-capital-area/kr-seoul/restaurant/myeongdong-kyoja)
- [토속촌 서울관광](https://english.visitseoul.net/PalaceArea/TosokchonSamgyetang/ENPywjsmm)
- [을지면옥 현행 업체 목록 — 2차 출처](https://www.diningcode.com/profile.php?rid=FMGj8hDNbC1r)
- [해녀의 부엌 종달점 공식](https://en.haenyeokitchen.com/branch/jongdal)
- [광장시장 먹자골목 한국관광공사](https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=106345)
- [CATCHTABLE Global 배포사 안내 — 한국 전화번호 없는 가입](https://apps.apple.com/us/app/catchtable-book-restaurants/id1639046576)

## 검증

- `node scripts/check-restaurant-booking.mjs`: 12×6 언어, 가격 숫자·전화·주소·예약 링크 일치 및 48개 코스 식사 연결 통과.
- `node scripts/check-free-routes.mjs`: 48개 코스/언어와150개 구간 지도 링크 회귀 통과.
- `node scripts/check-restaurant-booking.mjs --http`: 로컬 빌드의 식당72+코스48=120개 화면 응답·예약/지도 앵커 확인.
- 변경 파일 ESLint 통과. `npm run build`:865개 정적 페이지 생성 통과.
- 브라우저: 한국어 파브리 상세의 현재 지점·예약 구분·가격·대안 표시, 번체 제주 코스에서 종달점 상세로 실제 클릭 이동 확인. 예약 완료·실결제·모바일 실기기 검증으로 확대 해석하지 않는다.

## 다음 수정 우선순위

핵심 여행 준비 가이드 6편(공항 이동·교통카드·예약·SIM·촬영지 하루·계절)을 같은 판단 기준으로 보강한다. 특히 예약 가이드는 해외용/국내용 CATCHTABLE 차이, 확정서, 예약금과 총액, 지점 변경 및 실패 시 동선 유지가 드러나야 한다. 문화 가이드에 남은 일반적인 ‘three-Michelin-star’ 표현도 해당 문맥을 확인해 정리한다.

이번 보강만으로 AdSense 승인 또는 재신청 준비 완료를 판단하지 않는다. 미확인 가격을 확정 값으로 바꾸려면 현행 공식 메뉴나 매장 확인이 필요하다.
