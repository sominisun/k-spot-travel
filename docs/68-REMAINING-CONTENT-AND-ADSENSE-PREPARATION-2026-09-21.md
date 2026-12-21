# 남은 콘텐츠 검증·AdSense 연결 준비 — 2026-09-21

## 완료 범위와 실제 연결의 구분

사용자가 승인한 남은 일반 가이드 12편과 장소 21곳을 재검토하고 5개 언어에 반영했다. 기존 8편을 포함한 가이드 20편은 같은 선택·귀환·비용·날씨 구조를 사용한다. 이는 온라인 자료 검토이며 답사 완료를 의미하지 않는다.

AdSense 소유권 메타 태그, 본인 ID의 ads.txt 생성, 광고 화면 제한, Google CMP 응답 연결을 준비했다. **사용자 계정의 게시자 ID·사이트 등록·게시된 CMP가 아직 없으므로 실제 연결 완료/심사 신청 완료/승인 가능 판정은 아니다.** 본 작업은 로컬 수정이다. 프로덕션 배포나 계정 설정은 실행하지 않았다.

폰트·색상·공통 상세 페이지 디자인과 결제 API·구매 이벤트 명칭은 유지했다. 광고 동의와 분석 동의는 분리했다.

## 가이드 12편에서 달라진 판단

| 가이드 | 보강한 판단 |
|---|---|
| 찜질방 | 시설별 이용 시간·숙박 허용·문신/연령 규정 확인. 스파랜드의 4시간을 모든 시설 규칙으로 확대하지 않음 |
| K-pop 공연 | 공연별 신분증·좌석/입석·입장 조건, 공연 후 마지막 환승. 과거 공지는 절차 사례로 표시 |
| 계절 선택 | 기후 평년과 특정 방문일 예보 구분. 개화·혼잡·저렴한 가격 보장 제거 |
| 촬영지 사진 예절 | 주거지 접근·방문 시간·제작사의 촬영 허가와 여행자 출입을 구분 |
| 뷰티 쇼핑 | 장바구니 총액·항공 액체 제한·환급 조건을 함께 판단 |
| 드라마 음식 | 인원/분량·예약금·식이 조건으로 실제 한 끼를 선택. 화면 연결과 재료 보장 분리 |
| 여행 예절 | 공개 공간과 주민 생활·상점 출입 경계를 실제 행동으로 안내 |
| 식당 예약 | 해외 이용자용 예약·예약금·취소 조건·실제 지점 확인 |
| 카드·환급 | 환급 예정액과 여행 중 쓸 수 있는 예산 분리. 출국 시 물품 확인 고려 |
| SIM·eSIM | 데이터/음성/본인인증의 차이, 기기 호환·활성화 조건. 제휴 CTA의 ‘설치 2분’ 보장도 제거 |
| T-money·지하철 | 카드 값과 잔액·구간 운임 분리, 첫 열차가 아닌 마지막 환승 완료 기준 |
| 공항 이동 | 숙소 문까지의 환승·짐 이동을 포함해 철도/버스 비교. 터미널 기준 귀환 계획 |

각 가이드에는 실제 선택 예시를 추가했다. 홍대 숙소의 공항철도 선택, 일행의 차량 견적과 개별 교통비 비교, 혼자 먹는 메뉴의 최소 주문량, 예약 이름과 신분증 일치, 환급 전 예산 분리 등이다. 확인하라는 안내만 반복하지 않도록 했다.

세부 출처는 `src/data/guide-decisions.ts`, 5개 언어 원고는 `src/data/l10n/guide-decisions.json`에 기록했다.

## 장소 21곳: 확인 범위와 남은 한계

출처의 존재만으로 출입·장면·입구 사진을 모두 검증했다고 취급하지 않았다. 운영자/관광기관의 범위 안에서 주장하고, 원문 간 요금 충돌은 현재 결제 화면으로 확인하도록 했다. 미확인 섬 상륙과 광녕리 특정 입구의 출발 유도 버튼은 상세 화면에서 제거했다. 해당 21곳의 일반 투어 제휴 CTA도 노출하지 않는다.

