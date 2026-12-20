# K-SPOT Lean Business Master

> **현재 실행 기준 (2026-09-17):** [44번 전체 웹 기준표](44-WEB-MASTER-AND-DISCOVERY-2026-09-17.md)를 따릅니다. 아래 내용은 작성 시점의 계획·기록이며, Gate 완료 표시가 현재 전체 웹 완성 또는 도메인 릴리즈 승인을 뜻하지 않습니다.

> Status: Proposed source of truth - business and product direction  
> Date: 2026-09-06  
> Scope: 1인 운영형 글로벌 OTT x 한국여행 에디토리얼 비즈니스  
> Implementation status: 기획 확정 전이며, 이 문서는 기존 코드 변경을 지시하지 않는다.

---

## 0. 결정 요약

K-SPOT은 범용 여행 플랫폼이나 최대 규모 촬영지 데이터베이스를 목표로 하지 않는다.

> **K-SPOT은 OTT에서 본 한국을 여행자가 이해하고 실제로 경험할 수 있도록 편집하는 글로벌 여행 에디토리얼이다.**

사용자 약속은 세 단계로 표현한다.

```text
WATCHED IT
OTT에서 한국을 본다.

UNDERSTAND IT
작품 뒤의 장소, 음식, 생활과 문화를 이해한다.

EXPERIENCE IT
현재 여행에서 경험할 수 있는 방법을 찾는다.
```

| 영역 | 확정 방향 |
|---|---|
| 핵심 관점 | Korea Through the Screen |
| 핵심 콘텐츠 | 작품별 Korea Lens |
| 무료 후킹 | My Korea Lens - 선택한 작품으로 내가 끌린 한국을 보여주는 도구 |
| 유료상품 | $4.90 K-SPOT Trip Edition 1종 |
| 광고 | 무료 에디토리얼의 AdSense + 명시적으로 구분된 직접 스폰서십 |
| 운영 | 대량 발행보다 소수의 깊은 콘텐츠와 재사용 가능한 관계 데이터 |
| 결제 | 현재 작동하는 Creem 유지 |
| 지도 | Leaflet 유지, OSM 기반 타일 공급자는 교체 가능하게 관리 |
| 초기 보류 | 개인 일정 컨설팅, Insider, 대형 커뮤니티, 자체 투어 운영, 대량 장소 경쟁 |

---

## 1. 사업 정의

### 1.1 사용자가 해결하려는 문제

해외 시청자는 OTT를 통해 한국의 장소와 생활, 음식, 관계, 계절과 분위기에 관심을 갖는다. 그러나 시청 이후 정보는 다음처럼 흩어진다.

- 촬영지는 촬영지 사이트에서 찾는다.
- 장소의 현재 정보는 지도에서 다시 찾는다.
- 작품에 나온 음식과 문화는 별도 검색한다.
- 실제 여행에 넣을 수 있는지는 스스로 판단한다.
- 작품을 통해 느낀 감정과 여행 경험 사이의 연결은 거의 제공되지 않는다.

K-SPOT의 역할은 이 정보를 가장 많이 보유하는 것이 아니다. 작품을 하나의 렌즈로 사용해, 사용자가 **무엇을 보았고, 그것이 어떤 한국이며, 지금 무엇을 경험할 수 있는지** 이해하도록 편집하는 것이다.

### 1.2 사용자 가치

```text
작품 검색
→ 작품이 보여준 한국을 이해
→ 기억에 남은 순간과 실제 경험 연결
→ 같은 관점의 다른 작품과 도시 발견
→ 무료 Trip Cut 또는 유료 Trip Edition 이용
```

### 1.3 사업 가치

```text
OTT 제목 기반 검색 유입
→ Korea Lens 콘텐츠 참여
→ 연관 콘텐츠와 City Hub 탐색
→ 광고 노출 또는 Trip Edition 구매
→ 축적된 주제·도시·작품 성과로 직접 스폰서십 제안
```

### 1.4 이 사업이 하지 않는 약속

- 모든 촬영지를 보유한다고 말하지 않는다.
- 모든 장소를 K-SPOT이 현장 답사했다고 말하지 않는다.
- 자동 생성 일정을 전문가 컨설팅이라고 판매하지 않는다.
- AI가 여행을 완벽하게 만든다고 홍보하지 않는다.
- 일반 한국여행의 모든 문제를 해결하려고 하지 않는다.

---

## 2. 시장 근거와 아직 증명되지 않은 것

문체부의 2025 해외한류실태조사는 28개 지역의 한류 경험자 26,400명을 대상으로 했으며, 한국 상품·서비스에 대한 지불 의향과 한국 방문·외식·전통문화 체험 의향이 높게 나타났다. 이는 K-콘텐츠가 한국에 대한 관심과 소비 의도를 만든다는 사업 전제를 지지한다.

