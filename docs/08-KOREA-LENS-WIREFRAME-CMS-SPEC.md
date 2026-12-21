# Korea Lens Page Wireframe & CMS-ready Content Spec

> 작성일: 2026-09-06  
> 상태: 구현 전 확정안  
> 기준 Pilot: `When Life Gives You Tangerines — The Jeju It Showed Us`  
> 범위: 기존 데이터 활용 판정, 데스크톱·모바일 콘텐츠 와이어프레임, CMS 필드, 광고·저장·SEO 규칙  
> 코드 변경: 없음

---

## 1. 결정

### 1.1 기존 정보는 버리지 않고 필드별로 정제한다

현재 사이트는 작품·장소·경로·이미지·다국어 연결이 이미 존재하므로 기반 데이터로 활용할 수 있다. 그러나 현재 `filmingSpots` 배열은 실제 촬영지와 분위기 추천을 같은 종류로 취급한다. 문장도 사실, 홍보, 편집 판단이 섞여 있다.

따라서 마이그레이션 단위는 페이지가 아니라 **주장 하나**다.

```text
기존 레코드
→ 이름·주소·좌표·라이선스 분리
→ 작품 연결 근거 판정
→ 변동 정보 확인
→ Exact / Cultural Context / Editor's Pairing 부여
→ 새 Korea Lens에서 필요한 항목만 노출
```

### 1.2 Phase 1에서는 별도 상세 URL을 늘리지 않는다

대표 작품의 기존 `/shows/[slug]`를 Korea Lens가 포함된 작품 상세 페이지로 진화시킨다.

- 기존 URL과 검색 자산을 유지한다.
- `/korea-lens`는 큐레이션 인덱스로만 추가할 수 있다.
- 카드 클릭은 기존 `/shows/[slug]`로 연결한다.
- 한 작품에 여러 독립 Lens가 생기기 전까지 `/korea-lens/[slug]` 상세 경로는 만들지 않는다.

이 결정은 1인 운영에서 중복 페이지, canonical 관리, 번역 대상 증가를 피한다.

### 1.3 현재 디자인 언어는 유지한다

현재의 white paper, ink, indigo, Caslon 계열 display serif, Inter 계열 body sans, 4px/8px radius를 유지한다. Korea Lens의 차별화는 새로운 장식보다 정보의 순서와 신뢰 레이블에서 만든다.

---

## 2. 기존 정보 사용 판정

### 2.1 프로젝트 내부 데이터

| 현재 데이터 | 재사용 여부 | 필요한 정제 | 새 위치 |
|---|---|---|---|
| `Show.slug`, 공식 영문·한글 제목 | 재사용 | 공식 타이틀 페이지와 1회 대조 | `WorkRecord` |
| OTT, 장르, 공개연도, 창작자 정보 | 대부분 재사용 | `popularity`처럼 자체 산정값은 기준 공개 또는 비노출 | `WorkRecord` |
| `synopsis` | 부분 재사용 | 과장 표현과 성과 주장을 제거하고 50~80단어로 재작성 | Hero의 작품 맥락 또는 SEO description |
| `whyVisit` | 아이디어만 재사용 | Korea Lens thesis와 중복되므로 짧은 `lensPromise`로 재작성 | Hero deck |
| `filmingSpots` | 구조 변경 필요 | 연결 유형·근거·방문 가능성을 추가 | `LensExperience[]` |
| `sceneNote` | 대부분 재검증 | 에피소드·장면·촬영 각도는 공식 근거가 있을 때만 사용 | `screenContext` |
| 장소 영문·한글 이름, 지역, 유형 | 재사용 | 공식 표기 통일 | `PlaceRecord.static` |
| 주소·좌표·mapQuery | 부분 재사용 | 관광지 중심점과 실제 입구를 구분하고 공식 좌표 우선 | `PlaceRecord.location` |
| `description` | 대부분 재작성 | 관광 홍보와 작품 연결을 분리 | `placeSummary` + Lens별 `whyHere` |
| `howToGet` | 재검증 후 재사용 | 고정 소요시간보다 출발 기준과 실시간 지도 링크 중심 | `PlaceRecord.practical.transit` |
| `hours`, `admission` | 재검증 필수 | 값·통화·예외·확인일·출처를 함께 저장 | `OperationalFact[]` |
| `tips` | 부분 재사용 | 현장 검증을 암시하는 문장과 절대 표현 제거 | `visitDecisions[]` |
| `geo.ts` | 부분 재사용 | P0 장소부터 공식 입구 좌표 검증 | `PlaceRecord.location` |
| `images.ts` | 라이선스 메타 재사용 | 사진이 실제 장소를 보여주는지 `semanticScope` 추가 | `MediaAsset` |
| 다국어 overlay | 원문 정정 후 재작성 | 현재 오류와 과장이 번역에 복제돼 있음 | locale별 Lens copy |
| 기존 Route 순서 | 아이디어 재사용 | 작품 연결 유형, 이동량, 운영시간, 식당 변동성 재검토 | `TripCut` 또는 유료 Edition |
| FAQ | 선별 재사용 | 잘못된 촬영지 전제를 먼저 제거 | 페이지 하단 FAQ |
| Saved localStorage | 재사용 가능 | `lens:` 타입과 경로 선택 payload 추가 | Save CTA |

