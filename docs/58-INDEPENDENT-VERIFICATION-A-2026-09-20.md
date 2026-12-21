# 전체 검증 A 독립 재검수 — BLOCKED

2026-09-20. 별도 `gpt-6-astra` 검수 에이전트가 54번의 P0/P1/P2 완료 조건을 적용했다. 57번의 기존 지적사항 수정과 전체 검증 A 통과는 별개다. **독립 판정은 BLOCKED이며 1단계 완료·2단계 진행 근거로 57번의 통과 문구를 사용할 수 없다.** 제품 코드는 변경하지 않았다. 부모 검수자는 이 결과를 받아 57번 상단에 통과 판단 철회와 본 문서 링크를 추가했다.

## 검수 방법과 범위

54·56·57번을 읽고 이전 통과 결과를 전제하지 않았다. `npx tsx -e`로 실제 `KOREA_LENSES`와 `localizeKoreaLens`를 실행하여 최종 병합 결과를 출력했다. JSON 존재 여부만 검사하지 않고 영어와 ko/ja/zh/es의 의미를 대조했다. `localizeBasicLens`가 기존 4편을 다시 덮는 것도 반영했다.

- 공개 20편의 선택 promise/cue/choiceNote, operationalFacts, realityChecks를 언어별로 비교했다. 총 80개 비영어 레코드의 위험 필드 검토이며 모든 문장의 원어민 감수가 아니다.
- 대표 3편, 확장 9편, 신규 4편의 양쪽 tripCuts를 모두 출력하여 대조했다. 기존 빈센조·겨울연가·무빙·파친코 4편은 병합된 이동·귀환·시간·비용을 표본 대조했다. 큰 출력 일부가 잘린 기존 4편은 전 문장 대조 완료로 집계하지 않는다.
- `basic-guide-reviewed.ts`, `reviewed-corrections.json`, `edition-purchase-copy.ts`, `home-intro-copy.ts`, `place-names.ts`, 상품 페이지/상품 JSON을 교차 확인했다. 전체 장문 experiences/moments/SEO는 전수 의미 승인 대상이 아니었다.
- 장소 용어표가 최종 `places[].name`을 통일해도 자유 본문·선택·일정 제목까지 자동 통일하지는 않는다. 아래 성수→성북동 오류가 그 차이를 입증한다.
- 근거는 채택된 현행 원고와 언어 간 일치다. 운영기관의 최신 외부 정보, 현장, 실결제, PDF 전 페이지, GA4를 새로 확인한 보고서가 아니다.

검토 20편: `when-life-gives-you-tangerines`, `culinary-class-wars`, `squid-game`, `kpop-demon-hunters`, `queen-of-tears`, `lovely-runner`, `welcome-to-samdal-ri`, `our-blues`, `goblin`, `itaewon-class`, `hometown-cha-cha-cha`, `twenty-five-twenty-one`, `kingdom`, `hotel-del-luna`, `fight-for-my-way`, `bon-appetit-your-majesty`, `vincenzo`, `winter-sonata`, `moving`, `pachinko`.

## 차단 항목

행 번호는 본 검수 시점 파일 기준이다. 여기의 P0/P1은 54번 분류이며 보안 취약점 등급이 아니다.