- [MCST - 2025 Overseas Hallyu Survey](https://www.mcst.go.kr/english/policy/pressView.jsp?pSeq=511)
- [MCST - 2025 Survey on Korea's National Image](https://www.mcst.go.kr/english/policy/pressView.jsp?pSeq=583)

그러나 이 조사가 K-SPOT의 PDF 구매 의향을 증명하지는 않는다. 다음은 실제 결제로 검증해야 하는 가설이다.

1. 사용자는 장소 목록보다 작품이 보여준 한국을 해석한 콘텐츠를 더 오래 읽는다.
2. 여러 작품과 도시를 연결하는 콘텐츠가 단일 촬영지 정보보다 더 많이 저장·공유된다.
3. 사용자는 무료 정보와 구분되는 편집형 Trip Edition에 $4.90을 지불한다.
4. 명확한 글로벌 K-콘텐츠 여행 독자층이 형성되면 직접 스폰서가 관심을 보인다.

---

## 3. 경쟁 환경과 K-SPOT의 차별화

### 3.1 경쟁 기능

| 경쟁 서비스 | 이미 제공하는 가치 |
|---|---|
| [Gosetify](https://gosetify.com/en/) | 작품·장소 검색, 지도, 저장, 장면 중심 코스, 다국어 앱 |
| [K-Drama Locations](https://kdramalocations.com/) | 대규모 장소 목록, 작품 필터, 맞춤 경로, 지도와 길찾기 |
| [Kscenemap](https://kscenemap.com/en/about) | 작품·영화·예능 촬영지, 회차별 조사, 지도 중심 탐색 |
| [Filmed in Korea](https://filmedinkorea.com/) | 실제 주소와 이동 정보, 완성 일정, 변경 장소, 문화 해설 |
| [Korea Pick](https://k-studio.kr/en/) | 장면·분위기·미학을 통한 한국여행 아이디어 |

지도, 장면 설명, 저장, 추천 일정, 검증 배지 중 하나만으로는 차별화할 수 없다.

### 3.2 K-SPOT의 차별화 조합

K-SPOT의 차별화는 단일 기능이 아니라 다음 네 요소의 일관된 결합이다.

#### A. 모든 대표 작품을 동일한 Korea Lens로 해석한다

```text
Scene → Place
```

에서 멈추지 않고 다음 구조를 사용한다.

```text
OTT Title
→ The Korea It Showed
→ Why the Moment Matters
→ Korea Behind the Scene
→ Experience It Today
→ Continue Through a City or Trip
```

#### B. 장소가 아니라 작품의 관점으로 도시를 읽는다

일반적인 `Seoul Attractions`가 아니라 다음 콘텐츠를 만든다.

- Seoul Through Goblin, Vincenzo and Squid Game
- Jeju Through When Life Gives You Tangerines
- The Korean Table Across Netflix
- One Seoul Alley, Many Screen Stories

#### C. 여러 작품을 하나의 사용자 취향으로 연결한다

무료 My Korea Lens는 사용자가 선택한 작품의 공통된 도시, 정서, 생활문화와 여행 테마를 보여준다. 결과는 자동 일정이 아니라 연관 콘텐츠를 발견하게 하는 개인화된 표지다.

#### D. The K Edit라는 편집 경험을 유지한다

- 읽는 페이지는 매거진처럼 구성한다.
- 작품의 줄거리 요약보다 한국을 이해하는 독창적 해석을 제공한다.
- 출처, 작성자, 업데이트일과 제작 방식을 공개한다.
- 실제 여행 행동으로 이어지는 정보만 간결하게 연결한다.

### 3.3 방어력의 현실적인 형성 순서

| 시점 | 축적되는 경쟁력 |
|---|---|
| 출시 시점 | 선명한 OTT 관점, Korea Lens 형식, 브랜드와 편집 품질 |
| 콘텐츠 축적 후 | 작품-순간-장소-문화-도시 관계 그래프, 내부 링크와 검색 노출 |
| 사용자 행동 축적 후 | 어떤 작품 조합이 어떤 도시·콘텐츠·상품으로 이어지는지에 대한 전환 데이터 |
| 파트너 축적 후 | 관광기관·호텔·문화기업이 재사용할 수 있는 에디션과 캠페인 사례 |

완전히 복제 불가능한 기능을 주장하지 않는다. 대신 한 사람이 지속할 수 있는 좁은 관점을 깊이 축적해 복제 비용을 높인다.

---

## 4. 핵심 타깃

### 4.1 Primary - Screen-inspired Korea Explorer

- 한국 드라마·영화·예능을 꾸준히 본다.
- 한국 방문을 구체적으로 예약했거나 희망한다.
- 유명 관광지만 보는 일정보다 자신이 본 한국을 경험하고 싶다.
- 작품의 장소뿐 아니라 음식·동네·생활문화가 궁금하다.
- 영어 또는 현지 언어로 이해하기 쉬운 정리와 한국어 현장 정보를 원한다.

### 4.2 Secondary - Korea Trip Planner

- 한국 여행을 이미 준비하고 있다.
- 일정 일부를 K-콘텐츠 테마로 구성하려 한다.
- 하루 전체를 촬영지만 따라다니기보다 작품 경험과 일반 여행의 균형을 원한다.
- 다운로드하거나 현장에서 바로 참고할 수 있는 정돈된 자료에 소액을 지불할 수 있다.

### 4.3 초기 비타깃

- 한국 전체를 다루는 범용 여행 정보 사용자
- 실시간 항공·호텔 가격 비교가 주목적인 사용자
- 완전 맞춤형 고가 컨시어지 고객
- 팬 커뮤니티 활동만 원하는 사용자

---

## 5. 브랜드와 메시지

### 5.1 브랜드 정의

> **Korea Through the Screen**

OTT에서 본 한국을 장소 목록이 아닌 여행 가능한 이야기로 편집한다.

### 5.2 사용자용 핵심 카피

**Hero headline**

> See Korea through what you watched.

**Hero supporting copy**

> Search a drama, film or variety show. Discover the places, food, everyday life and culture behind it - and how to experience them in Korea today.

**Primary prompt**

> What did you watch?

**Primary CTA**

> Explore the Korea behind it

**Free hook CTA**

> Find My Korea Lens

**Paid CTA**

> Take this edition with you

### 5.3 메시지 규칙

- `AI-powered`를 헤드라인에 사용하지 않는다.
- 검증을 브랜드의 주제보다 앞세우지 않는다.
- 팬덤 은어를 과도하게 사용하지 않는다.
- 작품을 소비한 감정과 실제 한국 이해를 연결한다.
- `best`, `perfect`, `guaranteed`처럼 증명할 수 없는 표현을 사용하지 않는다.

---

## 6. Korea Lens 콘텐츠 규격

Korea Lens는 대표 작품마다 반복되는 K-SPOT 고유의 편집 포맷이다. 동일한 구조를 사용하되, 항목을 채우기 위한 억지 콘텐츠는 작성하지 않는다.

### 6.1 페이지 목적

| 항목 | 정의 |
|---|---|
| Purpose | OTT 작품에 대한 관심을 한국의 장소·문화·여행 탐색으로 전환 |
| Target intent | 작품 촬영지, 작품 속 음식·문화, 작품 테마 여행 탐색 |
| Primary CTA | 작품과 연결된 실제 경험 탐색 |
| Secondary CTA | My Korea Lens에 작품 추가 |
| Conversion role | 콘텐츠 유입 → City Hub 또는 Trip Edition |

### 6.2 필수 구조

#### 1. The Korea It Showed

- 작품이 보여준 한국을 1~2개의 명확한 문장으로 해석한다.
- 줄거리 요약을 반복하지 않는다.
- 지역, 생활, 음식, 세대, 공간 또는 문화 중 작품에 실제로 중요한 요소를 선택한다.

#### 2. Moments That Stay With You

각 Moment는 다음을 포함한다.

- 스포일러 수준 표시
- 장면 또는 에피소드 맥락
- 기억에 남는 이유
- 실제 장소 또는 경험
- 작품과 현실의 차이
- 관련 출처

#### 3. Korea Behind the Scene

- 해외 사용자가 작품만 보고 오해하기 쉬운 부분
- 말투, 음식, 관계, 공간, 역사, 지역문화의 배경
- 관광 홍보문이 아닌 작품 이해에 필요한 설명
- 출처와 작성자 판단을 구분

#### 4. Experience It Today

각 경험은 다음 중 하나로 표시한다.

- Exact place: 실제 촬영·등장 장소
- Cultural experience: 작품이 보여준 문화를 경험하는 장소
- Editorial pairing: K-SPOT이 맥락상 연결한 장소

세 유형을 섞어 실제 촬영지처럼 표현하지 않는다.

#### 5. Reality Check

- 현재도 같은 모습인지
- 공개된 장소인지
- 계절에 따른 차이
- 사유지·주거지 예절
- 마지막 원격 확인일
- 현장 답사 여부

#### 6. One Free Trip Cut

완성된 상세 일정 대신 여행의 흐름을 보여준다.

```text
Opening scene → Cultural context → Local table → Neighborhood ending
```

기본 장소와 순서는 공개하고, 안전·접근 정보는 유료로 잠그지 않는다.

#### 7. Continue the Story

- 같은 한국 문화를 보여준 다른 작품
- 같은 장소를 사용한 작품
- 관련 City Hub
- 관련 무료 가이드
- 관련 Trip Edition

### 6.3 발행 품질 게이트

- 다른 사이트의 촬영지 목록을 재작성한 수준이면 발행하지 않는다.
- `The Korea It Showed`에 독창적인 관점이 없으면 발행하지 않는다.
- 정확한 장소와 편집 추천을 구분하지 못하면 발행하지 않는다.
- 출처가 없는 변동 정보는 단정하지 않는다.
- 작품과 관련 없는 제휴 링크를 넣지 않는다.
- 한 편을 깊게 작성하는 것이 여러 얕은 페이지보다 우선한다.

Google은 검색 순위를 위한 대량 콘텐츠보다 독창적 분석, 명확한 사이트 목적, 작성자와 제작 방식이 드러나는 사람 중심 콘텐츠를 권장한다. Korea Lens 규격은 이 원칙을 운영 기준으로 사용한다.

- [Google Search Central - Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

---

## 7. 홈 IA

### 7.1 메인 내비게이션

```text
TITLES | KOREA LENS | CITIES | TRIP EDITIONS | GUIDE
                                              SAVED
```

현재 URL을 즉시 폐기하지 않는다. 사용자에게 보이는 라벨과 정보 그룹을 먼저 단순화하고, 기존 `/shows`, `/spots`, `/routes`, `/food`, `/beauty` 주소는 SEO 자산과 호환성을 위해 유지할 수 있다.

### 7.2 홈 구조

#### Section 1 - Hero: What did you watch?

- 작품 통합검색
- 대표 작품 추천
- `Explore the Korea behind it` CTA
- `Find My Korea Lens` 보조 CTA

#### Section 2 - How K-SPOT Works

```text
WATCHED IT → UNDERSTAND IT → EXPERIENCE IT
```

긴 사업 설명 없이 사이트의 차이를 세 문장으로 전달한다.

#### Section 3 - Featured Korea Lens

일반적인 인기 작품 카드가 아니라 작품이 보여준 한국의 관점을 제목으로 사용한다.

예:

- The Jeju It Showed Us
- Seoul Beneath the Game
- The Korean Table After the Competition

#### Section 4 - Screen Connections

- One Place, Many Stories
- Korea Across the Screen
- Fiction vs Korea
- Then and Now

#### Section 5 - Cities Through the Screen

- Seoul
- Jeju
- Busan

도시 수를 채우기 위해 얕은 허브를 만들지 않는다. 대표 콘텐츠와 Trip Cut을 제공할 수 있는 도시만 공개한다.

#### Section 6 - Free Trip Cuts

작품의 감정과 문화 맥락이 하루 안에서 어떻게 이어지는지 보여준다.

#### Section 7 - Paid Trip Edition

- 하나의 대표 상품만 강조
- 샘플 페이지 공개
- 무료 정보와 유료 편집 가치 구분
- Creem 결제 CTA

#### Section 8 - Latest Useful Update

발행 빈도를 약속하지 않는다. 실제 여행에 영향을 주는 변경이나 새 Korea Lens가 있을 때만 노출한다.

### 7.3 홈에서 제외하거나 낮출 항목

- 대형 Discord 커뮤니티 배너
- Insider 구독
- 범용 AI 챗봇 홍보
- 촬영지 개수 경쟁
- 카테고리별 제휴상품 나열
- Coming soon 섹션

---

## 8. My Korea Lens - 무료 후킹

### 8.1 사용자에게 보이는 의미

`Watchlist DNA`는 내부 개념으로만 사용한다. 사용자 명칭은 `My Korea Lens`로 한다.

> Pick the titles that stayed with you. See the Korea they have in common.

### 8.2 입력

- 작품 3~5개 선택
- 선택 항목: 가장 끌린 요소 1개
  - Places
  - Food
  - People & everyday life
  - Culture & history
  - Mood & landscape

로그인과 이메일을 요구하지 않는다.

### 8.3 데이터 방식

작품마다 운영자가 다음 태그를 부여한다.

```text
koreaThemes[]
cities[]
experienceThemes[]
moods[]
travelPace[]
```

간단한 가중치 합산으로 공통된 상위 항목을 선택한다. AI가 사용자의 성격을 분석한다고 표현하지 않는다.

### 8.4 결과

```text
YOUR KOREA LENS

Old Seoul & layered history
Island life & changing seasons
Korean tables & local markets

Best city matches: Seoul + Jeju
Best reading: 4 Korea Lens stories
Best free trip: Old Seoul on Screen
```

결과 구성:

- 한 문장 결과
- 상위 Korea themes 3개
- 연관 도시 1~2개
- 읽을 Korea Lens 3~4개
- 무료 Trip Cut 1개
- 유료 Trip Edition 1개
- 선택 결과가 포함된 공유 URL

### 8.5 제품 역할

- 사이트 차이를 사용자가 직접 체험한다.
- 작품 여러 편을 내부 링크로 연결한다.
- 억지 회원가입 없이 저장·공유를 유도한다.
- 어떤 작품 조합과 테마가 관심을 얻는지 익명 집계한다.
- 개인 일정 생성이나 여행 컨설팅을 약속하지 않는다.

---

## 9. $4.90 Trip Edition

### 9.1 상품 정의

> **A compact, editor-curated digital edition for one screen-inspired Korea day.**

- 상품 유형은 하나만 운영한다.
- 에디션별 콘텐츠만 달라진다.
- 자동 생성 개인 컨설팅으로 판매하지 않는다.
- 현재 Creem 일회성 결제를 유지한다.

### 9.2 무료와 유료의 경계

| 무료 | $4.90 Trip Edition |
|---|---|
| 작품이 보여준 한국에 대한 전체 Korea Lens | 한 번에 실행할 수 있도록 정리된 완성 에디션 |
| 장면·장소·문화 기본 설명 | 시간순 동선과 구간별 이동 |
| 정확한 장소명과 기본 접근 정보 | 한국어 주소 카드와 지도 QR |
| One Free Trip Cut의 개요 | 체류시간, 이동 버퍼, 예약 체크리스트 |
| 공개 안전·예절 정보 | 우천·휴무·예약 실패 Plan B |
| 관련 City Hub와 가이드 | 다운로드 PDF, 모바일 요약, 지원되는 경우 .ics |
| 마지막 확인일 | 에디션 버전과 정보 기준일 |

기본 사실과 안전 정보를 일부러 감추지 않는다. 유료 가치는 정보의 존재가 아니라 **선택·순서·현장 사용성·편집 완성도**다.

### 9.3 판매 금지 조건

- 무료 페이지를 PDF로 다시 저장한 수준
- 자동 생성 결과를 사람이 검수한 것처럼 표시
- 도시 간 이동이나 예약 정보가 누락된 일정
- 일정과 관계없는 예약 알림
- 장소 간 이동시간이 없는 결과
- 영업시간 충돌
- 핵심 장소의 대체안 부재
- 출처와 정보 기준일 부재
- 현재 샘플보다 실질적 편의가 증가하지 않은 결과

### 9.4 운영 범위

- 첫 에디션 1개만 판매한다.
- 품질과 구매 반응이 확인된 뒤 두 번째 에디션을 만든다.
- 판매량보다 지원 요청, 환불 사유, 실제 다운로드율을 먼저 본다.
- 현장 변경 알림을 약속하려면 구매자와 에디션 버전을 저장할 수 있는 운영 구조를 먼저 갖춘다.

---

## 10. 광고 원칙

### 10.1 AdSense의 역할

AdSense는 무료 콘텐츠의 잔여 트래픽을 수익화한다. 콘텐츠의 주제나 발행량을 결정하는 기준으로 사용하지 않는다.

**허용 영역**

- 무료 Korea Lens 본문 중 자연스러운 구분점
- 무료 Guide
- 무료 City Hub
- 무료 Screen Connections

**제외 영역**

- Hero 첫 화면
- My Korea Lens 입력과 결과의 핵심 구간
- Trip Edition 상품 설명과 샘플
- 결제
- 구매 결과물
- 필수 안전·예약 정보 사이

Google은 사람을 위한 독창적 콘텐츠, 투명성, 탐색 가능성을 강조하며 광고 노출이 사이트의 주목적이 되어서는 안 된다고 설명한다.

- [Google AdSense - relevant and original content, transparency and navigability](https://support.google.com/adsense/answer/1348727?hl=en)
- [Google Publisher Policies - privacy disclosures](https://support.google.com/adsense/answer/10502938?hl=en-15)

글로벌 사용자를 대상으로 광고를 제공하므로 개인정보처리방침과 동의 관리도 실제 광고 설정과 일치해야 한다. EEA, 영국, 스위스 사용자에게 개인화 광고를 제공할 경우 Google의 인증 CMP 요구사항을 점검한다.

- [Google AdSense - consent management requirements](https://support.google.com/adsense/answer/13554116?hl=en-GB)

### 10.2 직접 기업광고

일반 배너 판매보다 K-SPOT 콘텐츠 형식에 맞는 스폰서십을 사용한다.

| 상품 | 예시 |
|---|---|
| City Lens Partner | `Seoul Through the Screen - supported by ...` |
| Guide Sponsor | 교통·eSIM·예약 서비스가 실용 가이드를 후원 |
| Partner Edition | 관광기관·호텔과 함께 만드는 무료 또는 유료 Trip Edition |
| Featured Experience | 작품과 실제 맥락이 있는 체험을 명확한 광고 표기와 함께 소개 |

### 10.3 편집 독립성

- 모든 유료 협업은 `Sponsored`, `Partner`, `Paid collaboration` 중 하나로 표시한다.
- 광고주가 작품·장소의 사실관계와 확인 등급을 변경할 수 없다.
- 광고비를 이유로 장소를 작품의 실제 등장 장소처럼 표현하지 않는다.
- 순위형 콘텐츠에 광고상품을 몰래 삽입하지 않는다.
- 실제 독자 데이터가 생기기 전에 과장된 미디어킷을 만들지 않는다.

### 10.4 스폰서 판매 준비 조건

- 대표 Korea Lens 최소 세 가지가 동일한 품질로 공개됨
- City Hub 또는 주제 허브 하나가 완성됨
- 국가·언어·상위 콘텐츠·참여 데이터를 측정할 수 있음
- 광고 표기 및 편집 정책 공개
- 문의·계약·소재 검수·게재 종료 절차 정리

---

## 11. 1인 운영 설계 원칙

### 11.1 콘텐츠 수보다 편집 포맷을 관리한다

- 모든 콘텐츠를 Korea Lens 또는 Screen Connection 중 하나로 분류한다.
- 새 작품을 추가하기 전에 기존 대표 콘텐츠의 최신성과 내부 링크를 점검한다.
- 신작 공개 속도 경쟁을 하지 않는다.
- 얕은 자동 번역 페이지를 대량으로 생성하지 않는다.
- 실제 차별성이 없는 작품은 촬영지 데이터만 있어도 대표 Korea Lens로 승격하지 않는다.

### 11.2 하나의 정보는 한 번만 관리한다

```text
Content
→ Content Moment
→ Canonical Place
→ Korea Theme
→ City
→ Trip Edition
```

동일 장소가 여러 작품에 등장해도 장소 정보는 하나의 canonical record에서 관리한다. 작품 페이지는 관계 데이터만 참조한다.

### 11.3 검증은 위험 기반으로 제한한다

- 작품과 장소의 관계: 공식·신뢰 출처로 확인
- 변동 정보: 공식 장소 페이지·예약처·지도 정보로 원격 확인
- 유료 에디션 장소: 발행 전 운영·이동·예약·대체안 확인
- 현장 답사: 대표 에디션이나 출처 충돌 장소에만 선택적으로 사용
- `Last checked`와 `Field checked`를 구분

### 11.4 콘텐츠 상태

```text
IDEA
→ RESEARCHED
→ EDITORIAL DRAFT
→ SOURCE CHECKED
→ PUBLISHED
→ PAID-EDITION ELIGIBLE
→ UPDATE REQUIRED
```

무료 발행과 유료상품 편입의 기준을 분리한다.

### 11.5 운영 상한선

- 첫 유료 에디션의 품질이 검증되기 전 상품 수를 늘리지 않는다.
- 커뮤니티 관리가 필요한 기능을 초기에 열지 않는다.
- 구독 유지 가치가 확인되기 전 Insider를 판매하지 않는다.
- 자체 투어 재고·가이드 배정·현장 CS를 맡지 않는다.
- 광고주 수보다 브랜드 적합성을 우선한다.

---

## 12. 대표 Korea Lens 3편 아웃라인

### 12.1 When Life Gives You Tangerines - The Jeju It Showed Us

**Purpose**  
작품에 대한 감정을 제주 촬영지 목록이 아니라 섬의 계절·노동·가족·생활문화에 대한 여행 관심으로 전환한다.

**Hook**  
> It is not only a story set in Jeju. It is a story shaped by an island, its seasons and the people who stayed.

**The Korea It Showed**

- 제주가 배경이 아니라 서사를 만드는 방식
- 섬의 계절과 이동 거리
- 가족과 세대의 시간
- 지역 공동체와 일

**Moments That Stay With You**

1. 바다와 바람이 인물의 감정을 대신하는 순간
2. 노동과 식탁이 연결되는 순간
3. 시간이 지나며 같은 장소가 다르게 보이는 순간

**Korea Behind the Scene**

- 해녀 문화를 관광 체험과 동일시하지 않고 설명
- 제주 음식이 기후와 생업에 연결되는 방식
- 제주 동부·서부 이동을 서울식 거리감으로 판단하면 안 되는 이유

**Experience It Today**

- Exact place: 출처가 확인된 공개 촬영지
- Cultural experience: 해녀 문화 관련 공공 전시 또는 해설 프로그램
- Editorial pairing: 지역 음식과 해안 산책

**Reality Check**

- 날씨와 강풍
- 차량·버스 이동 차이
- 사유지 여부
- 계절에 따른 풍경 차이

**Free Trip Cut**

```text
East Jeju morning coast
→ Haenyeo culture context
→ Local lunch
→ Slow landscape stop
→ Sunset ending
```

**Internal links**

- Jeju Through the Screen City Hub
- Korean Island Life Across OTT
- First-time Jeju transport guide
- 향후 Jeju Trip Edition

---

### 12.2 Culinary Class Wars - The Korean Table After the Competition

**Purpose**  
출연 식당 목록을 넘어 프로그램이 보여준 한국 외식문화, 셰프, 시장, 예약 행동을 여행자가 이해하도록 한다.

**Hook**  
> The competition ends on screen. For travelers, the real story begins with Korea's markets, reservation culture and the tables behind the chefs.

**The Korea It Showed**

- 파인다이닝과 로컬 식당의 공존
- 셰프 개인 브랜드와 식당 예약 수요
- 재료·시장·지역성이 음식 경험을 만드는 방식

**Moments That Stay With You**

1. 익숙한 한국 음식을 다르게 해석한 요리
2. 시장 재료와 전문 기술이 만나는 순간
3. 심사 장면이 만든 식당 선택 욕구

**Korea Behind the Scene**

- CatchTable·Naver 등 예약 채널의 차이
- 브레이크타임, 라스트오더, 워크인 문화
- 프로그램 출연과 현재 영업 상태를 구분하는 방법

**Experience It Today**

- Exact place: 실제 출연 셰프·식당 중 현재 정보가 확인된 곳
- Cultural experience: 전통시장과 식재료 탐색
- Editorial pairing: 같은 지역의 부담 낮은 대체 식당

**Reality Check**

- 예약 가능 여부는 변동 정보임을 표시
- 방송 출연 사실과 추천 품질을 분리
- 협찬·제휴 여부 공개
- 예약 실패 대안 제공

**Free Trip Cut**

```text
Market context
→ Casual Korean lunch
→ Chef neighborhood
→ Reservation dinner or verified Plan B
```

**Internal links**

- Seoul Through the Screen City Hub
- Korean Markets on Screen
- Restaurant booking guide
- 향후 Seoul Table Trip Edition

---

### 12.3 Squid Game - Seoul Beneath the Game

**Purpose**  
세계적으로 알려진 작품의 검색 수요를 실제 촬영지 나열에 머물지 않고 서울의 공간, 대비, 일상성과 연결한다.

**Hook**  
> The most unsettling part of Squid Game is not that it invented another Korea. It turned ordinary Korean spaces into the edge of the game.

**The Korea It Showed**

- 평범한 도시 공간이 긴장감 있는 무대로 바뀌는 방식
- 서울의 경사, 골목, 지하 공간과 이동
- 화려한 도시 이미지와 생활 공간의 대비

**Moments That Stay With You**

1. 익숙한 교통·거리 공간이 낯설게 보이는 순간
2. 도시의 높낮이와 계단이 서사에 사용되는 순간
3. 세트와 실제 서울 공간의 차이

**Korea Behind the Scene**

- 실제 장소와 세트 촬영 구분
- 주거지역 방문 예절
- 작품의 사회적 주제를 관광 소비로 가볍게 만들지 않는 편집 기준

**Experience It Today**

- Exact place: 공개 방문이 가능한 확인된 촬영지
- Cultural experience: 작품이 사용한 도시 공간을 이해하는 산책
- Editorial pairing: 서울의 대비를 보여주는 공공장소

**Reality Check**

- 주거지 촬영 예절
- 사진 촬영 제한
- 현재 변경된 장소
- 작품 세트 재현 공간 여부

**Free Trip Cut**

```text
Ordinary Seoul transit
→ Hillside neighborhood context
→ Public filming location
→ Modern Seoul contrast
```

**Internal links**

- Seoul Through the Screen City Hub
- Fiction vs Korea
- Residential filming-location etiquette
- Old Seoul on Screen Trip Edition

---

## 13. 첫 유료 에디션 아웃라인

### K-SPOT Trip Edition 01

# Old Seoul on Screen - Stories, Streets and a Korean Table

### 13.1 선정 이유

- 서울은 해외 첫 방문자의 적용 가능성이 높다.
- 하나의 비교적 조밀한 권역으로 이동 실패 위험을 줄일 수 있다.
- 드라마 장면, 도시 역사, 시장 음식이라는 K-SPOT의 세 가지 관점을 한 상품에서 증명할 수 있다.
- 특정 작품 하나에만 의존하지 않아 evergreen 판매가 가능하다.
- 기존 Route Pass의 서울 콘텐츠를 재사용하되 서울-제주 간 비현실적 결합을 제거할 수 있다.

### 13.2 제품 약속

> One coherent day in old Seoul, edited through the screen - with the context to understand it and the practical details to walk it.

### 13.3 무료 공개 페이지

- Old Seoul이 여러 작품에서 사용되는 이유
- 대표 작품과 장면
- 도시의 오래된 거리와 현대 공간의 관계
- 방문 가능한 핵심 장소
- 오전-점심-오후-저녁의 Trip Cut 개요
- 안전·예절·기본 접근 정보
- 유료 에디션 샘플 2페이지

### 13.4 유료 에디션 구성

#### Page 1 - Cover

- 에디션명
- 적용 계절
- 권장 출발권역
- 정보 기준일
- Edition version

#### Page 2 - The Story of the Day

- 어떤 작품 관점을 연결했는지
- 이 순서로 편집한 이유
- Exact location과 Editorial pairing 범례

#### Page 3 - Day Map and Timing

- 전체 동선
- 총 예상 이동시간
- 권장 출발시간
- 실내·야외 비율
- 이동 난이도

#### Pages 4-6 - Four Acts

```text
ACT 1 - Opening in old Seoul
ACT 2 - The city between eras
ACT 3 - A Korean table
ACT 4 - Evening after the scene
```

각 Stop:

- 장소명과 큰 한국어명
- 작품 또는 편집 연결 이유
- 도착·체류·이동시간
- 정확한 주소와 출입구
- Naver·Kakao·Google QR
- 운영 정보 기준일
- 현장 예절
- Plan B

#### Page 7 - Food and Booking

- 일정에 실제 포함된 식사만 표시
- 예약 또는 워크인 방식
- 주문 도움말
- 가격 범위와 기준일
- 휴무·대기 시 대체안

#### Page 8 - Rain and Low-energy Versions

- 우천 대체
- 걷기 축소
- 늦은 출발
- 장소 폐쇄 시 교체

#### Page 9 - Korean Address Cards

- 택시 기사·현장 직원에게 보여줄 큰 글자 카드
- 질문 문장 최소 세트

#### Page 10 - Sources and Update Policy

- 장소별 확인 출처
- 마지막 확인일
- K-SPOT 현장 답사 여부
- 변경 제보 경로
- 구매자가 받은 버전

### 13.5 장소 선정 규칙

최종 장소명은 유료 에디션 발행 전 검증 후 확정한다.

- 동일 권역에서 연결 가능
- 공개 방문 가능
- 작품 관계가 출처로 확인됨
- Exact location과 Editorial pairing을 구분할 수 있음
- 식사 또는 휴식이 자연스럽게 포함됨
- 핵심 Stop마다 대체 장소가 있음

### 13.6 QA 통과 조건

- 일정에 없는 장소의 예약 알림 0건
- 장소 간 이동 누락 0건
- 영업시간 충돌 0건
- 출처 없는 변동 정보 0건
- 핵심 Stop의 Plan B 누락 0건
- 모바일에서 주소와 QR 판독 가능
- PDF의 모든 약속이 실제 제공 파일과 일치
- `Prepared by the editors`는 실제 편집 검수 후에만 사용

---

## 14. KPI와 측정

### 14.1 North Star

> **Korea Lens Engaged Sessions**

다음 중 하나 이상을 수행한 세션으로 정의한다.

- Korea Lens 본문의 기준 깊이까지 읽음
- Experience It Today를 열어봄
- My Korea Lens에 작품을 추가함
- 관련 City Hub 또는 Screen Connection으로 이동함
- Free Trip Cut을 열어봄

전체 트래픽보다 K-SPOT의 고유 콘텐츠에 실제로 반응한 사용자를 본다.

### 14.2 최우선 수익 지표

> **Revenue per 1,000 Engaged Sessions**

```text
(Trip Edition 매출 + AdSense + 직접 스폰서 매출 배분)
÷ Korea Lens engaged sessions
× 1,000
```

### 14.3 진단 지표

| 구간 | 지표 |
|---|---|
| 유입 | 작품별 organic landing sessions |
| 각인 | Hero search use, Korea Lens engagement |
| 탐색 | Title → Lens → City/Trip 내부 이동 |
| 무료 후킹 | My Korea Lens 시작·완료·공유 |
| 상품 | Trip Edition 샘플 열람·Checkout 클릭·구매 |
| 품질 | 다운로드 성공·지원 요청·환불 사유 |
| 광고 | 광고 수익과 내부 이동·상품 전환 변화 비교 |
| 스폰서 | 문의·제안·유료 협업·재계약 |

### 14.4 판단 규칙

- 페이지뷰가 늘어도 Korea Lens 참여가 늘지 않으면 콘텐츠 관점을 재검토한다.
- My Korea Lens 완료가 낮으면 입력 수와 설명을 줄인다.
- 샘플 열람은 높고 구매가 낮으면 가격보다 유료 가치 설명과 결과물 품질을 먼저 점검한다.
- 구매 후 지원·환불이 많으면 상품 수를 늘리지 않는다.
- 광고가 내부 탐색과 상품 전환을 떨어뜨리면 광고 위치 또는 수를 줄인다.
- 스폰서 제안은 실제 독자 데이터가 생긴 이후 시작한다.

---

## 15. 실행 단계와 완료 기준

### Gate 0 - Master 승인

- 사업 정의, 타깃, 차별화 조합 확정
- 무료/유료 경계 확정
- 초기 보류 범위 확정
- 기존 최종 문서와의 우선순위 지정

### Gate 1 - Content Pattern Prototype

- [x] 대표 작품 3편의 실제 영문 Korea Lens 원고 초안
- [x] 출처 및 저작권 점검
- [x] Exact place / Cultural experience / Editorial pairing 구분
- [x] 동일 포맷으로 세 작품이 자연스럽게 작동하는지 검토

완료 판정과 정본 링크: [12-GATE-1-CONTENT-PATTERN-SIGNOFF.md](./12-GATE-1-CONTENT-PATTERN-SIGNOFF.md)

### Gate 2 - Home and IA Prototype

- [x] Hero와 검색 결과 와이어프레임
- [x] WATCHED → UNDERSTAND → EXPERIENCE 설명
- [x] Featured Lens, Screen Connections, Cities, Trip Edition 배치
- [x] 모바일 첫 화면에서 사업 목적 이해 여부 확인

완료 판정과 검수 기록: [13-GATE-2-HOME-IA-SIGNOFF.md](./13-GATE-2-HOME-IA-SIGNOFF.md)

### Gate 3 - My Korea Lens Prototype

- [x] 작품별 태그 규격
- [x] 3~5개 작품 선택 흐름
- [x] 결과문 생성 규칙
- [x] 관련 Lens·City·Trip 연결
- [x] 로그인 없는 저장·공유 방식

완료 판정과 검수 기록: [14-GATE-3-MY-KOREA-LENS-SIGNOFF.md](./14-GATE-3-MY-KOREA-LENS-SIGNOFF.md)

### Gate 4 - Paid Edition Content

- [x] `Old Seoul on Screen` 전체 원고
- [x] 실제 장소와 이동 검증
- [x] 무료 공개 페이지와 유료 PDF 동시 제작
- [x] 기존 샘플 PDF 문제를 막는 QA 체크
- [x] Creem 상품명·설명·환불 문구 일치

완료 판정과 검수 기록: [15-GATE-4-PAID-EDITION-SIGNOFF.md](./15-GATE-4-PAID-EDITION-SIGNOFF.md)

### Gate 5 - Local Implementation

- [x] 기존 브랜드 유지
- [x] 대표 콘텐츠와 홈 구조만 우선 구현
- [x] 기존 URL 및 다국어 회귀 점검
- [x] 광고 없는 상태에서 모바일·데스크톱 UX 확인
- [x] Creem 샌드박스 테스트 결제와 파일 전달 확인: 원본 테스트 상품 $4.90 결제·성공 복귀·서버 재검증·10페이지 보호 PDF 전달 통과
- [x] 기존 `ChatDock`을 `K-SPOT Companion`으로 재설계한다. 런처는 사이트의 색과 움직임을 가진 작은 동반자 캐릭터로 표현하되 대화를 방해하는 자동 팝업은 사용하지 않는다.
- [x] Companion은 현재 Korea Lens, 사용자가 선택·저장한 작품과 도시, Reality Check 상태를 문맥으로 받아 경로 비교·운영 정보 확인·관련 페이지 이동을 돕는다. 확인되지 않은 장소 정보를 생성하거나 예약 가능 여부를 단정하지 않는다.
- [x] 캐릭터 애니메이션과 여행 답변 엔진을 분리해 답변 실패가 페이지 탐색이나 저장 기능에 영향을 주지 않게 한다.

구현·검수 기록: [16-GATE-5-LOCAL-IMPLEMENTATION-SIGNOFF.md](./16-GATE-5-LOCAL-IMPLEMENTATION-SIGNOFF.md)

### Gate 6 - Measurement and Monetization

- [x] Korea Lens 참여 이벤트
- [x] My Korea Lens 퍼널
- [x] Trip Edition 구매 퍼널
- [x] AdSense 허용 지면과 제외 지면
- [x] 광고 동의·개인정보 문구 검토
- [x] GA4 DebugView 실제 수신 확인: 동의 후 `ga_debug=1` 로컬 세션에서 27개 이벤트 수신 확인

구현·검수 기록: [17-GATE-6-MEASUREMENT-MONETIZATION-SIGNOFF.md](./17-GATE-6-MEASUREMENT-MONETIZATION-SIGNOFF.md)

### Gate 7 - Domain Release

- 로컬 콘텐츠·UX·결제·PDF 감사 통과
- 도메인 반영
- Search Console 및 분석도구 연결
- 원본 콘텐츠 색인 확인
- AdSense 신청
- 실제 독자 데이터 확보 후 스폰서 미디어킷 작성

---

## 16. 다음 단계

`Gate 5 - Local Implementation`은 Creem 샌드박스 결제·성공 복귀·보호 PDF 다운로드까지 완료했다. `Gate 6 - Measurement and Monetization`은 이벤트, 광고 지면 경계, 동의·개인정보 문구, 빌드와 GA4 DebugView 실수신 검증까지 완료했다. 다음 단계는 `Gate 7 - Domain Release`다. 프로덕션 배포는 아직 진행하지 않는다.