### 2.2 외부 소스와 자산

| 자료 유형 | 사실 참고 | 문장 복사 | 이미지 재사용 | 적용 규칙 |
|---|---:|---:|---:|---|
| Netflix 공식 타이틀·Tudum·About Netflix | 가능 | 짧은 고유 문구 외에는 재작성 | 기본적으로 불가 | 작품 사실과 촬영 정보의 정본. 영상은 공식 임베드 |
| 정부·관광공사·지자체 페이지 | 가능 | 사실을 K-SPOT 문장으로 재작성 | 별도 조건 확인 | 페이지의 존재가 사진 사용 허가는 아님 |
| UNESCO | 가능 | 필요한 범위에서 요약·출처 표시 | 개별 미디어 조건 확인 | 문화 설명의 정본 |
| Wikimedia Commons | 가능 | 해당 없음 | 조건부 가능 | 파일별 저작자·라이선스·원문 링크·변경 여부 표시 |
| KTO Photo Korea | 가능 | 해당 없음 | KOGL 유형별 상이 | 상업 사용 가능한 유형과 신청 목적을 확인 |
| 장소 공식 홈페이지·예약 채널 | 가능 | 재작성 | 보통 별도 허가 필요 | 영업·예약 정보의 현재 상태 확인용 |
| 지도 리뷰·개인 블로그·SNS | 조사 단서만 | 사용하지 않음 | 사용하지 않음 | 변화를 발견한 뒤 A/B 출처로 다시 확인 |

**결론:** 조사 문서의 소스들은 모두 사실 확인에 활용할 수 있다. 모든 소스의 문장과 이미지를 사이트 자산으로 쓸 수 있는 것은 아니다. 텍스트 사실, 편집 문장, 이미지 권리를 독립적으로 판정한다.

---

## 3. 현재 작품 페이지 → Korea Lens 페이지

| 현재 `/shows/[slug]` | 개선 구조 | 이유 |
|---|---|---|
| 작품 장르·OTT pill | 핵심 메타 + spoiler + verification strip | 방문 판단에 필요한 신뢰 정보 추가 |
| 줄거리 중심 제목부 | Korea Lens 제목 + 한 문장 lens thesis | 검색어가 아니라 관점을 각인 |
| 첫 장소 사진이 자동 Hero | 명시적으로 승인한 `heroMediaId` | 잘못된 첫 장소가 작품 대표 이미지가 되는 문제 제거 |
| Why visit 설명 박스 | East/West 등 `Choose your trip` 모듈 | 읽기 전에 행동 시작 |
| 모든 항목이 Filming spots | Exact / Cultural Context / Editor's Pairing | 촬영지 오인 방지 |
| 장소 목록 뒤 지도 | 세 경험 뒤 선택형 지도 | 핀 수집보다 판단 우선 |
| 지도 직후 광고 | Free Trip Cut 뒤 광고 | 첫 가치 전달과 신뢰 형성 보호 |
| 모든 작품에 일반 Klook CTA | 실제 다음 행동이 있을 때만 맥락 제휴 | 관련 없는 제휴 노출 제거 |
| 관련 Route 카드 | One Free Trip Cut + 관련 Edition | 무료 가치와 유료 경계 명확화 |
| 자동 지역 음식 3개 | Lens에서 직접 고른 식사 원칙 또는 1개 링크 | 작품과 무관한 자동 추천 방지 |
| 페이지 전체 최종 확인일 | 장소별 fact 확인일 + 페이지 editorial review | 오래된 한 항목을 최신처럼 보이게 하지 않음 |

---

## 4. Desktop wireframe

