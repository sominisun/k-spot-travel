# Search Console 색인 보완 및 CMP 현황 — 2026-09-24

## 판정

기술 보완·운영 배포·Google 재수집 요청 완료. 실제 색인 반영과 Google의 대표 URL 재선택은 대기 상태이며 완료로 간주하지 않는다.

Search Console 집계는 색인 642개, 제외 61개(보고서 최종 업데이트 9월 21일)였다. 사이트 전체가 검색에서 차단된 상황은 아니다.

## 원인과 조치

| 항목 | 확인된 근거 | 처리 |
| --- | --- | --- |
| Google이 다른 대표 URL 선택, 1건 | `/en` 검사에서 사용자 대표 URL은 `/en`, Google 선택은 `/`. 9월 22일 수집은 성공했고 색인도 허용됨 | 루트의 임시 이동을 `/en`으로 308 영구 이동으로 변경. 추적 쿼리 보존. `/en`의 자기 참조 canonical 유지 |
| NOINDEX, 1건 | `/zh-hant/saved`의 실제 응답에 `noindex, follow` | 개인별 저장 화면이므로 의도한 제외 유지. 해제·검증 요청하지 않음 |
| 과거 404, 10건 | 언어 접두사 없는 가이드·작품·장소 주소 9개, `/zh/shows全部` 1개 | 각각 실제 대응 콘텐츠로 영구 이동. 무관한 주소는 계속 404 |
| 표준 미지정 중복, 3건 | 8월에 수집한 필터 URL. 현재 HTML에는 `/en/shows` 또는 `/ko/spots` canonical이 정상 존재 | 현 설정 유지. 필터마다 별도 검색 문서를 만들지 않음 |
| 다국어 사이트맵 | 기존 실제 `<loc>`는 영어 137개이고 다른 언어는 alternate로만 포함 | 6개 언어 × 137개 = 822개 고유 URL, 각 항목에 자기 자신 포함 6개 alternate. 배포일을 수정일로 내보내던 `lastModified` 제거 |

과거 필터 URL은 `/en/shows?ott=netflixNetflix`, `/en/shows?status=trendingTrending`, `/ko/spots?region=gyeonggi`였다. 나머지 제외 사유(리디렉션 4, 수집 후 미색인 36, 발견 후 미색인 6)는 이번 메일의 두 신규 사유와 구분한다. 모든 제외 항목을 오류 또는 반드시 색인할 대상으로 취급하지 않는다.

## 검증 및 배포

- 기존 운영 소스와 같은 별도 디렉터리에서 수정한 파일만 반영했다. 결제·다운로드·콘텐츠·CMP 구현은 변경하지 않았다.
- 수정 파일: `src/proxy.ts`, `src/app/sitemap.ts`, `next.config.ts`, 회귀 검사 `scripts/check-indexing.mjs`.
- 배포 후보 lint 및 production webpack 빌드 PASS. 원본 작업 폴더의 전체 lint는 기존 `scripts/check-cmp-bootstrap.cjs`의 require 규칙 오류 4건으로 실패했다. 이번 변경 파일의 lint는 PASS이며, 이 기존 스크립트 차이는 배포 후보에 섞지 않았다.
- 로컬 production 서버: 사이트맵 822개 페이지 모두 200, 정확한 canonical, noindex 없음. 이동·저장 화면·잘못된 URL 포함 863회 요청 PASS.
- Vercel 후보 sitemap 실제 200, 822개 확인 후 promote 성공.
- 운영 도메인: 41회 요청으로 루트/이전 주소 이동, 각 언어 홈 및 저장 화면, 필터 canonical, 진짜 404, 사이트맵의 상호 언어 연결 PASS.
- 기존 폰트 생성 단계가 서브셋 바이너리를 재생성했다. 글꼴 선택·스타일·콘텐츠는 변경하지 않았다.
- 배포: `dpl_Fw7BzZuTN7sxWdmoXLsavi62mKyM`
- 후보 URL: https://k-spot-travel-v2-aqhbfor41-somins-projects-d79c4fb5.vercel.app
- 운영 URL: https://www.kspottravel.com
- 이전 배포: `dpl_6KE4L3g6KQ8G7nF5wDSLMub3ECXf`
- 증거: `tmp/indexing-20260924/`의 검증 JSON·빌드·배포·promote 로그. 로컬 연결/DNS 지연으로 초기 배포는 실패했고, 연결 대기시간을 늘린 별도 CLI 실행에서 성공했다. 시스템 네트워크 설정을 변경하지 않았다.

## Google에 요청한 사항

- 9월 24일 09:10 KST 영문 홈 실시간 검사: **URL을 Google에 등록할 수 있음**, **페이지 색인을 생성할 수 있음**.
- 영문 홈: **색인 생성 요청됨**, 우선순위 크롤링 대기열 접수 확인.
- 사이트맵: **사이트맵이 제출됨** 확인. 기존 읽은 날짜·발견 수는 즉시 갱신되지 않으므로 새 822개가 Google 색인에 반영됐다는 뜻은 아니다.
- 404 수정 검증: **유효성 검사 상태: 시작됨**, 9월 24일.
- 홈 대표 URL 수정 검증: **유효성 검사 상태: 시작됨**, 9월 24일. 최종 판정은 재수집 후 Google이 결정한다.

## CMP / AdSense

- AdSense 화면 새로고침 확인: **준비 중 / 사이트의 광고 게재 가능 여부 검토 중 / 리뷰가 요청됨**. 9월 22일 신청이 유지되고 있다. 재신청하지 않았다.
- 운영 공항 가이드의 Google 강제 표시 URL을 확인했다. AdSense 기본 태그 및 `show_ads_impl`은 있으나 CMP 대화창·iframe·Advertising privacy 버튼은 없다.
- 실제 동의·거부·철회는 여전히 미검증. 광고 활성화나 외부 CMP 도입은 하지 않았다. 동의가 있어도 광고 비활성 설정을 유지하는 기존 회귀 검사도 통과했다.
- 현재 다음 행동은 Google 심사/새로운 계정 안내 등 상태 변화 대기. 변화가 생기면 CMP 실제 표시와 세 동작을 검증한다. 승인이 CMP 문제를 반드시 해결한다는 근거는 없다.
- 과거 제출은 Google **의견 보내기**였으며, 답변이 보장되는 이메일 지원 티켓이 아니다. 회신이 반드시 온다고 안내하지 않는다. 자동 모니터링은 설정하지 않았다.

## 공식 기준

- 다국어 sitemap의 언어별 개별 URL: https://developers.google.com/search/docs/specialty/international/localized-versions
- 영구/임시 이동 신호: https://developers.google.com/search/docs/crawling-indexing/301-redirects
- Google 선택 canonical 진단: https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting
