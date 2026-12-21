# K-SPOT Travel v2 — "The K Edit"

> **당신이 본 K-콘텐츠가 곧 여행 지도가 된다** — 검증된 Korea Lens와 무료 My Korea Lens, 에디터가 완성한 유료 Trip Edition을 제공하는 세트제팅 매거진
> 현재 상품·기능 계약: `docs/20-PRODUCT-FUNCTION-CONTRACT.md`
> Korea Lens 공통 상세 계약: `docs/21-KOREA-LENS-TEMPLATE-CONTRACT.md`

## 실행

```bash
npm install
npm run dev     # http://localhost:3001
npm run build && npm start   # 프로덕션
```

## v1과 다른 점 (핵심)

| 영역 | v2 |
|---|---|
| 디자인 | Paperlogy 타이틀 · Pretendard 본문 · 제주 Korea Lens에서 확정한 컬러·콜라주·폴라로이드 문법 |
| 이미지 | **위키미디어 커먼즈 CC 라이선스 실사진 35장** — 모든 이미지에 작가·라이선스 출처 캡션 자동 표기(`SourcedImage`) |
| 작품 | **20편** (Netflix 17 + Disney+ 무빙·킹더랜드 스팟재활용 + Apple TV+ 파친코), 스팟 47곳 |
| 다국어 | **EN/한국어/日本語/中文/Español** — URL `/en /ko /ja /zh /es`, hreflang, Paperlogy 타이틀·Pretendard 본문 폴백 |
| 지도 | Leaflet+OpenStreetMap(무키·무료): `/map` 전체 탐색(작품 필터), 루트 일자별 폴리라인, 스팟 미니맵 |
| 상품 | **My Korea Lens 무료**(3–5편 취향·도시 매칭, 브라우저 저장) + **Trip Edition 01 $4.90 1회 결제**(고정형 10쪽 PDF) |
| Companion | 검증 가이드 FAQ·사이트 검색이 기본이며 `ANTHROPIC_API_KEY`가 있을 때만 AI 보조. 운영자 인박스가 있을 때만 피드백 버튼 노출 |
| 팬덤 | 퀴즈(작품 매칭+공유링크) · 성지순례 스탬프(`/stamps`) · 위시리스트(`/saved`) · 플랜 셔플 변주 |

## 환경변수 (`.env.example`)

각 기능은 필요한 키가 모두 설정된 경우에만 화면에 노출됩니다.

| 변수 | 켜지는 것 |
|---|---|
| `CREEM_API_KEY` + `CREEM_EDITION_PRODUCT_ID` + `EDITION_ACCESS_SECRET` | Trip Edition 결제·서명 다운로드 |
| `RESEND_API_KEY` + `RESEND_AUDIENCE_ID` | 뉴스레터 구독 폼 |
| `RESEND_API_KEY` + `CONTACT_FORWARD_EMAIL` | 문의 폼 |
| `DISCORD_WEBHOOK_URL` | 챗봇 질문/피드백이 운영자 Discord 채널로 실시간 전송 |
| `ANTHROPIC_API_KEY` | 챗봇이 Claude 기반으로 승격(질문 언어로 답변) |
| `NEXT_PUBLIC_DISCORD_INVITE` | 커뮤니티 버튼 활성화 |
| `NEXT_PUBLIC_ADSENSE_CLIENT`+슬롯 | 광고 노출 시작 |

## 1인 운영 루틴

- **신작 추가**: `src/data/shows-expansion.ts`에 Show+Spot 객체 추가 → 사진은 위키미디어 커먼즈에서 CC 파일 골라 `src/data/images.ts`에 slug 추가 → 좌표는 `src/data/geo.ts` → push
- **Companion 개선**: 운영자 인박스가 설정된 경우의 피드백과 반복 질문을 검토해 `src/data/faq.ts`에 반영
- **이미지 파이프라인 재실행**: 세션 스크래치의 `collect-images*.ps1`/`geocode.ps1`/`bake-data.ps1` (신규 스팟 일괄 수집·베이크)
- 콘텐츠 데이터(식당·루트·가이드·뷰티)는 v1과 동일 구조 — v1 README 참고

## 저작권 준수 구조

- 스틸컷/포스터 0장. 사진 전부 CC BY/CC BY-SA/CC0/PD + 출처 캡션 강제 렌더
- 지도 OSM 저작자표시 자동 포함 · About 페이지에 검증·이미지 정책 공개
- 오매칭 방지: 수집 47장 중 피사체 불일치 12장 큐레이션 제외(사진 없는 스팟은 타이포그래피 카드 + "사진 제보" 훅)