기준 viewport는 1440px, 콘텐츠 container는 현재 브랜드에 맞춘 최대 1120px이다. 본문은 720px, 오른쪽 action rail은 300px, 사이 간격은 48px을 기본으로 한다.

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ K·SPOT TRAVEL     TITLES  KOREA LENS  CITIES  TRIP EDITIONS  GUIDE   ♡  EN │ 56
├──────────────────────────────────────────────────────────────────────────────┤
│ Breadcrumb / Titles / When Life Gives You Tangerines                       │
│                                                                              │
│ ┌────────────────────────────────────┐  ┌──────────────────────────────────┐ │
│ │ KOREA LENS · JEJU                  │  │                                  │ │
│ │ When Life Gives You Tangerines —   │  │          16:10 HERO             │ │
│ │ The Jeju It Showed Us              │  │   real-place licensed image     │ │
│ │                                    │  │                                  │ │
│ │ One-sentence lens thesis           │  └──────────────────────────────────┘ │
│ │ [5–7H] [LIGHT SPOILERS]            │  Photo credit · license · source     │
│ │ [REMOTE CHECKED 06 SEP 2026]       │                                      │
│ └────────────────────────────────────┘                                      │
├────────────────────────────────── FIRST VIEWPORT VALUE ZONE ────────────────┤
│ WHAT STAYED WITH YOU?                                                        │
│ ┌────────────────────────────────┐  ┌─────────────────────────────────────┐ │
│ │ ● EAST JEJU                   │  │ ○ WEST JEJU                        │ │
│ │ Haenyeo · work · volcanic sea │  │ Quiet coast · sunset walk          │ │
│ │ Museum → Seongsan → coast     │  │ Handam only · editorial pairing   │ │
│ │ [CHOOSE EAST]                 │  │ [CHOOSE WEST]                      │ │
│ └────────────────────────────────┘  └─────────────────────────────────────┘ │
│ “Choose one coast. Your saved Lens will use this route.”                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────┐ ┌─────────────────────────┐ │
│ │ MAIN · 720                                   │ │ ACTION RAIL · 300       │ │
│ │                                              │ │                         │ │
│ │ THE KOREA IT SHOWED                          │ │ YOUR LENS               │ │
│ │ short thesis, max 3 paragraphs               │ │ East Jeju · 3 stops     │ │
│ │                                              │ │ 5–7 hours               │ │
│ │ THREE STOPS, THREE KINDS OF TRUTH            │ │ No field check          │ │
│ │ ┌──────────────────────────────────────────┐ │ │                         │ │
│ │ │ CULTURAL CONTEXT                        │ │ │ [SAVE THIS LENS]        │ │
│ │ │ 01 Jeju Haenyeo Museum                  │ │ │ Add to My Korea Lens   │ │
│ │ │ why here · make a decision · practicals │ │ │                         │ │
│ │ └──────────────────────────────────────────┘ │ │ ON THIS PAGE            │ │
│ │ ┌──────────────────────────────────────────┐ │ │ 01 Understand           │ │
│ │ │ EXACT PLACE · OFFICIAL SOURCE           │ │ │ 02 Choose 3 stops       │ │
│ │ │ 02 Seongsan Ilchulbong                  │ │ │ 03 Use Trip Cut         │ │
│ │ │ free base vs paid summit decision       │ │ │ 04 Reality Check        │ │
│ │ └──────────────────────────────────────────┘ │ │                         │ │
│ │ ┌──────────────────────────────────────────┐ │ │ SOURCE STATUS           │ │
│ │ │ EDITOR'S PAIRING                        │ │ │ 1 exact · 1 context     │ │
│ │ │ 03 Seopjikoji                           │ │ │ 1 editorial             │ │
│ │ │ go/skip rule · practicals               │ │ │                         │ │
│ │ └──────────────────────────────────────────┘ │ └─────────────────────────┘ │
│ │                                              │                             │
│ │ [SHOW THE 3 PLACES ON MAP ▾]                 │                             │
│ │                                              │                             │
│ │ ONE FREE TRIP CUT                            │                             │
│ │ ① understand → ② eat → ③ view → ④ optional  │                             │
│ │ [SAVE EAST JEJU LENS]                        │                             │
│ │                                              │                             │
│ │ ───────────── RESPONSIVE AD · 1 SLOT ─────── │                             │
│ │                                              │                             │
│ │ 3 CULTURAL ACTIONS                           │                             │
│ │ short context → immediate travel behavior    │                             │
│ │                                              │                             │
│ │ REALITY CHECK                                │                             │
│ │ confirmed / unconfirmed / field checked      │                             │
│ │                                              │                             │
│ │ CONTINUE THE STORY                           │                             │
│ └──────────────────────────────────────────────┘                             │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Desktop 핵심 결정

- Hero는 화면 전체 높이를 사용하지 않는다. 첫 viewport에 적어도 여행 방향 카드의 제목과 첫 선택지가 보여야 한다.
- 오른쪽 rail은 구매 광고가 아니라 사용자의 현재 선택과 저장 행동을 유지한다.
- 장소 이미지는 카드마다 필수가 아니다. 근거·선택 정보가 약해지는 장식 이미지는 생략한다.
- 지도는 기본 접힘이다. `EXACT`, `CONTEXT`, `PAIRING`의 핀 모양이나 색을 다르게 하고 범례를 고정한다.
- 광고는 무료 Trip Cut을 전달한 다음 처음 등장한다.

---

## 5. Mobile wireframe

기준 viewport는 390px이다. 한 손 사용, 짧은 스캔, 여행 중 재열람을 우선한다.

```text
┌──────────────────────────────┐
│ K·SPOT       ♡  EN  MENU    │ 56
├──────────────────────────────┤
│ KOREA LENS · JEJU            │
│ When Life Gives You          │
│ Tangerines — The Jeju        │
│ It Showed Us                 │
│ One-sentence lens thesis     │
│ [5–7H] [LIGHT SPOILERS]      │
│ [REMOTE CHECKED]             │
│                              │
│ WHAT STAYED WITH YOU?        │
│ ┌────────────┐ ┌───────────┐ │
│ │ ● EAST     │ │ ○ WEST    │ │
│ │ sea · work │ │ coast     │ │
│ └────────────┘ └───────────┘ │
│ East · Museum → Seongsan     │
│ [SAVE SELECTED LENS]         │
├────── FIRST SCREEN END ──────┤
│ ┌──────────────────────────┐ │
│ │      16:10 HERO          │ │
│ └──────────────────────────┘ │
│ credit · license             │
├──────────────────────────────┤
│ THE KOREA IT SHOWED          │
│ 2–3 short paragraphs         │
├──────────────────────────────┤
│ CULTURAL CONTEXT             │
│ 01 Jeju Haenyeo Museum       │
│ Why here                     │
│ Your decision                │
│ [PRACTICALS ▾] [OFFICIAL ↗]  │
├──────────────────────────────┤
│ EXACT PLACE · CONFIRMED      │
│ 02 Seongsan Ilchulbong       │
│ [FREE BASE] or [SUMMIT]      │
│ [PRACTICALS ▾] [OFFICIAL ↗]  │
├──────────────────────────────┤
│ EDITOR'S PAIRING             │
│ 03 Seopjikoji                │
│ Go if… / Skip if…            │
│ [PRACTICALS ▾] [OFFICIAL ↗]  │
├──────────────────────────────┤
│ [SHOW MAP ▾]                 │
├──────────────────────────────┤
│ ONE FREE TRIP CUT            │
│ ● Museum                     │
│ │                            │
│ ● Local lunch                │
│ │                            │
│ ● Seongsan                   │
│ │                            │
│ ○ Seopjikoji · optional      │
│ [SAVE EAST JEJU LENS]        │
├──────────────────────────────┤
│ AD · one responsive slot     │
├──────────────────────────────┤
│ CULTURAL ACTIONS             │
│ REALITY CHECK                │
│ CONTINUE THE STORY           │
└──────────────────────────────┘
```

### Mobile 핵심 결정

- Hero는 동부/서부 선택 다음으로 내린다. 제목, Lens thesis, 두 선택지와 첫 저장 CTA가 첫 viewport에 함께 보여야 한다.
- 선택지는 처음에는 두 개의 compact card로 나란히 보여주고, 선택 결과의 동선 요약만 한 줄로 펼친다.
- `EXACT / CONTEXT / PAIRING` 레이블은 장소명 위에 항상 보인다.
- 상세 주소·운영시간은 접을 수 있지만 `unconfirmed`, `no field check`, `closed` 같은 위험 정보는 접지 않는다.
- 하단 고정 CTA는 사용하지 않는다. 콘텐츠와 지도 위를 가리고 광고와 경쟁하기 때문이다.
- 저장 CTA는 방향 선택 직후와 Trip Cut 끝의 두 곳에만 둔다.
- 모바일 광고는 첫 세 장소와 무료 Trip Cut 이후 한 슬롯만 허용한다.

