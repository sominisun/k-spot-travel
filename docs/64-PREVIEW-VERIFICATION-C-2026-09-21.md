# 5단계 — 프리뷰 검증 C와 출시 판단

2026-09-21. 현재 룩과 애플리케이션 소스를 유지하고, 검증 B의 수정본을 실제 Vercel Preview에 배포했다.

## 2026-09-21 20:31 운영 키 재검증 — 최신 상태

- 사용자가 Production 환경의 `CREEM_API_KEY`를 저장한 뒤, 동일한 소스 명세 348개 파일을 확인하고 `--prod --skip-domain`으로 새 대기 배포를 만들었다. 배포 ID `dpl_3LMG1VDA55W95apHoHbyWbbnHrVv`, Ready.
- 새 배포의 checkout API에 실제 POST 요청을 실행했다. **HTTP 200**, `ok: true`, `mode: creem`, `testMode: false`와 Creem 운영 checkout URL을 받았다. 기존 503 실패는 해소됐다. 이는 상품 조회와 운영 checkout 생성 성공이며, 결제 완료·거래 조회 권한·PDF 전달 성공까지 의미하지 않는다.
- 생성된 checkout은 미결제 상태다. 실제 금액 청구는 실행하지 않았다. 비밀키 원문은 출력하거나 문서에 저장하지 않았다. Preview 테스트 설정은 변경하지 않았다.
- 운영 도메인 `www.kspottravel.com`은 기존 `dpl_CFpraiJRhYTr96aE2rHt9xRr5xEf`를 유지한다. 새 운영 대기 배포의 결제 복귀 주소는 코드상 운영 도메인을 사용하므로, 운영 반영 전에 이 결제창에서 결제를 완료하면 안 된다.
- **판정: 운영 키의 상품 조회·결제창 생성 통과. 전체 출시 완료는 아직 아니다.** 문의 도메인 수신·전달은 확인했지만 최종 받은편지함 확인은 별도이며, 운영 반영 후 실제 구매→복귀→다운로드→동의 상태의 표준 `purchase` 확인이 남아 있다. 6단계는 기록 기준만 준비됐다.
- 근거: `tmp/verification-c/key-recheck-inspect.log`, `key-recheck-checkout.headers`, `key-recheck-checkout.json`, `key-recheck-domain.log`. 공개 문서에는 checkout URL을 게시하지 않는다.

## 이전 확인 — 운영 키 교체 전 이력

