# 최신 보완본 도메인 반영 — 2026-09-22

## 판정

사용자가 승인한 4단계(최신 보완본 배포, 공개 URL·탐색·모바일·사이트맵 확인)는 완료했다. 실제 AdSense 화면에서도 ‘사이트가 확인되었습니다’와 소유권 완료 체크를 확인했다. AdSense 심사 요청·승인 및 Google CMP 실연동은 아직 완료하지 않았다.

## 공개 버전

- 공개 주소: https://www.kspottravel.com/ko / https://www.kspottravel.com/en
- `https://kspottravel.com` → `https://www.kspottravel.com/en`, 정상 200.
- 이전 도메인 버전: `dpl_CFpraiJRhYTr96aE2rHt9xRr5xEf` (9월 8일 배포).
- 새 버전: `dpl_ECWvShJpBgDBHFCsSx4mQ1tAey6d`.
- 고정 배포 URL: https://k-spot-travel-v2-hozg00xrr-somins-projects-d79c4fb5.vercel.app
- Production 환경에 먼저 `--skip-domain`으로 배포해 검사한 후 `vercel promote` 성공. 이후 www 도메인의 deployment ID와 실제 콘텐츠를 확인했다.
- Git에 아직 커밋하지 않은 기존 작업을 포함하는 현재 작업 폴더의 선별 스냅샷이다. Git HEAD만으로 재현되는 버전이라고 주장하지 않는다.
- 소스 파일·해시: `tmp/domain-release-20260922/source-manifest.json`, 실제 업로드 목록: `deploy-inputs.json`.
- `.env`, 인증 파일, 대화 기록, 개발 캐시, AppleDouble 파일은 업로드 제외. `.vercel/project.json`은 프로젝트 선택에만 사용했다.
- 유료 PDF v1.2(3,010,929 bytes)는 함수 추적 대상에 포함. 기존 검증 파일과 SHA-256 동일: `384206ebdd92a2125ee930a83fb5706e4adf938c98eeb6f95d90bbe0b1133047`.

## 반영 범위

앞선 신뢰 보완, 가이드의 선택 이유·귀환·예산·날씨 대안, 장소 21곳의 방문 조건·촬영 근거·출처·사진 설명, 5개 언어 원고와 AdSense 기술 준비를 함께 반영했다. 이번 단계에서 디자인과 상품 구조를 새로 변경하지 않았다. 타이틀 Paperlogy·본문 Pretendard를 실제 브라우저 계산 스타일로 확인했다.

Production에 본인 계정 `NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-3903283205758156`를 등록했다. 결제/API 비밀키는 변경하지 않았다. 광고 enabled와 CMP published 플래그는 기존 기본 false 상태다.

## 실행 검증

| 검사 | 결과 |
|---|---|
| 가이드·장소 결정 정보 회귀 검사 | PASS |
| 장소 21곳×5언어·AdSense ID/ads.txt/동의/광고 경로 검사 | PASS |
| 전체 ESLint | PASS |
| Vercel Production webpack build | PASS, 723개 정적 경로 생성 |
| 배포 전 대표 홈·가이드·장소·상품, robots·sitemap·ads.txt | PASS |
| 공개 사이트 가이드 100 + 장소 280 화면 | 380개 PASS: 상태, h1/main, 중복 ID, 앵커, 검토 원고, 게시자 메타 |
| 공개 사이트맵 | 137개 항목·5언어 URL 685개 모두 200, noindex 없음, 본인 게시자 메타 확인 |
| robots.txt | 전체 공개 페이지 허용, /api/ 제외, www 사이트맵 지정 |
| 루트/별칭 | apex→www→영문 홈 정상; /ads.txt도 www로 이동 후 200 |
| 사용자/Googlebot User-Agent 비교 | 대표 가이드 본문 SHA-256 동일. Google 실제 검색 색인 완료를 뜻하지는 않음 |
| 광고 | 검사한 페이지에 광고 스크립트가 활성화되지 않음 |
| 유료 PDF 보호 | 토큰 없는 다운로드 API 403, 정적 PDF 경로 404 |

모바일 크기 브라우저(390×844)에서 공개 홈 → 메뉴 → 가이드 목록 → 공항 가이드 → 비용 앵커 → 한국어 전환을 실제 클릭했다. 홈과 아스톤하우스 사진 로딩, 원고와 사진의 범위 설명, 가로 넘침 없음, 단일 main/h1을 확인했다. 데스크톱 너비 1280에서도 홈 가로 넘침 없음. 실물 휴대폰을 새로 검사한 것은 아니다. 임시 viewport를 해제했고 현재 앱의 기본 크기(389×514)로 복원했다.

검사 과정에서 Python 로컬 인증서 저장소 오류는 시스템 CA(`/etc/ssl/cert.pem`) 지정으로 해결했다. TLS 검증을 끄지 않았다. 최초 스테이징 검사에서 잘못 입력한 `/spots/aston-house`를 실제 카탈로그 slug `/spots/aston-house-walkerhill`로 바로잡아 재검사했다. 사이트 링크 자체의 404 문제는 아니었다.

원본 결과: `tmp/domain-release-20260922/{stage-results,public-content-qa,public-sitemap-qa,public-final-check,release-record}.json`, `deploy.log`, `domain-inspect.txt`.

## AdSense 확인

- 사용자 계정 화면에서 K-SPOT 도메인 등록과 게시자 ID를 직접 확인했다.
- 메타 태그와 공개 ads.txt가 동일한 본인 ID를 출력한다.
- 메타 태그 방식으로 확인 실행 → **‘사이트가 확인되었습니다’** → 다음 → **소유권 체크 완료**, 검토 요청 버튼 활성화 확인.
- `/ads.txt` 공개 응답은 올바르지만 AdSense 목록의 ads.txt 상태는 아직 ‘찾을 수 없음’으로 남아 있었다. Google 목록 재수집 완료로 오인하지 않는다.
- **검토 요청은 아직 누르지 않았다.** 광고 게재도 활성화하지 않았다.
- 기존 실구매 검증을 대체하거나 반복하지 않았다. 이번 단계는 동일 PDF 포함과 접근 보호를 확인했으며, 새 운영 구매·메일 발송을 했다고 주장하지 않는다.

## 다음 단계

1. AdSense → 개인 정보 보호 및 메시지 → 유럽 규정에서 K-SPOT 전용 메시지를 작성·게시한다. 기본 영어, 지원되는 사이트 언어 추가, 거부·선택 관리 제공, 개인정보 URL은 `https://www.kspottravel.com/en/privacy-policy`.
2. 계정의 자동 광고를 끄고, 메시지가 실제 게시된 후 CMP published 플래그만 연결한다. 광고 enabled는 false로 유지한다. 동의·거부·철회, 제외 화면에서의 동작을 실제 Google 메시지로 검증한다.
3. 위 설정 및 ads.txt 인식 상태를 확인한 뒤 **검토 요청**을 실행한다. 소유권 확인은 콘텐츠 승인과 다르며 승인 확률을 100%로 보장할 수 없다.

현재 웹 공개 보완본은 유지하고, 다음 작업은 광고 동의와 신청 절차에 한정한다.