---

## 6. 컴포넌트 우선순위

### 필수

| 컴포넌트 | 역할 | 기존 재사용 |
|---|---|---|
| `LensHero` | 제목, thesis, 핵심 메타, 승인 Hero | `Pill`, `SourcedImage` 재사용 |
| `LensTrustStrip` | spoiler, remote check, field check | `Pill` 확장 |
| `LensChoice` | East/West 등 사용자 여행 방향 선택 | 신규 |
| `ConnectionBadge` | Exact / Context / Pairing 구분 | `Pill` 시각 언어 확장 |
| `LensExperienceCard` | 장소 연결, 결정, 핵심 practical | 기존 장소 카드와 `FactRow` 조합 |
| `TripCutTimeline` | 무료 동선의 순서와 optional 구분 | 신규 |
| `LensSaveButton` | 선택한 Lens와 variant 저장 | `WishHeart` 저장 로직 확장 |
| `RealityCheck` | 주장별 확인 상태 공개 | 신규 |
| `SourceDisclosure` | 출처와 이미지 권리 | `SourcedImage` caption 확장 |

### 후순위

- 접이식 Leaflet 지도
- My Korea Lens 연동
- 관련 유료 Trip Edition
- 공유 카드
- 다국어 확장

먼저 정적 Pilot 페이지에서 정보 순서가 작동하는지 검증한 뒤 상호작용을 붙인다.

---

## 7. CMS-ready 데이터 모델

Phase 1에 외부 CMS를 도입하지 않는다. 현재 저장소의 typed data와 Markdown/MDX 원고를 유지하되, 아래 필드로 나누면 이후 headless CMS로 옮길 수 있다.

### 7.1 `WorkRecord`

| 필드 | 형식 | 필수 | 예시·규칙 |
|---|---|---:|---|
| `slug` | string | Y | `when-life-gives-you-tangerines` |
| `title` | localized string | Y | 공식 영문 제목 |
| `originalTitle` | string | Y | `폭싹 속았수다` |
| `workType` | enum | Y | drama, film, variety, food, animation |
| `platforms` | enum[] | Y | netflix |
| `releaseYears` | string | Y | `2025` |
| `genres` | string[] | Y | 화면 필터용 2~3개 |
| `officialUrl` | URL | Y | OTT 공식 타이틀 |
| `officialVideoId` | string | N | 공식 embed만 허용 |
| `synopsisShort` | localized text | Y | 50~80단어, 성과 과장 금지 |
| `sourceIds` | ref[] | Y | 작품 기본 정보 근거 |

### 7.2 `KoreaLensRecord`

| 필드 | 형식 | 필수 | 예시·규칙 |
|---|---|---:|---|
| `slug` | string | Y | Phase 1에서는 Work slug와 동일 |
| `workSlug` | ref | Y | `WorkRecord` 참조 |
| `status` | enum | Y | draft, review, published, stale |
| `title` | localized string | Y | `The Jeju It Showed Us` 포함 |
| `dek` | localized text | Y | 독자 약속 한 문장 |
| `lensThesis` | localized rich text | Y | 최대 3단락 |
| `spoilerLevel` | enum | Y | none, light, moderate, full |
| `durationLabel` | string | Y | `5–7 hours` |
| `heroMediaId` | ref | Y | 자동 첫 장소 이미지 금지 |
| `lastEditorialReview` | date | Y | 페이지 편집 검토일 |
| `fieldChecked` | boolean | Y | false가 기본 |
| `fieldCheckedAt` | date | N | 직접 방문했을 때만 |
| `choices` | `LensChoice[]` | Y | 1~3개, Pilot은 East/West |
| `experienceIds` | ref[] | Y | 대표 3개 권장, 최대 5개 |
| `tripCut` | object | Y | 무료 동선 하나 |
| `culturalActions` | object[] | Y | 설명 + 즉시 행동, 최대 3개 |
| `realityChecks` | object[] | Y | confirmed/unconfirmed/editorial |
| `relatedLinks` | ref[] | N | 3개 이하 |
| `primaryCta` | object | Y | save Lens |
| `secondaryCta` | object | N | My Korea Lens |
| `seo` | object | Y | title, description, canonical, keywords |

### 7.3 `LensChoice`

