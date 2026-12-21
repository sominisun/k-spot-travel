# Gate 4 - Paid Edition Content Sign-off

> 판정: 완료  
> 검수일: 2026-09-09  
> 범위: 콘텐츠와 로컬 상품 프로토타입, 프로덕션 미배포

## 1. 완료 기준

`Old Seoul on Screen`의 무료 공개 페이지와 현장용 10쪽 유료 PDF가 같은 콘텐츠 정본을 사용하고, 실제 장소·이동·운영 정보·대체안·출처·환불 문구를 검증할 수 있어야 한다.

## 2. 단일 콘텐츠 정본

- 데이터: `src/data/old-seoul-edition.json`
- 무료 페이지: `/[locale]/editions/old-seoul-on-screen`
- PDF 빌더: `scripts/build-old-seoul-edition.py`
- 최종 PDF: `output/pdf/old-seoul-on-screen-trip-edition-v1.0.pdf`
- 공개 샘플: 실제 PDF의 1쪽과 3쪽 렌더 이미지

무료 페이지와 PDF에 각각 원고를 복사하지 않았다. 상품명, 가격, 버전, 확인일, 환불 기준, 4개 핵심 장소, 주소, 운영 정보, Plan B와 출처는 JSON 한 곳에서 관리한다.

## 3. 확정 동선

| 시간 | Act | 장소 | 연결 구분 |
|---|---|---|---|
| 09:00 | Opening in old Seoul | Deoksugung Palace and Stonewall Walkway | Editor's pairing |
| 10:50 | The city between eras | Bukchon public street cluster | Screen confirmed / working place |
| 13:00 | A Korean table | Gwangjang Market Food Street | Screen confirmed / working place |
| 14:35 | Evening after the scene | Sewoon Arcade and Cheonggyecheon | Screen confirmed / working place |

서쪽 City Hall에서 시작해 동쪽 Anguk·Jongno·Euljiro로 이동하며 되돌아가지 않는다. 총 이동은 약 75분, 도보는 약 5km로 편집했다. 각 시간은 실시간 길찾기가 아닌 이동·출구·대기 버퍼가 포함된 편집 기준임을 PDF에 명시했다.

## 4. 검증한 핵심 사실

- Deoksugung Palace: 09:00-21:00, 마지막 입장 20:00, 월요일 휴관, 일반 성인 1,000원
- Deoksugung Stonewall Walkway: 24시간 공개 동선
- Bukchon red zone: 17:00-다음 날 10:00 관광객 출입 제한, 2025-03-01 과태료 시행
- Bukchon: 일요일 골목 휴식일, 주거지 예절과 대체 동선 반영
- True Beauty: VISITKOREA가 Bukchon 일대와 Yunboseon-gil 시작점을 촬영 연결로 소개
- Gwangjang Market: 일반 시장 09:00-18:00, 일요일 휴무; 먹거리장터 09:00-23:00, 연중 운영 표기
- Street Food: 공식 관광 가이드가 시장 내 국수 가게의 Netflix 출연을 확인
- Vincenzo: VISITKOREA가 Sewoon Arcade를 Geumga Plaza 촬영 장소로 확인
- Gwangjang-Sewoon: 공식 가이드 기준 Cheonggyecheon을 따라 약 10분 도보

운영 정보는 2026-09-09 기준이며, 여행 당일 공식 링크 재확인을 요구한다.

## 5. PDF QA 결과

- 정확히 10쪽
- A4, 모바일 확대 열람과 출력 모두 가능한 단일 열 중심 구조
- 한국어 장소명과 주소의 글꼴 깨짐 없음
- 모든 페이지에 Edition 버전·확인일·페이지 번호 표시
- 4개 핵심 장소 모두 Naver Map QR과 Plan B 포함
- 주소 카드에 Naver·Google QR 8개 포함
- 원문 페이지를 단순 인쇄하지 않고 현장 사용 순서로 별도 편집
- Poppler로 10쪽 PNG 렌더 후 전체 콘택트시트와 4·6·10쪽 원본 확인
- 잘린 텍스트, 요소 중첩, 검은 사각형, 빈 페이지 없음

## 6. Creem 상품 정본

**Product name**  
`K-SPOT Trip Edition 01 - Old Seoul on Screen`

**Price**  
`$4.90 one-time`

**Short description**  
`A 10-page, editor-curated field edition for one screen-inspired day through Deoksugung, Bukchon, Gwangjang Market and Sewoon Arcade, with timed transfers, Korean address cards, map QR codes and five fallback versions.`

**Delivery**  
`Instant PDF download after checkout. No account required.`

**Refund**  
`Full refund within 14 days of purchase if the PDF has not been downloaded or delivered. Contact hello@kspottravel.com with the order email.`

무료 상품 페이지와 요금 페이지는 위 상품명·가격·환불 조건을 사용한다. Creem 대시보드의 실제 상품 수정과 테스트 결제·파일 전달은 Gate 5에서 실행한다.

## 7. 검수 결과

- `npm run build`: 성공, 647개 정적 페이지 생성
- 영어·한국어·일본어·중국어·스페인어 Edition URL 정적 생성
- 1440px 데스크톱 첫 화면 확인
- 390 x 844 모바일: 가로 넘침 없음
- 공개 PDF 샘플 이미지 2개 정상 로드
- PDF 페이지 수·메타데이터·텍스트 추출 확인

## 8. 결정

Gate 4 완료 조건을 충족했다. 프로덕션 배포, Creem 실상품 수정, 테스트 결제와 구매 후 파일 전달은 수행하지 않았다.

다음 단계는 `Gate 5 - Local Implementation`이다.