| 장소 | 현재 판단 | 출처 |
|---|---|---|
| `aston-house-walkerhill` | 관광공사는 아스톤하우스를 눈물의 여왕 결혼식 장소로 소개하지만 예약이 필요한 연회 시설입니다. 아스톤하우스 자체 출입이 허용된 경우에만 선택하세요. 호텔 식사·객실 예약이 별장이나 잔디밭 입장을 자동 포함하지 않습니다. | [Korea Tourism Organization](https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=862&vcontsId=201097) · [Grand Walkerhill](https://www.walkerhill.com/grandwalkerhillseoul/m/en/about/Walkerhill) |
| `saseungbongdo-island` | 관광공사는 솔로지옥의 승봉도 인근 섬을 허가가 필요한 사유지로 설명합니다. 이 좌표가 모든 시즌의 섬이라는 근거는 아닙니다. 일반 자유여행 하루에서는 제외하세요. 공개 방문 가능한 승봉도는 다른 섬이며 같은 촬영 세트의 대체물이 아닙니다. | [Korea Tourism Organization](https://english.visitkorea.or.kr/svc/sp/HallyuNew/contentsView.do?dataSetId=70&vcontsId=249239) |
| `first-cliff-walk-grindelwald` | 한국 당일 코스가 아닌 스위스 추가 여행입니다. 융프라우 철도는 그린델발트–피르스트 지역의 사랑의 불시착 촬영을 확인하지만 클리프 워크의 정확한 구도까지 여기서 확정하지 못했습니다. 이미 그린델발트 여행 중이고 산악 전망이 목적일 때 선택하세요. 정확한 드라마 구도는 보장하지 않으며 높이나 운영 조건이 맞지 않으면 제외합니다. | [Jungfrau Railways](https://www.jungfrau.ch/en-gb/grindelwaldfirst/) · [Jungfrau Railways](https://www.jungfrau.ch/en-gb/crash-landing-on-you-filming-locations-switzerland/) |
| `iseltwald-pier` | 스위스관광청이 이젤트발트와 사랑의 불시착의 연결을 안내합니다. 한국 내 당일 코스가 아닌 스위스 추가 여행입니다. 이미 인터라켄 근처에 있고 호숫가 장면이 중요할 때 선택하세요. 사진 하나만을 위해 큰 국제 이동을 추가하지 마세요. | [Switzerland Tourism](https://www.myswitzerland.com/en-us/destinations/iseltwald) · [Interlaken Tourism](https://www.interlaken.ch/erlebnisse/tour/farnihubelweg) |
| `aqua-planet-ilsan` | 고양의 유료 일반 관람 수족관입니다. 이전의 눈물의 여왕 프러포즈 수조 특정 주장은 신뢰할 장면 근거가 확보될 때까지 보류합니다. 미확인 구도만이 아니라 수족관과 가족 실내 방문이 목적일 때 선택하세요. 운영사 안내는 10:00–18:00, 마지막 입장 17:00입니다. | [Aqua Planet](https://www.aquaplanet.co.kr/ilsan/eng/information/use_price.do) · [Korea Tourism Organization](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=75515) |
| `gwangnyeong-ri-village` | 광령리가 폭싹 속았수다 애순의 고향 세트라는 이전 주장은 검토한 출처로 확정되지 않았습니다. 촬영 순례만을 위해 따로 방문하지 마세요. 공개 도착점이 확인된 제주 장소를 선택하세요. 마을 집과 과수원은 공개 세트가 아닙니다. | [Jeju Tourism Organization](https://www.visitjeju.net/en/) |
| `mangjangpo-port` | 비짓제주는 올레 5코스의 실제 작업 포구로 안내합니다. 같은 페이지의 웰컴투 삼달리 장면 언급은 여행자 후기이며 공식 촬영 검증이 아닙니다. 이미 하례리 근처라면 짧은 해안 방문으로 선택하고 미확인 장면만을 위해 섬을 가로질러 가지 마세요. | [Jeju Tourism Organization](https://www.visitjeju.net/en/detail/view?contentsid=CNTS_200000000007345) |
| `paradise-city-incheon` | 관광공사는 이 리조트를 솔로지옥과 킹더랜드 모두에 연결합니다. 같은 리조트라는 근거가 같은 객실·수영장·장면이라는 뜻은 아닙니다. 출입이 확인된 식당·객실·시설을 정해 선택하세요. 모든 촬영 공간을 공개 투어할 수 있다고 기대하지 마세요. | [Korea Tourism Organization](https://english.visitkorea.or.kr/svc/sp/HallyuNew/contentsView.do?dataSetId=70&vcontsId=198495) · [Korea Tourism Organization](https://english.visitkorea.or.kr/svc/sp/HallyuNew/contentsView.do?dataSetId=70&vcontsId=249239) · [Paradise City](https://www.p-city.com/front/contents/pcity/location?language=EN) |
| `changwon-hackberry-tree` | 창원의 보호수는 이상한 변호사 우영우와 연결됩니다. 드라마 전망점이어도 주민이 사는 마을이며 올라가거나 들어가도 되는 세트가 아닙니다. 창원권 하루에서 이 나무가 개인적으로 중요할 때 선택하세요. 짧은 사진만 위해 서울에서 긴 왕복을 추가하지 마세요. | [Korea Heritage Service](https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=1363805730000) · [Korea Tourism Organization](https://japanese.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=187026) |
| `coex-kpop-square` | 서울관광재단은 COEX를 케이팝 데몬 헌터스 테마 일정에 포함합니다. 애니메이션 영감 코스이지 실사 촬영 주장이나 아이돌 출연 시간표가 아닙니다. 이미 강남에 있다면 외부 전광판과 COEX 실내 방문을 묶으세요. 공지되지 않은 특정 가수 광고를 위해 따로 이동하지 마세요. | [Seoul Tourism Organization](https://english.visitseoul.net/mvp/GoldenTour-2Day-1Night/ENN7loklj) |
| `myeongdong-shopping-street` | 명동은 서울관광재단의 케이팝 데몬 헌터스 테마 일정에 포함됩니다. 애니메이션 속 도시를 연결하는 실제 상권이며 실사 세트가 아닙니다. 서울 도심 일정 근처에서 구매 목록이나 식사 하나를 정하세요. 애니메이션 거리 배치를 그대로 재현하려 하지 마세요. | [Seoul Tourism Organization](https://english.visitseoul.net/mvp/GoldenTour-2Day-1Night/ENN7loklj) |
| `common-ground-seoul` | 공식 관광 자료는 커먼그라운드를 컨테이너 쇼핑 시설로 뒷받침하지만 이전 빈센조 장면 주장은 뒷받침하지 않습니다. 건대 근처에서 쇼핑과 컨테이너 건축이 목적일 때 선택하고 촬영 근거 없는 순례는 피하세요. | [Korea Tourism Organization](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=70927) |
| `deoksugung-stonewall-path` | 서울관광재단은 덕수궁 돌담길을 도깨비와 연결합니다. 공공 돌담길과 유료 궁궐 내부는 다른 방문입니다. 시청 근처에 있을 때 짧은 도심 산책으로 선택하고 궁궐은 별도 운영·입장 조건을 확인한 뒤 추가하세요. | [Seoul Tourism Organization](https://english.visitseoul.net/pyeongchang-recommend/finding-%E2%80%9Cgoblin%E2%80%9D_/22493) · [Korea Heritage Service](https://royal.khs.go.kr/) |
| `hahoe-village` | 안동의 주민 거주 유산 마을입니다. 이전 파친코 촬영 주장은 미확인으로 유지하며 장면 재현보다 유산 관람을 목적으로 선택하세요. 마을에 별도 방문 시간을 배정하세요. 주민 집·공연·숙박은 각기 허가나 예약이 필요합니다. | [Korea Tourism Organization](https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=351&vcontsId=111087) · [Hahoe Village](https://www.hahoe.or.kr/coding/sub6/sub1.asp?aseq=2622&bseq=2&cat=-1&mode=view&page=6&sk=&sv=) |
| `hwaseomun-pedestrian-bridge` | 수원시는 선재 업고 튀어 고백 장소를 화홍문으로 안내합니다. 이 화서문 주변 기록을 확인된 그 다리로 소개하면 안 됩니다. 화서문은 성곽 산책으로 선택하세요. 고백 장면이 목적이라면 출발 전 목적지를 화홍문으로 바꾸세요. | [Suwon City](https://www.suwon.go.kr/web/board/BD_board.view.do?bbsCd=1043&seq=20260609114651202) |
| `igari-anchor-observatory` | 관광공사는 이가리를 런온 촬영지로 안내하며 갯마을 차차차의 확정 장소로 안내하지 않습니다. 포항 해안 일정에서 선택하세요. 관광공사 안내는 09:00–18:00, 6–8월 20:00까지이며 기상 제한이 있습니다. | [Korea Tourism Organization](https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=32248) |
| `sewoon-sangga` | 청계천로 159 세운상가는 서울관광재단이 빈센조 금가프라자로 안내하는 청계천로 160 세운청계상가와 다른 건물입니다. 이곳은 실제 영업하는 상가의 도시 맥락으로 선택하세요. 촬영 외관이 목적이면 별도 세운청계상가 카드로 이동하세요. | [Seoul Tourism Organization](https://english.visitseoul.net/PalaceArea/Sewoon-Cheonggye-Shopping-Center/ENP037890) |
| `ssangmun-dong-neighborhood` | 서울 공식 관광 자료와 넷플릭스가 쌍문동을 오징어 게임과 연결합니다. 동네 좌표는 정확한 집이나 오래된 가게의 현재 영업을 증명하지 않습니다. 서울 북부가 하루 동선에 맞으면 공공 거리와 현재 영업 중인 상점을 선택하세요. 인물의 대문을 찾겠다며 사유 주택을 뒤지지 마세요. | [Seoul Tourism Organization](https://english.visitseoul.net/hallyu/Squid-Game-Locations-in-Seoul/ENN039403) · [Netflix Tudum](https://cdn.nflxext.com/tudum/articles/squid-game-locations-guide) |
| `taejongdae` | 태종대는 부산 영도의 해안 공원입니다. 이전 파친코 장면 주장은 미확인으로 유지합니다. 드라마 구도 보장보다 해안 풍경과 걷기 여건으로 선택하세요. 순환길과 계단은 차 옆에서 잠깐 사진 찍는 것보다 체력이 필요합니다. | [Busan Tourism Organization](https://www.visitbusan.net/index.do?lang_cd=en&menuCd=DOM_000000201001001000&uc_seq=542) · [Busan City](https://www.busan.go.kr/geopark_en/taejongdae) |
| `yongnidan-gil` | 서울관광재단은 무빙 소개에서 용산의 이 식사 동네를 추천합니다. 별도 촬영지인 원효아파트 자체는 아닙니다. 동선과 예약에 맞는 식사를 고르고 대기 때문에 실제 작품 연결 방문을 놓치면 제외하세요. | [Seoul Tourism Organization](https://english.visitseoul.net/hallyu/movingseoul_/44795) |
| `yongpyong-resort` | 리조트 운영사가 겨울연가 촬영 장소를 직접 안내합니다. 오래된 작품 연결이 오늘의 눈·곤돌라 운행·모든 포토존 출입을 보장하지 않습니다. 활동을 정한 강원 하루 또는 숙박 일정으로 선택하고 서울 도심의 가벼운 추가 방문처럼 다루지 마세요. | [MONA Yongpyong](https://www.yongpyong.co.kr/eng/about/winterTour.do) · [MONA Yongpyong](https://www.yongpyong.co.kr/) · [KORAIL](https://www.korail.com/ticket/main) |

특히 아스톤하우스 사진은 워커힐 호텔 입구 사진임을 5개 언어로 명시했다. 전용 출입문이나 결혼식 잔디밭 사진으로 소개하지 않는다. 망장포의 특정 작품 언급은 방문자 후기를 기관의 촬영 근거로 잘못 취급하지 않도록 보류했다. 화서문과 화홍문, 세운상가와 세운청계, 이가리의 런 온과 갯마을 차차차를 구분했다. 스위스 장소는 한국 하루 코스로 연결하지 않는다.

정확한 출입문·현장 이동 시간·상륙 약정·현재 시설 예약 가능 여부는 이 작업으로 확정하지 않았다. 원문이 부족한 항목은 자료 부재이지 폐쇄 증거가 아니다.

## 광고 적용 사이트 비교를 반영한 방향

- [The Soul of Seoul의 개인정보 설명](https://thesoulofseoul.net/privacy-policy/)과 공개 페이지에서 Mediavine 광고를 확인했다. 이것을 AdSense 개별 승인 증거로 해석하지 않았다. [전주 안내](https://thesoulofseoul.net/guide-jeonju-hanok-village/)처럼 실제 방문 조건과 선택에 도움이 되는 정보를 제공하는 방향을 참고했다.
- [In My Korea 개인정보 설명](https://inmykorea.com/privacy/)은 Adnimation을 언급한다. 계정/수익/AdSense 승인 사유는 확인할 수 없다. [Busan X the Sky 안내](https://inmykorea.com/busan-x-the-sky-99-haeundae/)의 구체적인 현장 정보 전달을 참고하되, 보유하지 않은 답사 사진과 체험을 주장하지 않았다.
- K-SPOT은 작품 소개를 반복하는 대신 방문 가능성·별도 예약·돌아오는 방법·비용에 포함되지 않는 항목·나쁜 날씨에 뺄 곳을 제공한다. 광고 배치 수나 원고 분량 자체가 승인 기준이라는 가정을 하지 않는다.

## AdSense 기술 준비

| 항목 | 구현 | 실제 연결 상태 |
|---|---|---|
| 소유권 메타 | 유효한 `NEXT_PUBLIC_ADSENSE_CLIENT`가 있을 때 `google-adsense-account` 출력 | 본인 ID 입력·재배포 필요 |
| `/ads.txt` | 같은 본인 ID로 `google.com, pub-…, DIRECT, f08c47fec0942fa0`와 개행 출력 | ID 없음: 404, 가짜 게시자 정보 없음 |
| 광고 화면 | 검토한 가이드 상세 20편의 정확한 경로만 허용 | 광고 활성화 기본 false |
| 제외 화면 | 홈·목록·작품·장소·저장·My Korea Lens·상품·결제·다운로드·문의·법적 안내·알 수 없는 경로 | 요청/슬롯 생성 금지 |
| CMP | 게시 여부 flag + Google AdSense 태그로 Google 메시지 전달, TCF 이벤트 청취 | 사용자 계정 메시지 생성·게시 필요 |
| 광고 요청 | 기본 pauseAdRequests=1. 승인 후 enabled, 적격 페이지, 확인된 목적·Google 공급자 동의를 모두 만족할 때만 해제 | 실제 Google 메시지/광고 요청 미검증 |
| 분석 동의 | 기존 쿠키 설정은 analytics_storage만 변경 | 광고 동의를 대신하지 않음 |
| 철회 | Google API 준비 후 광고 개인정보 설정 제공, 즉시 요청 정지 후 Google 메시지 재표시 | 실제 계정 연결 후 UI 검증 필요 |
| 개인정보 페이지 | 광고/CMP 대상 제외, GA 태그 로드 제외, 내부 개인정보 링크는 전체 문서 이동 | 적용 |

Google 공식 태그를 이용해 메시지를 전달하므로 **별도의 CMP 스크립트 URL을 추측하거나 사용자가 코드를 만드는 과정은 없다.** Google의 메시지를 계정에 게시한 뒤 `NEXT_PUBLIC_GOOGLE_CMP_PUBLISHED=true`로 연결한다.

계정의 **자동 광고는 꺼둔다**. 앱에서는 수동 광고 슬롯만 허용한다. SPA 페이지 이동에서도 제외 페이지에 광고가 생기지 않는지는 실계정 연동 후 재확인한다. 동의 데이터가 없거나 거부/오류이면 광고를 요청하지 않는 보수적인 정책이며, 유럽 밖에서 동의 메시지가 표시되지 않으면 광고도 나오지 않을 수 있다. 비맞춤/제한 광고와 미국 주 규정 확장은 별도 설정 판단이 필요하다.

광고 태그를 일시 정지해도 Google 스크립트가 로드되며 기존 Google 쿠키가 읽힐 수 있다는 [공식 설명](https://support.google.com/adsense/answer/7670312?hl=en)을 따른다. ‘동의 전에 외부 연결이 전혀 없다’는 주장은 하지 않는다. 실제 광고/CMP 배포 전에 동의 문구·파트너·지역 설정을 다시 맞춘다.

## 초심자용 진행 순서

1. [AdSense](https://adsense.google.com/)에 기존 계정으로 로그인한다. 과거 K-RoastMySoul에 사용한 계정이 있다면 새 계정을 중복 생성하지 않는다. 게시자 ID는 사이트별이 아닌 계정 ID이므로, K-SPOT을 아직 추가하지 않아도 기존 계정에 있을 수 있다.
2. **사이트 → 새 사이트**에서 `kspottravel.com`을 입력한다. 프리뷰 주소·localhost·`/en` 경로를 넣지 않는다. 사이트 추가는 승인 완료와 다르다.
3. 사이트 연결 안내에서 **메타 태그**를 선택한다. `content="ca-pub-..."` 안의 본인 값을 확인한다. 또는 계정 → 설정 → 계정 정보에서 `pub-` ID를 확인한다.
4. Vercel의 해당 프로젝트 → Environment Variables에서 `NEXT_PUBLIC_ADSENSE_CLIENT`에 `ca-pub-`로 시작하는 본인 값을 넣는다. 환경은 **Production**. 광고 활성화와 CMP 게시 flag는 아직 false다. 변경 내용과 코드의 운영 배포는 별도 단계다.
5. 배포 후 실제 도메인의 HTML 메타와 `/ads.txt`가 동일한 본인 ID를 출력하는지 확인한다. 그 다음 AdSense에서 확인을 누른다. [소유권 연결 안내](https://support.google.com/adsense/answer/7584263?hl=ko)
6. **개인정보 보호 및 메시지 → 유럽 규정 → 만들기**로 들어가 사이트에서 K-SPOT을 선택한다. 기존 메시지가 있다면 관리 → 메시지 만들기다.
7. 기본 언어는 영어. 추가 언어는 사이트의 한국어·일본어·중국어·스페인어 중 화면에서 지원되는 것을 선택한다. 지원되지 않는 언어는 기본 언어로 안내된다. 각 언어 미리보기를 확인한다.
8. **동의하지 않음: 사용**, 선택 항목 관리 제공. 개인정보처리방침 URL은 `https://www.kspottravel.com/en/privacy-policy`. 메시지 이름은 `K-SPOT European consent`. 사이트 디자인에 맞게 간결히 조정한다. 법적 본문은 임의 축약하지 않는다.
9. 설정에서 광고 파트너와 자체 데이터 사용 목적을 실제 구성에 맞춘다. 현재 사이트는 분석 동의를 따로 처리하므로 Google CMP가 Analytics 동의를 자동 덮어쓰도록 켜지 않는다. Google 동의 모드 자동 연동을 추가하려면 분석 동의 구조도 함께 검증해야 한다.
10. 메시지를 게시한 다음 `NEXT_PUBLIC_GOOGLE_CMP_PUBLISHED=true`로 연결하고 재배포한다. `NEXT_PUBLIC_ADSENSE_ENABLED=false`는 유지한다. 게시만으로 사이트 연동 검증이 끝나는 것은 아니다.
11. 가이드 URL에 `?fc=alwaysshow&fctype=gdpr`를 붙여 실제 Google 메시지의 동의·거부·선택 관리·철회 동작을 확인한다. 이 테스트는 메시지가 게시된 도메인에서 진행해야 한다. 개인정보처리방침에는 팝업이 생기지 않는지도 확인한다.
12. 콘텐츠/도메인/CMP 준비가 맞으면 AdSense에서 **검토 요청**. 계정이 비활성인 경우 결제 프로필 등 Google이 표시하는 별도 과제가 있을 수 있다. 100% 승인은 보장할 수 없다.
13. 승인 뒤 수동 광고 단위를 만들고 실제 슬롯 ID를 `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE`에 입력한다. 필요한 동의·정책 검증을 통과한 뒤에만 `NEXT_PUBLIC_ADSENSE_ENABLED=true`. 기존 구매·지도·저장 흐름은 광고에서 제외한다.

공식 근거: [메시지 생성](https://support.google.com/adsense/answer/10960768?hl=ko), [개인정보 URL](https://support.google.com/adsense/answer/10961370?hl=en), [메시지 API·테스트](https://developers.google.com/funding-choices/fc-api-docs), [게시자 ID](https://support.google.com/adsense/answer/2923881?hl=ko), [ads.txt](https://support.google.com/adsense/answer/12171612?hl=ko).

## 검수 증거

- `node scripts/check-guide-decisions.mjs`: 가이드 20편×5언어, 기존 장소 결정 문맥 35곳/37연결 PASS.
- `node scripts/check-adsense-preparation.mjs`: 장소 21곳×5언어, 기존 번역/작품 장면 문구 역류 방지, 출발 유도 제한, 게시자 ID, ads.txt 응답, 거부/오류/미확인 광고 동의, 광고 경로 제한 PASS.
- 전체 ESLint PASS.
- 환경 파일을 제외한 별도 소스 복사본의 Next.js webpack production build PASS. 실행 중이던 개발 서버의 캐시를 지우지 않았다.
- 로컬 production HTTP 검수: 가이드 100화면 + 장소 280화면 = 380화면, 상태200·h1/main 각1개·중복ID·앵커·원고 반영 검사 PASS. 본인 ID 없는 상태에서 광고 태그가 출력되지 않음.
- 실제 Google 계정 CMP·광고 네트워크·소유권 인식은 미연결이므로 PASS로 표시하지 않는다. 로컬 ID fixture는 테스트에만 사용했고 배포 설정에 넣지 않았다.

- 브라우저 390×844 검수: 아스톤하우스·공항 이동 가이드·사승봉도·개인정보 화면의 가로 넘침 없음. 대표 사진 로딩과 사유 섬 상세의 지도 출발 링크 제거 확인. 본인 ID 없는 상태의 광고 슬롯·광고 스크립트 없음. 실기기 테스트가 아닌 모바일 크기 브라우저 검수다.
- 검수 후 viewport override 해제: 1280×720 복원 확인. [로컬 결과](http://localhost:3016/ko/guide/airport-to-seoul).