| 필드 | 형식 | 필수 | 규칙 |
|---|---|---:|---|
| `id` | string | Y | `east-jeju` |
| `label` | localized string | Y | 짧은 지역·테마 이름 |
| `signals` | string[] | Y | 사용자가 기억한 정서·장면 3개 이하 |
| `experienceIds` | ref[] | Y | 이 선택에 포함될 경험 |
| `durationLabel` | string | Y | 이동을 포함한 범위 |
| `choiceNote` | localized text | Y | 선택 이유·포기 기준 |
| `isPrimary` | boolean | Y | 기본 추천 하나만 true |

### 7.4 `LensExperience`

| 필드 | 형식 | 필수 | 규칙 |
|---|---|---:|---|
| `id` | string | Y | Lens 안에서 안정적인 ID |
| `placeSlug` | ref | Y | `PlaceRecord` 참조 |
| `connectionType` | enum | Y | exact, cultural-context, editorial-pairing, set-not-visitable |
| `evidenceIds` | ref[] | 조건부 | exact는 A등급 근거 필수 |
| `screenContext` | localized text | Y | 장면·테마 설명. 불확실한 회차 금지 |
| `whyHere` | localized text | Y | 이 Lens에서의 역할 |
| `travelerDecision` | localized text | Y | go/skip/choose 기준 |
| `options` | object[] | N | free base vs summit 등 |
| `visitDecisions` | string[] | Y | 최대 3개 |
| `displayOrder` | integer | Y | 동선 순서 |
| `isOptional` | boolean | Y | Trip Cut에서 시각 구분 |

### 7.5 `PlaceRecord`

| 필드 | 형식 | 필수 | 규칙 |
|---|---|---:|---|
| `slug` | string | Y | 기존 slug 최대한 유지 |
| `name`, `koreanName` | localized/string | Y | 공식 표기 |
| `placeType`, `region`, `area` | enum/string | Y | 검색·필터용 |
| `officialAddress` | string | Y | 공식 출처 기준 |
| `lat`, `lng` | number | Y | 공개 입구 또는 대표 좌표 |
| `coordinateType` | enum | Y | entrance, center, approximate |
| `mapQuery` | string | Y | 한글 장소명 포함 권장 |
| `visitability` | enum | Y | public, limited, private, closed, set-removed |
| `residentSensitivity` | enum | Y | none, low, high |
| `placeSummary` | localized text | Y | 작품과 무관한 장소 정본 설명 |
| `operationalFacts` | object[] | N | 시간, 요금, 휴무, 교통 |
| `officialSourceIds` | ref[] | Y | 장소 정본 |
| `defaultMediaId` | ref | N | 장소 의미가 정확한 이미지 |

`OperationalFact`는 다음을 한 묶음으로 저장한다.

```text
kind: hours | closure | admission | transit | booking
value: 독자에게 보여줄 짧은 값
sourceId: 근거
checkedAt: 확인일
validFrom / validUntil: 알려진 경우만
volatility: low | medium | high
note: 예외와 확인 필요 사항
```

### 7.6 `EvidenceRecord`

| 필드 | 형식 | 필수 | 규칙 |
|---|---|---:|---|
| `id` | string | Y | `netflix-wlgyt-title-2025` |
| `publisher` | string | Y | Netflix, KTO, UNESCO 등 |
| `title` | string | Y | 원문 제목 |
| `url` | URL | Y | 검색 결과가 아닌 직접 URL |
| `sourceTier` | enum | Y | A, B, C |
| `sourceType` | enum | Y | official-title, filming, place-operations, culture, image-license |
| `supports` | string[] | Y | 이 출처로 확인한 주장 요약 |
| `accessedAt` | date | Y | 마지막 열람일 |
| `language` | string | Y | en, ko 등 |
| `editorNote` | text | N | 화면 비노출 내부 메모 |

### 7.7 `MediaAsset`

| 필드 | 형식 | 필수 | 규칙 |
|---|---|---:|---|
| `id` | string | Y | 장소 slug와 분리 가능 |
| `mediaType` | enum | Y | image, official-embed |
| `fileUrl` | URL | 조건부 | 실제 표시 파일 |
| `sourcePageUrl` | URL | Y | 라이선스 설명 페이지 |
| `creator` | string | Y | 저작자 |
| `license` | string | Y | CC0, CC BY, CC BY-SA, embed-only 등 |
| `licenseUrl` | URL | 조건부 | CC 라이선스 원문 |
| `commercialUse` | boolean | Y | 불명확하면 false |
| `derivativeUse` | enum | Y | allowed, restricted, unknown |
| `attributionText` | string | Y | 화면 표시용 완성 문구 |
| `semanticScope` | string[] | Y | `aewol-context`, `seongsan-exterior` 등 |
| `notEvidenceFor` | string[] | N | 광령리 촬영지 등 오용 방지 |
| `capturedAt` | date | N | 알려진 촬영일 |
| `approvedForHero` | boolean | Y | 별도 승인 필요 |
| `alt` | localized string | Y | 작품 장면을 허위 묘사하지 않음 |