| ID / 등급 | 위치·원문 | 현재 결과·영향 | 완료 조건 |
|---|---|---|---|
| IA-01 / P0 장소 | `korea-lenses.json:4274,4282`, ja `squid-game`, transit-seoul. 영어 `STATION · PARK · SEONGSU`, `Seoul Forest Station → Seoul Forest → Seongsu` | `駅・公園・城北洞`, `ソウル森駅 → ソウル森 → 城北洞`. 성수를 성북동으로 바꾼다. 실제 일정 마지막은 `ソンス`여서 같은 화면에서도 목적지가 다르다. | 선택·요약·일정·저장명·지도 안내에서 동일 성수 목적지를 유지. |
| IA-02 / P0 근거 수준 | `korea-lenses.json:5428`, ja `welcome-to-samdal-ri`, 신창해안 13화. 영어 `Confirmed by Visit Jeju` (`korea-lens-expanded.ts:527`) | `訪問済み：済州によって確認済み`. 관광 정보원 Visit Jeju를 방문 완료로 바꾼다. 화면의 현장 미확인 표시와도 충돌한다. | 기관명과 출처 확인을 표현하고 현장 방문 완료 의미 제거. |
| IA-03 / P0 시간·금액 / P1 행동 | `korea-lenses.json:3622,6928,7294,10600,10966`. `hotel-del-luna` history-inside 마지막 note, `bon-appetit-your-majesty` paju-garden 마지막 note. 영어 `The on-site allowance excludes the journey from your accommodation or station` / `does not include travel from Seoul` (`korea-lens-value-expansion.ts:37,56`) | 델루나 ja `現地での手当…`, zh `现场津贴…`; 폭군 ko `현장 수당…`, ja `現地手当にはソウルからの交通費…`, zh `现场津贴不包括从首尔的交通费用…`. 현지 체류시간을 수당·교통비 지원으로 바꾼다. 57번에서 같은 오류를 해결했다고 했으나 tripCuts에 남았다. | 선택 cue뿐 아니라 양쪽 일정·방문 결정을 포함해 시간 범위로 표현. 금전 지원처럼 읽히지 않아야 함. |
| IA-04 / P0 날짜 | `korea-lenses.json:2607`, ko `hometown-cha-cha-cha`, market-neighbors 첫 note. 영어 `Arrive on a date ending in 1 or 6` (`korea-lens-expanded.ts:833`) | `실제 시장이 열려 있는 1일이나 6일에 도착하세요.` 끝자리 조건을 월 1일/6일로 축소한다. 같은 페이지 운영 정보의 11·16·21·26일과 다르다. | 일정도 매월 여섯 장날 또는 끝자리 1/6이라고 명시. |
| IA-05 / P1 예약 행동 | `korea-lenses.json:7726`, zh `culinary-class-wars`, chef-table-seoul choiceNote. 영어 `Choose this only after a live booking confirms the table, menu and terms` (`korea-lens.ts:673`) | `仅在现场预订确认桌位、菜单和条款后选择此项。` 실시간 확인된 예약을 현장 예약으로 바꾼다. ko/ja/zh realityChecks의 live check도 `현장 확인`/`現地確認`/`现场检查`로 번역된다(512/4184/7856행). | 출발 전 현재 예약 채널에서 예약/메뉴/조건을 확인하는 행동과 현장 답사를 구분. |
| IA-06 / P1 이동 | `korea-lenses.json:467`, ko `culinary-class-wars`, market-seoul 마지막 note. 영어 `Continue the day outside the market` (`korea-lens.ts:789`) | `시장에서 하루를 계속 보내세요.` 시장 밖으로 이동하라는 다음 행동을 시장에 계속 머무르기로 뒤집는다. | 시장 밖에서 하루를 이어간다는 의미로 복구. |
| IA-07 / P0 촬영지·목적지 | `old-seoul-edition.json:183,187,189,648`. 상품 네 번째 장소는 Sewoon Arcade를 금가프라자로 확정하며 주소 `159 Cheonggyecheon-ro`, `세운상가입구`, 하천 북쪽 건물이라고 설명 | 현행 `basic-guide-reviewed.ts:16–19,43`은 금가프라자가 별도 세운청계상가 `160 Cheonggyecheon-ro`라고 구분한다. 같은 사이트의 상품 지도/본문이 정정한 장소와 다른 건물로 안내한다. 영어 기준 자체의 충돌이며 모든 언어 상품 화면에 전파된다. | 채택 근거에 따라 정확한 건물·주소·사진·지도·이동을 통일. 단순 영문명 치환만으로 해결하지 말 것. 판매 PDF/미리보기도 동일 자료를 사용한다면 따로 점검 필요. |
| IA-08 / P1 무료 동선 미번역 | `src/app/[locale]/editions/old-seoul-on-screen/page.tsx:87–100,229–230` | 번역된 `무료 하루 동선 보기` 진입 뒤 출발점·지도 행동·상황별 대안이 영어로만 제공된다. ja 실제 `LATE START` 클릭 후 `Skip 01 Palace`, `Start 02 Anguk 11:00`, `Rejoin 03 Market 13:00`와 네이버 행동 안내가 영어다. | 54번의 핵심 다음 행동은 ko/ja/zh/es로 제공. PDF/이미지 영어 제공 고지를 무료 웹 행동 번역의 대체로 계산하지 말 것. |

## 추가로 확인한 보완 항목

차단 항목을 고칠 때 같은 필드 종류의 재검토가 필요하다. 다음은 단순 어색한 문체를 넘어 원래 의미를 바꾸는 표본이다.

- `korea-lenses.json:3050`, ko 킹덤: `production closures` → `공장 휴관`. 촬영으로 인한 세트장 출입 제한을 공장 휴관으로 바꾼다. 수정된 세트장 제목만으로 note까지 해결됐다고 볼 수 없다. P1.
- `korea-lenses.json:2437`, ko 이태원 클라쓰: N서울타워의 `Not claimed; used only as route orientation` → `저작권 주장 없음; 경로 안내용으로만 사용`. 촬영 장면 근거의 한계를 저작권 문제로 바꾼다. P0 근거 수준.
- `korea-lenses.json:4547`, ja 케이팝 데몬 헌터스: `early Bukchon` → `早朝の北村`. 같은 화면 특별관리구역 10:00 이전 출입 금지와 혼선을 일으킨다. 시간표를 기준으로 10시 이후 방문을 명시해야 한다. P0/P1.
- `korea-lenses.json:12469,13867`, es 선재 업고 튀어 everyday-summer 및 스물다섯 스물하나 whole-youth: `LATE MORNING` → `TARDE TEMPRANO`로 오전이 이른 오후가 된다. P0 시간.
- 기존 4편 `localizeBasicLens`의 공통 realityChecks 치환은 무빙/파친코의 `Specific evidence and unresolved locations are distinguished above` 및 `Official base fares; editorial transfer and food allowances; actual date required`를 일반적인 공식 자료/시간 안내로 축약한다. 상세 예산·미확인 장소 안내가 다른 구역에 있어 이 항목만으로 새 독립 차단이라고 판정하지 않았지만, 문자열 메타데이터 state 동일성이 설명 범위의 동일성을 증명하지 않는 사례다.