- 사용자 발송 승인 후 오전 08:27:51, `hello@kspottravel.com`으로 승인된 제목·본문의 테스트 메일 **1건**을 발송했다.
- Cloudflare Activity log에서 동일 제목·Message-ID의 `Forwarded`, **08:28:03 KST**, SPF/DKIM/ARC pass를 확인했다. 실제 도메인 수신·전달 경로는 실행됐다.
- Gmail에는 발신 원본만 확인됐다. 같은 Gmail 계정에서 보내고 그 계정으로 다시 전달하는 테스트이므로 받은편지함 도착과는 구분한다. 별도 발신 계정의 추가 수신 확인 또는 전달 기록 기준 마감 여부를 사용자에게 요청했다. [Cloudflare의 테스트 안내](https://developers.cloudflare.com/email-service/get-started/route-emails/)도 목적지와 다른 계정에서 테스트하도록 안내한다.
- 기존 소스 명세 348개 파일이 모두 일치하는 복사본을 `--prod --skip-domain`으로 **도메인 승격 없는 운영 대기 배포**했다. ID `dpl_3YfUdTnUC6HpMVq3n1ZLiAsrN3Qk`, Ready. 운영 환경 변수를 실제 실행해 확인하기 위한 배포이며 승인된 공개 전환이 아니다.
- 대기 배포에서 checkout API가 **503 / checkout-unavailable**을 반환했다. 서버 로그의 실패 지점은 `Edition product could not be checked`이다. 따라서 기존 운영 키의 정상 작동을 판정하지 못한 정도를 넘어, 현재 설정으로 상품 조회가 실패하는 것이 확인됐다.
- Creem의 K-SPOT Travel 운영 키 목록에는 2026-07-19 생성 키 하나가 있고 권한은 `licenses:read`, `licenses:write`뿐이었다. Vercel Production 키도 7월 19일 등록이다. 비밀키 원문은 대조하지 않았지만, 표시된 운영 키는 새 흐름의 상품 조회·checkout·transaction 권한을 충족하지 않는다. 서버 로그만으로 제공자의 정확한 HTTP 오류 코드를 단정하지 않는다.
- 별도 키 `K-SPOT Trip Edition Production` 생성 **초안**에 `checkouts:read`, `checkouts:write`, `products:read`, `transactions:read`만 선택했다. 아직 생성하지 않았다. 기존 라이선스 키는 보존한다.
- Vercel의 기존 `CREEM_API_KEY` **Production** 편집 화면을 열어 두었다. 비밀키 교체 입력·저장은 사용자에게 인계했다. Preview는 변경하지 않았다.
- `www.kspottravel.com`의 배포 ID는 작업 전후 `dpl_CFpraiJRhYTr96aE2rHt9xRr5xEf`로 동일하다. 대기 배포에는 Vercel 자동 팀 주소 alias가 생겼으므로 '어떤 주소에도 배포되지 않았다'고 표현하지 않는다. 구매·실금액 청구는 실행하지 않았다.
- 근거: `tmp/verification-c/operational-closeout-status.json`, `live-staged-inspect.log`, `live-checkout-errors.jsonl`, `domain-before-live-check.log`, `domain-after-live-check.log`.

**당시 결론: Preview 테스트 흐름 통과 / 메일 도메인 수신·전달 성공(받은편지함 확인 별도) / 운영 checkout 실패 / 출시 보류.** 운영 키 재검증 결과는 문서 상단을 따른다. 아래 기록은 추가 확인 전의 Preview 검증과 설정 이력이다.

## 판정

**검사한 프리뷰 구매·복귀·다운로드·분석 흐름은 통과. 운영 판매 출시 승인은 보류한다.**

문의 메일 실제 수신, 기존 Production 결제 키와 신규 live 상품의 동작, 운영 구매 후 전달·표준 purchase 수신은 아직 증거가 없다. 이 세 가지를 테스트 환경 성공으로 대체하지 않는다. 운영 도메인에는 배포하지 않았다.

## 배포 기준과 범위

- Preview: https://k-spot-travel-v2-r62hqvill-somins-projects-d79c4fb5.vercel.app/ko/editions/old-seoul-on-screen
- Deployment: `dpl_dbxQd6XTsTNQqToduVr3HczfzhPN`, Ready.
- Vercel 인증 보호와 `noindex` 유지. 계정 로그인이 필요한 프리뷰이며 일반 방문자용 공개 주소가 아니다.
- 작업 폴더의 현재 소스를 `/tmp/kspot-preview-c-20260921`에 선별 복사해 업로드했다. 배포 소스 348개 파일의 SHA-256은 `tmp/verification-c/source-manifest.json`에 기록했다.
- 환경 파일, 대화 기록, Git 정보, `._*`, 로컬 캐시를 제외했다. 상품 PDF 한 개만 서버 번들에 포함했다.
- `npm run build -- --webpack` 원격 빌드 성공. 현재 작업 폴더에는 이전 작업의 미커밋 변경이 있으므로 기존 Git HEAD를 이번 배포 소스와 동일하다고 표현하면 안 된다.
- 이번 수정은 외부 상품·환경 설정과 이 기록이다. 디자인·콘텐츠·애플리케이션 코드는 변경하지 않았다.

## 실행 검증

| 확인 항목 | 실제 결과 |
|---|---|
| 5개 언어 주요 화면 | 홈·탐색·제주 상세·My Korea Lens·상품·문의·미결제 성공 주소, 총 35개 HTTP 200; 언어 및 main/h1 각 1개, Preview noindex 확인 |
| Checkout 생성 | Preview 서버에서 Creem test checkout 생성; 반환 주소가 같은 Preview 호스트와 `/ko/…/success`를 유지 |
| 테스트 결제 | 브라우저에서 테스트 카드로 1건 완료. Creem API가 `test / completed`, 주문 `paid`, USD 490 cents를 확인. 실금액 청구 없음 |
| 결제 복귀 | 한국어 성공 화면과 다운로드 버튼, 테스트 주문 번호 표시 |
| 실제 파일 | 브라우저 다운로드 파일 3,010,929 bytes, 원본과 SHA-256 일치 |
| 새로고침·재다운로드 | 같은 주문으로 새로고침 후 다시 PDF 저장 성공 |
| 분석 동의 철회 | 모두 거부 후에도 세 번째 PDF 다운로드 성공. DebugView에서 테스트 다운로드 집계가 기존 2건으로 유지되는 것을 관찰 |
| 구매 중복 | 새로고침·재다운로드 후 테스트 구매 집계 1건 유지 |
| 미구매 접근 | 토큰 없음/잘못된 토큰 403; 미결제 checkout으로 성공 주소 진입해도 다운로드 링크 없음 |
| 파일 직접 접근 | `/output/pdf/old-seoul-on-screen-trip-edition-v1.2.pdf` 404 |

PDF SHA-256: `384206ebdd92a2125ee930a83fb5706e4adf938c98eeb6f95d90bbe0b1133047`.

테스트 주문: `ord_6h5dycG7H1F8zBpuOeycdS`; checkout: `ch_4r5g9FJYn2guqfkUJXlN01`. 별도 API 반환 주소 검사용 pending checkout 한 건은 결제하지 않았다.

GA4 속성 553055182의 실제 DebugView에서 확인:

- `trip_edition_test_checkout_started` 1건
- `trip_edition_test_purchased` 1건
- `trip_edition_test_downloaded` 2건: 동의 상태의 최초·재다운로드 각 1회
- 구매 `value` 4.45: 총액 4.90에서 세금 0.45를 제외한 값
- `page_location`에 Preview 성공 주소와 `ga_debug`, `product_id`가 남고, `checkout_id`, `order_id`, `customer_id`, `signature`는 제거됨

이는 테스트 전용 이벤트의 실제 수신 증거다. 운영 매출용 표준 `purchase`를 이번 테스트에서 발생시켰다고 주장하지 않는다.

실행 산출물은 `tmp/verification-c/preview-audit.json`, `security-results.json`, `completed-checkout.json`, `pdf-downloads.json`, 빌드·배포 로그에 있다. 접근 토큰·비밀키는 이 문서에 기록하지 않았다.

모바일 크기 변경 호출은 브라우저에 반영되지 않아 측정 너비가 1265px였다. 이번 결과를 375px 모바일/실제 아이폰 검수로 표기하지 않는다. 임시 크기 설정은 해제했다. 검증 B의 모바일 표본 결과와 과거 사용자의 아이폰 확인을 이번 배포의 실기기 검증으로 확대 해석하지 않는다.

## 운영 상품·환경 설정에서 완료한 변경

Creem live 상품을 실제 생성했다. 초안 상태가 아니다.

- SKU: `prod_4DrmdLG8tmzVdBXMyH97bq`
- 이름: K-SPOT Trip Edition 01 - Old Seoul on Screen
- 상태: Active. 직접 상품 결제 링크는 결제 가능 상태이므로 일반 공개 전 운영 확인이 필요하다. 사이트 CTA에 직접 링크를 새로 게시하지 않았다.
- USD 4.90 일회성, 세금 포함, Digital goods or service
- 영문 10쪽, 온라인 근거 확인/현장 미답사, 실시간 길찾기는 인터넷 필요, 교통·식사·입장·예약 불포함을 설명에 명시
- Creem File download에 `old-seoul-on-screen-trip-edition-v1.2.pdf`를 첨부. 저장 후 편집 화면을 다시 열어 파일·가격·조건 유지 확인
- 기본 Return URL은 비워 두었다. 직접 결제가 아직 새 성공 화면이 배포되지 않은 운영 사이트로 돌아가는 것을 방지한다. 사이트 API로 생성하는 checkout은 코드가 환경별 반환 URL을 명시한다.
- 자동 장바구니 복구 이메일·자동 제휴 등록 꺼짐. 구형 Route Pass/Insider 상품은 변경하지 않았다.

Vercel Production에 추가:

- `CREEM_EDITION_PRODUCT_ID`: 위 live SKU, Config. 다시 내려받아 일치 확인.
- `EDITION_ACCESS_SECRET`: 새 무작위 48바이트 서명키, Secret. 값은 출력·문서화하지 않음.
- Production의 `CREEM_TEST_MODE`는 없음(코드 기본 live). Preview 테스트 환경 변수는 유지.
- 기존 Production `CREEM_API_KEY`는 존재하지만 비공개 값이며, 새 live SKU에 대한 API 작동은 미검증. 기존 키를 교체하거나 임의로 회전하지 않았다.

환경 변수 저장은 이미 실행 중인 운영 배포에 소급 적용되지 않는다. 새 코드·PDF·변수가 함께 적용된 운영 배포와 실제 결제 확인 전에는 웹 운영 연결 완료로 판정하지 않는다. Creem 파일 전달 설정도 실제 live 구매자의 다운로드까지 검증한 것은 아니다.

## 문의 수신

검증 B에서 확인한 Cloudflare 전달 규칙 활성은 실제 받은편지함 도착 증거가 아니다. 이번에도 새 테스트 메일 발송 승인을 요청했으나 작업 시점에 답변이 없어서 발송하지 않았다.

승인 요청 내용: `hello@kspottravel.com`으로 제목 `[K-SPOT] 문의 수신 테스트 2026-09-21`, 본문 `문의 수신 경로 확인용 테스트입니다. 회신은 필요하지 않습니다.` 한 건.

문의 폼의 Resend/Discord 전달은 별도 경로다. Preview에는 이 운영 전달 설정을 복제하지 않았고, 이메일 경로 확인만으로 폼 수신까지 완료라고 판정하지 않는다. Gmail 커넥터 인증도 현재 실패하므로 브라우저 받은편지함 또는 재연결로 수신 근거를 확인해야 한다.

## 공개 판단에 필요한 잔여 작업

1. 승인된 문의 테스트 1건을 발송하고 받은편지함의 실제 수신을 확인한다. 폼도 운영 제공 범위에 포함한다면 폼 경로의 수신은 별도로 확인한다.
2. 기존 운영 API 키가 새 SKU에 접근 가능한지 확인하고, 검증된 소스·PDF·변수로 운영 적용 대상을 고정한다. 변경분을 검토 가능한 커밋으로 정리할 때 이 배포의 파일 명세와 비교한다.
3. 운영 적용 시 사용자가 직접 승인한 실제 구매에서 운영 복귀→PDF→재다운로드→동의 시 표준 `purchase`를 확인한다. 실제 금액 결제를 임의 실행하지 않는다.
4. 위 증거가 확보되면 출시 판정을 갱신한다. 초기 전체 콘텐츠/디자인 검사를 처음부터 반복하지 않고 운영 차이와 변경 구간만 검사한다.

이번 C의 확정 범위는 **인증된 Preview의 테스트 구매 흐름 통과 및 live 상품·서명키 준비**다. 문의 수신과 운영 구매 증거가 남아 있어 전체 출시 완료 기준은 아직 충족하지 않았다.