---

## 8. WLGYT Pilot 데이터 매핑

| 화면 모듈 | 사용할 현재 정보 | 새로 필요한 정보 | 판정 |
|---|---|---|---|
| Hero | 작품 제목, 한국어 제목, 성산 이미지 | 명시적 Hero 승인, lens thesis | 정제 후 사용 |
| East choice | 성산·섭지코지 데이터 | 해녀박물관, 선택 이유 | 신규 조합 |
| West choice | 한담 장소 데이터 | 작품 촬영지 아님을 밝히는 레이블 | 정제 후 사용 |
| Experience 01 | 없음 | 해녀박물관 장소·운영·UNESCO 근거 | 신규 |
| Experience 02 | 성산 장소·이미지 | 정확한 공식 주소·계절 시간·근거 | 정제 후 사용 |
| Experience 03 | 섭지코지 장소·이미지 | Editor's Pairing 근거와 go/skip 판단 | 정제 후 사용 |
| 제외 항목 | 광령리 장소·Aewol 일반 이미지 | 촬영 근거 | 근거 확보 전 비노출 |
| Trip Cut | 기존 제주 Route의 동부 순서 일부 | museum → lunch → Seongsan → optional coast | 재구성 |
| Reality Check | 사이트 전체 last verified | 주장별 상태와 현장 미검증 | 신규 |
| Save | WishHeart/localStorage | `lens:slug:choiceId` 저장 규칙 | 확장 |

---

## 9. 저장 동작

### 비회원

저장은 현재 localStorage 방식을 유지한다. 저장 단위는 장소 하나가 아니라 사용자가 선택한 Lens 경로다.

```text
id: lens:when-life-gives-you-tangerines:east-jeju
label: The Jeju It Showed Us — East Jeju
workSlug: when-life-gives-you-tangerines
choiceId: east-jeju
experienceIds: [haenyeo-museum, seongsan, seopjikoji]
savedAt: ISO date
contentVersion: 1
```

### 향후 회원

로그인 기능이 생기면 같은 payload를 계정 저장소로 동기화한다. Phase 1에서 회원 시스템을 먼저 만들지 않는다. 저장 행동이 실제로 반복되는지 확인한 뒤 회원가입의 이유를 만든다.

---

## 10. 광고와 제휴 배치

### 허용

- Desktop: Free Trip Cut 다음 본문 폭 광고 1개
- Mobile: Free Trip Cut과 저장 CTA 다음 광고 1개
- 관련 유료 Edition이 실제로 있을 때 페이지 하단 자체상품 CTA
- 해당 장소의 실제 다음 행동을 해결하는 제휴 링크 1개 이하

### 금지

- Hero와 여행 방향 선택 사이 광고
- Exact/Context/Pairing 레이블 옆 광고
- Reality Check 안이나 바로 위 광고
- 콘텐츠와 무관한 일반 `Klook {show title} tour` 자동 링크
- 광고와 공식 출처 링크가 같은 버튼처럼 보이는 배치

신뢰 모듈은 수익 모듈과 시각적으로 분리한다. AdSense를 넣기 전에 첫 화면과 무료 Trip Cut이 광고 없이도 완결된 가치를 제공해야 한다.

---

## 11. SEO 구조

### URL과 canonical

```text
/en/shows/when-life-gives-you-tangerines
/ko/shows/when-life-gives-you-tangerines
```

- 기존 URL을 canonical로 유지한다.
- `/korea-lens` 인덱스는 작품 카드와 Lens title을 큐레이션한다.
- 작품 상세와 별도 가이드에 동일 원고를 복제하지 않는다.

### Meta

| 항목 | Pilot 값 |
|---|---|
| SEO title | `When Life Gives You Tangerines Jeju Guide: What to Experience` |
| H1 | `When Life Gives You Tangerines — The Jeju It Showed Us` |
| Description | `Choose an East or West Jeju experience through When Life Gives You Tangerines, with one verified filming location, haenyeo context and a practical trip cut.` |
| Primary intent | when life gives you tangerines jeju filming location |
| Secondary intent | when life gives you tangerines travel guide, jeju haenyeo museum, seongsan filming location |

### Structured data

- 기본 `Article` 또는 `TravelGuide`에 해당하는 지원 가능한 Schema.org 타입을 검토한다.
- 작품 자체는 `TVSeries` 또는 `CreativeWork` 참조로 연결한다.
- 장소는 실제 상세 페이지가 있을 때 `TouristAttraction` 또는 적합한 Place 하위 타입을 사용한다.
- `filming location`은 evidence가 있는 장소에만 텍스트로 표현한다.
- `dateModified`는 콘텐츠 수정일이며 장소 운영 확인일을 대신하지 않는다.

---

## 12. 발행·정제 워크플로

```mermaid
flowchart LR
    A[Existing claim] --> B{Official evidence?}
    B -->|Yes| C{Actual filming or appearance?}
    B -->|No| D{Useful editorial connection?}
    C -->|Yes| E[Exact Place]
    C -->|No| F[Cultural Context]
    D -->|Yes| G[Editor's Pairing]
    D -->|No| H[Do not publish]
    E --> I[Check visitability and operations]
    F --> I
    G --> I
    I --> J[Check media rights separately]
    J --> K[Publish with checkedAt and fieldChecked]
```

### 한 편 발행 체크리스트

- [ ] 작품 기본 정보가 공식 타이틀과 일치한다.
- [ ] 모든 경험에 연결 유형이 하나만 있다.
- [ ] `Exact Place`마다 A등급 근거가 있다.
- [ ] 장소별 공개·사유·철거 상태가 있다.
- [ ] 운영시간·요금·교통에 출처와 확인일이 있다.
- [ ] 이미지마다 상업 사용·변경·표시 조건을 확인했다.
- [ ] Hero 이미지가 제목과 실제 장소를 정확히 표현한다.
- [ ] 첫 화면에 Lens thesis와 여행 선택이 보인다.
- [ ] 무료 Trip Cut만으로도 여행 방향을 결정할 수 있다.
- [ ] 광고가 첫 가치 전달을 끊지 않는다.
- [ ] 현장 미검증을 숨기지 않는다.
- [ ] 번역은 영문 정본 승인 이후 시작한다.

---

## 13. 구현 Gate

### Gate A — Content structure review

다음 네 가지가 한 화면에서 구분되면 통과다.

1. 이 작품을 통해 어떤 한국을 보게 되는가
2. 동부와 서부 중 무엇을 선택해야 하는가
3. 어느 장소가 실제 촬영지인가
4. 무엇을 저장할 수 있는가

### Gate B — Static responsive prototype

- 한 작품만 구현한다.
- 외부 CMS, 회원가입, 결제는 붙이지 않는다.
- 기존 디자인 토큰과 이미지 컴포넌트를 재사용한다.
- mobile 390px, tablet 768px, desktop 1440px에서 검증한다.
- 지도는 접힘 상태를 기본으로 한다.

### Gate C — Content/data correction

Pilot 화면이 승인된 뒤 WLGYT 관련 기존 데이터의 분류와 문구를 정정한다. Squid Game 서울숲역 오류는 별도 P0로 같은 구현 묶음에서 수정할 수 있지만, 다른 작품 전체 정제는 확대하지 않는다.

---

## 14. 최종 구현 순서

1. 현재 `/shows/[slug]`를 복제하지 않고 Lens variant를 수용하도록 설계한다.
2. `EvidenceRecord`, `MediaAsset`, `PlaceRecord`의 최소 필드를 먼저 추가한다.
3. WLGYT 세 경험과 두 선택지를 데이터로 입력한다.
4. Hero → Choice → Experience → Trip Cut → Reality Check 순으로 정적 화면을 만든다.
5. Lens 저장 payload를 기존 localStorage에 연결한다.
6. 접이식 지도와 공식 출처 링크를 연결한다.
7. 광고 1개를 Free Trip Cut 이후에만 배치한다.
8. 390px·768px·1440px에서 콘텐츠 우선순위와 레이블 가독성을 검수한다.
9. 영문 Pilot의 클릭·선택·저장 이벤트를 연결한다.
10. 이 한 편이 통과한 뒤 나머지 대표 작품 두 편을 같은 규격으로 제작한다.

이 문서와 [영문 Pilot 원고](./07-WLGYT-KOREA-LENS-EN.md)가 승인되면 Gate B의 로컬 정적 프로토타입 구현을 시작할 수 있다.
