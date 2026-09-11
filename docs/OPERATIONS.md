# K-SPOT 운영 매뉴얼 (1인 운영자용)

사이트는 "데이터 파일 + 환경변수"로만 운영됩니다. 관리자 페이지는 없고, 필요하지도 않습니다.

## 1. 메시지가 나에게 오는 길 (인박스 구조)

사용자 접점 4곳이 전부 같은 곳으로 모입니다:

```
챗봇 질문(답변 실패/👎만) ─┐
문의 폼 (/contact)        ├─→ ① Discord 웹훅(폰 알림) ② 내 이메일(Resend) ③ .chatlog/*.jsonl(로컬 백업)
뉴스레터 가입             ─┘
정보 제보 링크 ──────────→ 문의 폼과 동일
```

⚠️ **Vercel(서버리스)에서는 ③이 임시 저장이라, ① 또는 ②를 켜기 전까지 메시지가 유실될 수 있습니다. 도메인보다 먼저 하세요.**

- **① Discord 웹훅 (5분, 무료)**: Discord 서버 생성 → 채널(#inbox) → 채널 설정 → 연동 → 웹훅 만들기 → URL 복사 → Vercel 환경변수 `DISCORD_WEBHOOK_URL`.
- **② 이메일 연동 (10분, 무료)**: resend.com 가입(구글 로그인 가능) → API Keys에서 키 발급 → Vercel에 `RESEND_API_KEY` + `CONTACT_FORWARD_EMAIL=<Resend 가입에 쓴 내 이메일>`. 도메인 인증 전에는 발신자가 `onboarding@resend.dev`이고 **수신은 내 계정 이메일로만** 가능(문의 수신 용도로는 충분). 도메인 인증 후 `RESEND_FROM`을 내 도메인 주소로 교체하면 고객에게 보내는 PDF 메일도 활성화.

## 2. 환경변수 총람 (Vercel → Settings → Environment Variables)

| 변수 | 발급처 | 켜지는 기능 |
|---|---|---|
| `DISCORD_WEBHOOK_URL` | Discord 채널 연동 | 문의·챗봇·뉴스레터 실시간 알림 |
| `RESEND_API_KEY` | resend.com | 문의 이메일 포워딩 + 루트패스 PDF 이메일 발송(플래너에 이메일 입력란 자동 표시) |
| `CONTACT_FORWARD_EMAIL` | 내 이메일 | 문의·가입 알림 수신 주소 |
| `RESEND_AUDIENCE_ID` | Resend → Audiences | 뉴스레터 가입자가 자동으로 발송 리스트에 적재 |
| `CREEM_API_KEY` | Creem Developers → API Keys | 서버에서 결제 세션 생성·완료 상태 확인 |
| `CREEM_EDITION_PRODUCT_ID` | Creem Products → Trip Edition → Copy ID | 결제 상품과 전달 PDF를 일치시킴 |
| `CREEM_TEST_MODE` | `1`이면 샌드박스 API 사용 | 테스트 결제 검증용 (라이브 전환 시 비우기) |
| `EDITION_ACCESS_SECRET` | 40자 이상 임의 문자열 | 결제 확인 후 PDF 다운로드 링크 서명 |
| `NEXT_PUBLIC_CHECKOUT_PASS_URL` | Creem 정적 결제 링크 | API 방식이 없을 때만 사용하는 임시 호환 경로 |
| `ANTHROPIC_API_KEY` | console.anthropic.com | 챗봇이 FAQ 밖 질문도 5개 언어로 즉답 |
| `NEXT_PUBLIC_AFF_*` (Klook 등 6종) | 각 제휴 대시보드 | 제휴 링크에 트래킹 자동 부착 |
| `NEXT_PUBLIC_ADSENSE_*` | AdSense 승인 후 | 광고 슬롯 표시 |

넣고 나면 **Deployments → 최신 → Redeploy** 한 번 (또는 `npx vercel --prod --yes`).

## 3. Creem 결제 연결 (단계별)

1. Creem 테스트 모드에서 `K-SPOT Trip Edition 01 - Old Seoul on Screen` 상품 하나를 만든다.
2. 가격은 `$4.90`, 과금은 `one-time`, 설명과 환불 문구는 `docs/15-GATE-4-PAID-EDITION-SIGNOFF.md`의 상품 정본을 사용한다.
3. Products에서 상품 ID(`prod_...`)를 복사해 `CREEM_EDITION_PRODUCT_ID`에 넣는다.
4. Developers → API Keys에서 테스트 키를 발급해 `CREEM_API_KEY`에 넣고 `CREEM_TEST_MODE=1`을 설정한다.
5. `EDITION_ACCESS_SECRET`에는 한 번 생성한 40자 이상 랜덤 문자열을 넣고 이후 유지한다.
6. 로컬에서는 환경변수가 비어 있을 때 개발 전용 모의 결제로 성공 페이지와 PDF 전달을 확인할 수 있다. 운영 빌드에서는 모의 결제가 비활성화된다.
7. 테스트 결제 후 `/[locale]/editions/old-seoul-on-screen/success`에서 결제 상태와 상품 ID가 일치해야 다운로드 버튼이 나타나는지 확인한다.
8. 테스트가 끝나면 라이브 상품 ID와 라이브 API 키로 바꾸고 `CREEM_TEST_MODE`를 비운다. 이 교체는 Gate 6 승인 후 진행한다.

구매 흐름: 사이트가 Creem 결제 세션 생성 → Creem 결제 → 성공 URL 복귀 → 서버가 checkout ID로 완료 상태와 상품 ID 재검증 → 장기 서명 다운로드 링크 발급 → 비공개 PDF 전달. 로그인과 데이터베이스는 사용하지 않는다.

## 4. 주간 루틴 (합계 약 2.5~3시간)

| 주기 | 일 | 시간 | 참고 |
|---|---|---|---|
| 주 1 | 신작 1편 추가 + 드롭 1편 | 60~90분 | `docs/ADDING-A-SHOW.md` 체크리스트 |
| 주 1 | 인박스 → FAQ 반영 | 15분 | 반복 질문을 `src/data/faq.ts`에 추가 → 챗봇이 다음부터 즉답 |
| 주 1 | 뉴스레터 발행 | 20분 | Resend에서 드롭 본문 재사용 |
| 주 2~3 | Discord 순회 | 20분 | |
| 월 1 | Fan Frame 선정, 제휴 대시보드 확인 | 35분 | |
| 분기 1 | 콘텐츠 재검증 → `SITE.lastVerified` 갱신 | 2시간 | |

## 5. 배포

```
git add -A && git commit -m "..." && git push   # 기록
npx vercel --prod --yes                          # 배포 (E:\k-spot-travel-v2에서)
```
Vercel 대시보드에서 Git 연동(vercel.link/git)을 걸어두면 push만으로 자동 배포됩니다 — 권장.