## 영어 상품 자료 고지에 대한 독립 판단

PDF와 샘플 이미지가 영어라는 고지는 구매 오해를 줄이며 해당 파일을 번역할 의무를 추가하지 않는다. 현재 가격·형식·전달·환불·CTA 번역도 확인했다. 그러나 무료 웹의 출발·지도·비/늦은 출발/피로 대안은 실제 여행 행동을 결정하는 인터페이스다. 번역 버튼으로 직접 진입시키는 이 영역을 `lang="en"`과 고지만으로 54번 P1에서 제외할 수 없다. 57번은 완료 조건을 좁혀 이전 지적의 일부를 닫은 것이며, 전체 검증 A의 통과 근거로는 부족하다.

## 실행 증거와 실제 화면 재검증

아래 브라우저·회귀 실행은 부모 검수자가 같은 작업 중 실행하고 독립 검수자에게 전달한 증거다. 독립 검수자는 브라우저를 조작하지 않았다.

- 최종 빌드 서버 `http://localhost:3010`: 기존 l10n contract와 verification-a-regression 모두 PASS. HTTP 상세 80페이지 + 24경로/주요 문구 50개 검사도 PASS. 이 결과와 위 의미 오류가 동시에 존재한다.
- ja 오징어 게임: 첫 선택 요약 2곳의 성북동, 마지막 일정의 성수를 실제 렌더에서 확인.
- ja 웰컴투 삼달리: `現地未確認`과 `訪問済み：済州によって確認済み` 동시 노출 확인.
- zh 흑백요리사: 두 번째 선택 버튼 클릭 후 현장 예약 문장 확인.
- ja Old Seoul: 세운상가입구 및 Sewoon Arcade 촬영 확정 문구 확인. `LATE START` 클릭 후 URL `?plan_b=late`와 영어 생략/출발/합류 안내 확인.
- zh 호텔 델루나 history-inside: 일정의 `现场津贴…`와 사실 확인의 올바른 예상 체류시간 설명이 동시에 노출됨을 확인.
- ko 폭군의 셰프 paju-garden: 일정의 `현장 수당…`과 하단의 올바른 예상시간 설명 동시 노출 확인.
- ko 갯마을 차차차: 선택의 여섯 장날 설명은 맞지만 첫 일정은 `1일이나 6일`로 축소됨을 확인.
- 이번에는 제품을 수정하지 않아 lint·타입·빌드를 반복하지 않았다. 723페이지 빌드는 57번의 이전 실행 기록이다. 검수용 새 브라우저 탭은 닫았고 viewport는 변경하지 않았다.

자동 검사의 사각지대도 확인했다. `verification-a-regression.ts:72–76`의 수당 금지·왕복 제외 검사는 `realityChecks[1]`만 검사하고 tripCuts의 동일 오역을 검사하지 않는다. 40–41행의 state/fieldChecked 비교는 번역 status의 의미를 증명하지 않는다. 지명 fixture에는 Seongsu가 없으며 HTTP 렌더 검사의 양쪽 선택명 포함 여부는 양쪽 선택 note의 의미 검증이 아니다. 통과한 기술 검사를 폐기할 이유는 없지만 이를 독립 의미 검수의 통과로 계산해서는 안 된다.

수정 후 추가 실화면 확인 대상: `/ko/shows/hometown-cha-cha-cha` 첫 선택 일정, `/ko/shows/culinary-class-wars` 시장 마지막 일정, `/ja/shows/hotel-del-luna?lens=history-inside#trip-cut`, `/zh/shows/hotel-del-luna?lens=history-inside#trip-cut`, `/ko/shows/bon-appetit-your-majesty?lens=paju-garden#trip-cut` 및 ja/zh 같은 선택, `/ko/shows/kingdom`, `/ko/shows/itaewon-class`, `/ja/shows/kpop-demon-hunters`, es 선재/스물다섯 시간표. 수정된 두 선택·언어 전환·저장 복귀·직접 상품 진입을 다시 확인해야 한다.

완료 기준은 위 차단 항목 0건, 동일 오류군의 20편 위험 필드 재검수, 언어별 무료 행동 누락 해소 또는 사용자에 의한 명시적인 범위 변경, 수정 후 실행 회귀다. 현재 자료로 전체 검증 A PASS를 선언할 수 없다.
