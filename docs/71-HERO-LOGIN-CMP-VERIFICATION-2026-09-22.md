# 비행기 제거 · 로그인 판단 · CMP 검증 / 2026-09-22

## 완료 기준과 판정

- 홈의 5개 언어 직접 진입·새로고침에서 잔존 비행기가 없어야 함: **통과**.
- 챗봇은 공개한 검토 가이드 검색 범위와 일치해야 함: 이전 70번 보고서의 검증 범위 내 **완료**. 범용 AI·실시간 예약·현장 답사 서비스가 아님.
- 로그인은 서비스 기능과 경쟁사 근거를 바탕으로 판단: **현재 필수 로그인 도입하지 않음 권고**.
- 실제 Google CMP 창 표시 → 거부·동의·철회 → AdSense 검토 요청: **미완료**. 로더는 실행되지만 실사이트에 메시지가 표시되지 않음. 검토 요청 미제출, 광고 비활성 유지.

## 비행기 원인과 수정

홈에 움직이는 비행기와 정지 상태 비행기 SVG가 남아 있었다. 움직이는 비행기의 CSS는 표시 상태를 forwards로 유지하고, SVG animateMotion은 별도 타임라인을 사용했다. 새로고침 시 비행기 요소가 visible / opacity 1 상태로 남는 것을 브라우저에서 확인했다. 언어 전환과 직접 로드의 정확한 브라우저 내부 타임라인 차이까지 확정한 것은 아니다.

숨김 처리 대신 홈 flightRoute SVG 전체, moving/resting plane, 비행선·마스크·비행기 전용 CSS와 키프레임을 제거했다. 기존 타이틀·본문 폰트, 사진·폴라로이드·종이·스탬프 구성은 유지했다.

최종 공개 배포에서 en/ko/ja/zh/es 각각 직접 진입 후 reload: 비행기 image, home-flight-path, animateMotion **0개**, 해당 언어 h1 확인. 영어 이미지 3개 정상 로드도 별도 확인했다.

## 로그인 판단

현재 무료 탐색·브라우저 내 저장·My Korea Lens와 단일 PDF 구매에 필수 로그인을 추가할 직접적인 효용은 작다. 저장은 같은 브라우저에 한정되며 기기 간 자동 동기화나 영구 구매 보관함이 아니다.

- [Klook 공식 FAQ](https://www.klook.com/en-SG/faq/category-58-question-900/): 액티비티 예약에 계정 필요. 예약 거래 관리라는 계정의 목적이 분명함.
- [Booking.com Genius](https://www.booking.com/genius.html): 로그인과 회원 혜택·등급·예약 연결. 모든 예약에 필수 로그인이라고 해석하지 않음.

K-SPOT은 여러 기기에서 저장 동기화, 구매 라이브러리, 여행자 기록 제출·수정이 실제 제공될 때 선택형 이메일 로그인을 재평가한다. 지금은 이용 진입 과정과 1인 운영의 계정 복구·개인정보 관리 부담을 늘리지 않는 편이 낫다는 제품 판단이다. 전환율 상승을 실험으로 입증한 결론은 아니다.

## CMP에서 확인한 것

1. AdSense에서 K-SPOT 유럽 규정 메시지 **게시됨**, 영어+31개 언어 확인.
2. 사이트 kspottravel.com 선택, 개인정보 URL https://www.kspottravel.com/en/privacy-policy 확인.
3. Consent / Do not consent / Manage options, 자동 메시지 최적화 꺼짐 확인.
4. 계정 광고 파트너 198개 자동 포함 확인. 계정 전체 설정은 변경하지 않았다.
5. 이전 AdSense 태그만으로는 FC 메시지 로더가 시작되지 않아, 계정 UI의 공식 Privacy & messaging 태그를 사용했다. 광고 차단 메시지는 생성하지 않았다.
6. GoogleCmpBridge에 공식 fundingchoicesmessages.google.com 게시자 로더와 googlefcPresent 표시를 연결했다. AdSenseBridge는 실제 광고 활성화·허용 화면·동의가 모두 충족될 때만 광고 스크립트를 로드한다.
7. 공개 Chrome과 별도 인앱 브라우저에서 CMP script, __tcfapiLocator, googlefcLoaded 확인. googlefcInactive도 존재했고 실제 동의창은 나타나지 않았다. Advertising privacy 버튼 클릭도 메시지를 표시하지 못했다.
8. 공식 테스트 URL의 fc=alwaysshow&fctype=gdpr 사용. 게시 대상·게시자 일치, referrer/CSP 차단 여부 점검. 계정 메시지 편집기에서 보이는 미리보기는 실사이트 동의 검증으로 계산하지 않았다.
9. Google 게시 UI는 반영에 최대 1시간이 걸릴 수 있다고 안내했지만, 지연을 유일한 원인으로 확정하지 않는다. 사이트 미승인이 원인이라고도 확정하지 않는다.

**실제 동의·거부·철회: 미검증. AdSense 검토 요청: 미제출.** Google이 메시지를 표시하지 않은 정확한 이유는 계정/배포 상태의 추가 확인이 필요하다. 광고는 계속 꺼져 있다. 메시지 표시가 확인되기 전까지 이를 완료로 표현하지 않는다.

## 검증·배포

- npm run lint 통과.
- node scripts/check-adsense-preparation.mjs 통과: 게시자/ads.txt·광고 허용 경로·동의 판정 등의 회귀 검사. 이것은 Google 실서비스 동의 UI 검증을 대신하지 않는다.
- Vercel production webpack build 및 TypeScript 통과, 정적 페이지 723개 생성.
- 보호된 배포의 인증 HTTP에서 가이드 h1·게시자 메타데이터 확인 후 운영 도메인에 promote.
- 최종 배포: dpl_FUTYSBY6SHSKGK7BnCT2QdFejcaV
- URL: https://k-spot-travel-v2-ccggl9o9l-somins-projects-d79c4fb5.vercel.app
- 운영: https://www.kspottravel.com/en
- 로그: /tmp/kspot-cmp-loader-deploy.log, /tmp/kspot-cmp-loader-promote.log
- 이전 비행기 제거 HTML 증거: tmp/no-flight-qa-20260922/stage.json

## 다음 순서

Google 메시지 표시 상태 해결 → 실제 거부·동의·철회 UI와 사이트 광고 차단 조건 확인 → AdSense 사이트 상세에서 검토 요청 → 요청됨 상태 확인. 같은 콘텐츠·디자인을 다시 개편할 단계가 아니다.

## 공식 근거

- [Google 테스트 매개변수 및 API](https://developers.google.com/funding-choices/fc-api-docs)
- [CMP 메시지가 표시되지 않을 때](https://support.google.com/adsense/answer/14660912?hl=en)
- [독립 태그로 유럽 규정 메시지를 배포하는 Google 안내](https://support.google.com/adsense/answer/14325056?hl=en): AFS 대상 안내에서 이 태그의 유럽 규정 메시지 배포 기능을 확인. K-SPOT이 AFS 사이트라는 의미가 아님.
- [계정 태그 가져오기](https://support.google.com/adsense/answer/11575177?hl=en)
