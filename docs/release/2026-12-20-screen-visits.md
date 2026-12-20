# 광화문과 완주 · 신규 Korea Lens 2편 운영 반영 및 검수

## Search Console 재제출 및 색인 확인 · 2026-12-20 08:54 KST

- [사이트맵 보고서](https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3Akspottravel.com)에서 기존 www 사이트맵을 재제출했다. 제출일과 마지막 읽은 날짜가 모두 12월 20일로 바뀌었고 상태는 성공, 발견된 페이지는 822개에서 858개로 늘었다. 이 수치는 사이트맵에서 발견한 주소 수다.
- [BTS 컴백 라이브 ARIRANG](https://www.kspottravel.com/en/shows/bts-arirang)과 [21세기 대군부인](https://www.kspottravel.com/en/shows/perfect-crown)의 영어 대표 주소에 각각 한 번씩 색인 생성을 요청했다. 두 건 모두 Google의 우선순위 크롤링 대기열 추가 안내를 확인했다.
- 접수 후 URL 검사를 다시 실행한 결과 두 주소 모두 Google 미등록이며 최근 크롤링 일시는 표시되지 않았다. 최종 색인 완료 기준은 두 주소 각각 Google 색인 검사에 등록됨으로 표시되는 것이다.

## 운영 반영 · 2026-12-20 08:34~08:37 KST

[BTS 컴백 라이브 ARIRANG](https://www.kspottravel.com/ko/shows/bts-arirang)과 [21세기 대군부인](https://www.kspottravel.com/ko/shows/perfect-crown)을 6개 언어로 공개했다. Google의 실제 색인 반영은 대기 중이다.

- [Vercel 운영 빌드](https://vercel.com/somins-projects-d79c4fb5/k-spot-travel-v2/B5NqT7Ae5mqQzq8hjmmtRWvWN8Ey) · k-spot-travel-v2 · Next.js 16.3.4 · dd429c8 기반 검수 작업본 · READY · 약 75초. 운영 환경에서 별도로 빌드해 신규 36개 URL을 확인한 뒤 같은 빌드를 도메인에 연결했다. 이전 운영 배포는 `dpl_5oRt48XhqpQ3bHAfUZCWXqWBQxUC`이다.
- 운영 주소에서 2편 × 6개 언어 × Chrome 390×844 및 1440×950의 24개 조합을 통과했다. 사진, 지도 핀, 긴 코스와 짧은 코스 전환, 예산, 우천 안내, 저장과 새로고침, 언어 간 저장 및 관련작 연결을 확인했다. 한국어 모바일 크기에서 장소 상세와 지도 복귀를 확인했다. 화면 크기는 브라우저로 재현했다.
- [사이트맵](https://www.kspottravel.com/sitemap.xml)은 기존 822개를 유지하고 작품 12개와 장소 24개를 추가해 총 858개다. 공개 주소 전수 검사와 회귀 검사 899회 통과. 사이트맵 전체의 200 응답, 대표 주소, 색인 허용, 상호 언어 링크를 확인했다. 신규 36개 페이지의 HTML 언어 링크, 작품 12개의 www 영구 이동, 탐색·장소·관련작·플래너·사이트맵 49개 응답도 확인했다.
- [Search Console](https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3Akspottravel.com)에서 기존 사이트맵은 성공, 마지막 읽기는 12월 11일, 당시 발견한 페이지는 822개였다. 배포 직후 6개 언어의 작품 URL 12개 모두 Google에 아직 알려지지 않은 주소로 나타났다. 영어 두 작품의 실제 URL 테스트는 모두 색인 가능으로 통과했다. 장소 24개는 기술 검사에 포함했고 개별 Google 등록 상태 조회는 작품 12개로 한정했다. 이번 확인에서 재제출이나 수동 색인 요청은 하지 않았다.

## 완주 사진 최종 판정 · 2026-12-20 KST

**현재 두 장과 수정한 출처 표기를 함께 운영에 반영했다.** 대체 사진은 필요하지 않았다.

[최종 완주 프리뷰](https://k-spot-travel-v2-1hka4sm1x-somins-projects-d79c4fb5.vercel.app/ko/shows/perfect-crown) · [빌드 기록](https://vercel.com/somins-projects-d79c4fb5/k-spot-travel-v2/JAFKXgsUneN8o8yVB1JbivW6cKXA) · k-spot-travel-v2 · Next.js 16.3.4 · dd429c8 기반 로컬 작업본 · READY · 56.65초

- 최종 프리뷰에서 6개 언어의 작품 목록, 작품 상세, 아원고택과 오성한옥마을 상세 총 24개 URL이 HTTP 200을 반환했다. 응답 HTML의 사진 설명 36개에 저작권자, 사진번호, 이용유형이 있었다. 상세 페이지는 원본과 이용조건 링크를 제공하고 작품 목록 카드는 출처를 텍스트로 표시한다.
- 배포된 WebP 두 장 모두 검증한 로컬 파일과 바이트 단위로 일치했다. TypeScript, 사진 데이터 ESLint, 가이드 회귀 검사를 통과했다. 아래 최초 검수 이후 사진 관련 수정은 출처 정보에 한정했다.

## 최초 프리뷰

2026-12-20 KST · [Vercel Preview](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/ko/shows#compare-visits) · [빌드 기록](https://vercel.com/somins-projects-d79c4fb5/k-spot-travel-v2/Cy8xx62rPEnav5Mhg1mAzCu3Arkq)

Next.js 16.3.4 · k-spot-travel-v2 · READY · 빌드 시작부터 준비까지 약 68초. codex/korea-lens-ui의 dd429c8 기반 로컬 작업본을 CLI로 올렸다. 운영 도메인에 반영하지 않았다.

| 언어 | 광화문 | 완주 |
|---|---|---|
| 한국어 | [BTS](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/ko/shows/bts-arirang) | [대군부인](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/ko/shows/perfect-crown) |
| 영어 | [BTS](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/en/shows/bts-arirang) | [대군부인](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/en/shows/perfect-crown) |
| 일본어 | [BTS](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/ja/shows/bts-arirang) | [대군부인](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/ja/shows/perfect-crown) |
| 간체 | [BTS](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/zh/shows/bts-arirang) | [대군부인](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/zh/shows/perfect-crown) |
| 번체 | [BTS](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/zh-hant/shows/bts-arirang) | [대군부인](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/zh-hant/shows/perfect-crown) |
| 스페인어 | [BTS](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/es/shows/bts-arirang) | [대군부인](https://k-spot-travel-v2-4wmiw2wbn-somins-projects-d79c4fb5.vercel.app/es/shows/perfect-crown) |

## 근거와 공개 전 확인 사항

- [Netflix 공연 기록](https://about.netflix.com/en/news/bts-commands-the-global-stage-as-bts-the-comeback-live-draws-18-million-viewers)으로 광화문광장 공연을 확인했다. [박물관 옥상](https://www.much.go.kr/MUCH/contents/M01030200000.do)은 추천 전망대다. [서울시 지하철 요금](https://topis.seoul.go.kr/openEngSubway.do) 기준 편도 10km 이내 교통카드 기본요금 2회와 식비 예산을 합산했다.
- [아원 촬영 보도](https://view.asiae.co.kr/article/2026051819091120703)와 [운영자 안내](https://www.awon.kr/2022/inner.php?sMenu=B5000)를 구분했다. [BTS 화보](https://english.visitkorea.or.kr/svc/contents/contentsView.do?dataSetId=77&menuSn=229&vcontsId=138124)는 2019년 별도 촬영이다. 골목은 공개된 길만 산책하도록 제안했다. 고택 15시 40분 입장 마감과 갤러리 17시 종료를 구분하고 고택의 연령 조건을 안내했다.
- 전주역에서 편도 25,000원, 30분은 계산을 보여주기 위한 가정이다. 시외 할증, 배차, 열차 탑승 여유는 별도 확인한다. 1인 예시 70,000원은 택시 두 번과 입장료, 식비를 포함한다. 모든 지도 핀은 대략적인 지점이다. 답사와 출입문 검증은 하지 않았다.
- 구 운영 가이드의 작품당 촬영지 두 곳 조건은 충족하지 않는다. 현행 단일 방문형 템플릿을 따라 작품마다 한 곳만 촬영·공연 장소로 집계했다. 추천 지점은 긴 코스에서만 표시한다.

## 사진 권리 기록

| 사진 | 출처와 범위 |
|---|---|
| [광화문광장](https://commons.wikimedia.org/wiki/File:Nightview_of_the_Gwanghwamun_Square_2024.jpg) | 서울관광재단, 공공누리 제1유형. 2024년 야경임을 표시했다. |
| [대한민국역사박물관 옥상에서 본 도심](https://commons.wikimedia.org/wiki/File:Buildings_National_Museum_of_Korean_Contemporary_History.jpg) | kallerna, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). 웹 크기로 축소한 WebP도 동일 조건이다. |
| [아원고택 원본](https://tong.visitkorea.or.kr/cms/resource/89/4114489_image2_1.jpg) | ⓒ한국관광공사 · 사진번호 4114489 · 전북_완주_아원_외부_8.jpg · 공공누리 제1유형 |
| [오성한옥마을 원본](https://tong.visitkorea.or.kr/cms/resource_photo/23/3516523_image2_1.jpg) | ⓒ한국관광공사 · 사진번호 3516523 · 오성한옥마을 · 공공누리 제1유형 |

### 완주 사진 권리 확인 · 2026-12-20 KST

[한국관광콘텐츠랩](https://conlab.visitkorea.or.kr/TAP/#/hubTourSearch) 관광정보 검색에서 ‘아원’(완주군 소양면 송광수만로 516-7)의 16번째 사진과 ‘오성한옥마을’의 첫 사진을 각각 ‘자세히 보기’로 열었다. 배열이 바뀌면 위 사진번호와 원본 주소로 확인한다. 두 사진 모두 개별 상세에 제1유형 표시가 있고 별도 촬영자 표기 요구는 보이지 않았다. [공공누리 제1유형](https://www.kogl.or.kr/info/licenseType1.do)은 출처를 표시하면 상업적 이용과 변경을 허용한다. 원기관 안내에 따라 ⓒ한국관광공사를 표시하고 사진번호를 덧붙였다.

공식 JPEG를 가로 1800px, 세로 2100px 안에 원본 비율로 축소하고 확대 없이 WebP 품질 90으로 변환했다. 두 결과 모두 기존 사이트 파일과 바이트 단위로 일치했다.

| 사진번호 | 원본 JPEG SHA-256 | 사이트 WebP SHA-256 |
|---|---|---|
| 4114489 | `f96d06cd85ba6efe38b71ea79352e2722bce132c2e81fe16467fae25550cdd06` | `ec4986640efee7231cd1e940e96508bd6d420b3eb42d745a0c32952eb73882b2` |
| 3516523 | `312fa37de2d1b29e2c88f411fd0ff7c39392d1ff30650fec96e283a3e6e6eb9b` | `b3833c40e93ca5828f6e2a450fa1209f3aa34e65da61db150eb1ea5d7f9f9c41` |

## 최초 프리뷰 검수 결과

- TypeScript, 변경분 ESLint, 동선·비교·링크 테스트 27건 및 가이드 회귀 검사 통과. 파친코 운영시간 검사에서 기존 화면의 항목명과 확인일까지 일치하도록 테스트를 정정했다. 파친코 본문은 유지했다.
- 901개 페이지 생성 완료. 보호된 Preview에서 서울·완주 6개 언어 × 브라우저 390×844 및 1440×950의 24개 조합을 검수했다. 초기 제목 줄바꿈과 저장 상태 전환을 수정했다. 최초 지도 초기화 전 클릭 1건이 실패해 지도 타일 로딩을 기다린 후 24건을 다시 실행해 통과했다.
- 사진 디코딩, 화면 폭, 지도 2곳과 1곳 전환, 핀, 이동 예산, 우천 안내, 저장 후 새로고침, 언어 간 저장 유지, 관련 작품 링크를 확인했다. 한국어 모바일 크기에서 두 추천 장소 상세를 열고 두 번째 핀으로 복귀했다. 장소·탐색·관련작·플래너·사이트맵 49개 응답을 대조했다. 실제 휴대폰과 네이버 지도 앱은 검수 범위에 포함하지 않았다.
- [화면 기록](../../output/editorial-qa/2026-12-20-screen-visits/)은 작품과 언어별 첫 화면 24장 및 지도 영역 24장이다.
