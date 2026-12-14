# EcoEnergyCalc 인수인계 — v53 세션 (2026-12-14, 주간 데이터)

## 0-AD1. 데이터
- Bing(페이지 리포트, 12/7 대비): 노출 35,454 → 36,213(+759), 클릭 863 → 862. 리포트가 기간이 밀리는 누적 창이라 클릭 증감은 의미가 작음.
  - thermostat 블로그 +348 노출 / +12 클릭(5,518 / 176, CTR 3.2%) — 여전히 1위 수익원.
  - ai-water 8,065 / 84(+224 / -1). "per prompt" 354 @4.7, 클릭 4(지난주 334 / 3). **제목 실험 1주차 — 판단 보류**, 12/21~12/28에 다시 볼 것.
  - furnace-2028 +75 노출 / +3 클릭(334 / 22, CTR 6.6%). propane-vs-natural-gas +109.
  - Bing에 처음 잡힌 페이지: propane-heater-runtime(42 / 1), propane-usage, christmas-lights, heat-pump-dryer-vs-electric, dual-fuel 블로그.
  - 새 쿼리 1위: "how long can a mr heater run off of 100lb propane" 34 @6.0 → 0-AD2 보강.
- GSC(9/12~12/11): 하루 노출 8~15, 순위 40~90. 10/19 이후 변화 없음. 발견됨-미색인 22(11월 신규 전부), 크롤링됨-미색인 18(thermostat 블로그 11/15 크롤분 포함).
- GA(11/16~12/13): 활성 1,020(이전 4주 1,214 대비 -16%). bing 214, ddg 143, yahoo 63, ecosia 51, direct 524. Singapore 192·Ashburn·Shanghai는 봇 성격.

## 0-AD2. ✅ 신규·보강 (c88522d)
- **신규 `tools/kerosene-heater-cost-calculator.html`**: 갤런당·탱크당 가동시간, 시간·일·월 비용, 프로판(재충전)·전기 대비 100,000 BTU당 비용, 손익분기 등유 가격.
  - 근거: 등유 135,000 BTU/gal(UAF), Sengoku 10k BTU 1.2 gal 최대 14시간, Dyna-Glo 23k BTU 1.9 gal 8~12시간, NYSERDA 뉴욕 등유 2025.12 $4.67 → 2026.4 약 $6.00.
  - 기본 가격 $5/gal. 경쟁 회피: 캔 등유($10+) vs 주유소 가격 차이, 손익분기($5.90 vs 프로판, $7.10 vs 전기) 같은 롱테일.
- **신규 `tools/heated-driveway-cost-calculator.html`**: 면적·W/sq ft·폭설 시간·건조 시간 → 시간당·폭설당·시즌 비용, 240V 전류(125% 회로), 설치비 대비 제설비 회수기간.
  - 근거: 50 W/sq ft(일반 매트·케이블), 시즌 50~150시간(제조사), 설치 $12~25/sq ft(HomeAdvisor), NEC 연속부하 125%.
  - 차별화: 제조사 페이지끼리 "폭설당 $4 미만"과 "$30"이 섞여 있음 → 면적 기준 차이를 설명. 전체 시공은 회수 30년+라는 솔직한 결론, 타이어 트랙 대안.
- **보강 `tools/propane-heater-runtime-calculator.html`**: 제목에 100 lb 추가("1 lb, 20 lb & 100 lb Tank Hours & Cost"), FAQ "How long will a Mr. Heater run on a 100 lb propane tank?", Quick Facts에 100 lb 항목 추가.
- 연결: tools 허브 카드 2개, 홈 '난방 시즌' 목록 2개, 사이트맵(137 URL), llms.txt, garage/space/power-outage(등유), block-heater/frozen-pipe(진입로) 관련 링크.
- 검증: checks.py 0건, 입력검증 테스트 65건 통과, 375/1280 가로 넘침 없음.

## 0-AD3. 다음에 볼 것
- 등유·진입로 계산기 Bing 노출(2~3주 뒤). 진입로는 겨울 시즌성 → 1월 데이터로 판단.
- ai-water 제목 실험 판단(0-AB2 기준선).
- 퍼니스 2028 규정: DOE 연기 결정이나 법원 재판결이 나오면 즉시 갱신.

---

# EcoEnergyCalc 인수인계 — v52-2 세션 (2026-12-07, 점검 3건 수정)

## ⚠ 0-AC0. 이 파일의 위치가 바뀜
- `handover.md`, `README.md`는 이제 **`internal` 브랜치에만** 있음(main에서 삭제 → GitHub Pages에 배포되지 않음, /handover.md·/README.md는 404).
- 읽기: `git fetch origin internal && git show origin/internal:handover.md`
- 갱신: `git worktree add /tmp/internal internal` → `/tmp/internal/handover.md` 수정 → 그 폴더에서 commit·push. **main에 다시 넣지 말 것.**
- 저장소가 public이면 GitHub에서 `internal` 브랜치와 main의 과거 커밋 이력으로는 여전히 볼 수 있음. 완전히 숨기려면 저장소를 private으로 바꿔야 함(GitHub Pages는 private 저장소에서 유료 플랜 필요).
- robots.txt의 `Disallow: /handover.md`, `/README.md`는 그대로 둠(SEO 파일 손대지 말라는 지시).

## 0-AC1. 계산기 입력 검증
- `assets/js/nav.js` 끝에 공통 검증기 추가. `.calc-box` 안 `.btn-primary` 클릭 시 보이는 숫자 칸을 검사:
  - 빈칸(필수 칸) / 숫자 아님 / min·max 범위 밖(min이 없으면 음수) → 계산 막고 칸 아래 빨간 문구, 이전 결과 숨김.
  - 필수 칸 = 기본값이 있는 칸 또는 JS가 기본값으로 대체하던 칸(`required` 속성 부여). 선택 칸(예: "Leave blank if not listed")은 빈칸 허용.
- 82개 페이지 329곳: `num(...) || 기본값` → `numOr(num(...), 기본값)` (빈칸·NaN만 기본값, `0`은 그대로 계산). 각 페이지 인라인 스크립트에 `numOr` 함수 추가.
- 0 입력 시 깨지던 표시 보정: electric-bill(0 kWh → all-in 단가 "—"), green-home-upgrade-roi(순비용 음수·Infinity), insulation-savings·solar-panel-roi(절감 0 → "Never (no savings)", ROI "—").
- solar-panel-savings: 시스템 크기 변경 시 이전 결과 숨김, Custom 칸이 비면 계산 안 함.
- 브라우저 테스트(99개 계산기, 1,440건: 기본값·최솟값·빈칸·음수) 통과. 테스트 스크립트 `/home/claude/work/vtest.js`.
- humidifier-running-cost: 없는 함수 `setHumidifierDefaults()`를 부르던 select onchange 제거(12/8, 콘솔 에러 해결. 종류 전환은 기존 리스너가 처리).
- 결과가 음수로 나오는 경우(예: 업그레이드가 손해, 썸머스탯 설정이 이미 낮음)는 입력 오류가 아니라 실제 계산 결과라 그대로 둠.

## 0-AC2. 날짜 로캘
- heating-oil-propane-days-left-calculator: `toLocaleDateString('en-US', …)`로 고정(한국 브라우저에서도 "Dec 27").

---

# EcoEnergyCalc 인수인계 — v52 세션 (2026-12-07, 주간 데이터)

## 0-AB1. 데이터 (Bing 페이지·키워드는 11/23 대비 2주치)
- Bing 누적: 노출 31,702 → 35,454(+3,752), 클릭 816 → 863(+47). 2주 증분 CTR 약 1.3% — 11월 초 2%대보다 낮음.
  - ai-water +1,029 노출 / +7 클릭. "per prompt" 334 @4.7에 클릭 3, "per day" 77 @7.6과 "chatgpt per day" 34 @8.0은 클릭 0.
  - thermostat 블로그 +1,005 노출 / +22 클릭(증분 CTR 2.2%). heating-cost-by-fuel +453 노출 / 클릭 순증 없음.
  - furnace-efficiency-rule-2028: +122 노출, CTR 7.3%. 신규 쿼리 "70 % furnace banned"(@1.0), "when the last day of 80% furnace end"(@2.0).
  - pellet 계산기 "wood pellet vs propane heat cost calculator" 4클릭 @1.0, gas-fireplace "is it more expensive to run a gas fireplace then your furnace" @4.5 클릭 → 11월 신규가 Bing에서 잡히기 시작.
- GSC: 하루 노출 6~11. "크롤링됨-미색인" 18(solar-vs-generator 10/30분, DR estimator 7/24분 추가), "발견됨-미색인" 22.
- GA(11/9~12/6): 활성 1,214(-5%). bing 245, ddg 172, yahoo 83(모두 감소), direct 616(증가).

## 0-AB2. ✅ 보강
- **2028 퍼니스 규정 최신화** (`blog/furnace-efficiency-rule-2028.html`, `tools/furnace-afue-upgrade-calculator.html`)
  - 본문에 "DOE가 2025년 말 규정을 유지했다"는 **사실 오류**가 있었음. 실제로 유지 판결을 낸 것은 D.C. 순회항소법원(2025.11) → 수정.
  - "Where the rule stands (December 2026)" 추가:
    - 2026.2~4: AGA·APGA·NPGA가 2030.1.1 이후로 연기를 청원, DOE가 의견 수렴(4/27).
    - 2026.6.8: 대법원이 항소심 판결을 파기 환송. 규정은 유효한 상태로 재심리.
    - 연기에 대한 최종 결정은 확인되지 않음.
  - FAQ 추가: 블로그 "Is the 80% furnace ban still happening?", 계산기 "Could the 2028 furnace rule be delayed?". lastmod 12-07.
  - ⚠ 이후 DOE의 연기 결정이나 D.C. 순회항소법원 재판결이 나오면 반드시 갱신할 것(이 페이지의 핵심 쿼리가 날짜 관련).
- **ai-water 제목·설명 CTR 실험**
  - 제목: "How Much Water Does AI Use Per Prompt? 0.3 mL to 45 mL, Explained"
  - 설명: ChatGPT 0.32 / Gemini 0.26 / Mistral 45 mL, 하루 약 80만 L
  - 기준선: 누적 7,841 / 85 / 1.08%, 최근 2주 증분 CTR 0.7%. 2~3주 뒤 증분 CTR로 판단하고, 나빠지면 이전 제목("…Per Prompt & Per Day? ChatGPT vs Gemini")으로 복구.

## 0-AB3. 신규 보류 (3주째)
- Bing 신규 쿼리가 모두 기존 페이지로 커버됨. 11월 신규가 이제 막 Bing에 잡히기 시작한 단계. 다음 주 신규 쿼리를 보고 재개 판단.

## 0-AB4. 작업 환경
- 예전 scratchpad 경로는 사용 중지됨. 작업 파일은 `/home/claude/work/`(faqlib.py, checks.py, lay.js 복사본).
- 업로드 파일은 `/mnt/user-data/uploads/`, 이전 첨부는 `/mnt/user-data/attachments/<id>/`.

---

# EcoEnergyCalc 인수인계 — v51 세션 (2026-11-30, 주간 데이터)

## 0-AA1. 데이터
- 이번에 받은 것: GA, Bing 일별 개요(SearchPerformanceOverview, 같은 파일 2개), GSC 실적, GSC 색인 2종. **Bing 페이지·키워드 리포트는 없음** → 페이지 단위 진단 불가. 다음에 요청할 것.
- **Bing 주간 합계(일별 개요 기준)**: 노출은 거의 그대로인데 클릭이 연속으로 줄었음.
  - 11/8~14: 노출 5,183 / 클릭 114
  - 11/15~21: 5,104 / 89
  - 11/22~28: 5,241 / 57 (CTR 2.2% → 1.7% → 1.1%)
  - 감소는 11/18~21부터 시작돼 11/23 통합보다 앞섬. 통합 페이지들은 원래 클릭이 거의 없었으므로 통합이 원인일 가능성은 낮음. 11/26~28 감소는 추수감사절 영향(노출도 500/352/281로 함께 감소).
  - 노출이 늘어난 쿼리 쪽(AI 물 'per prompt'처럼 답이 검색 결과에서 끝나는 유형)의 CTR이 낮은 영향일 가능성 → 페이지별 리포트로 확인 필요.
- GSC: 여전히 하루 노출 2~35. "크롤링됨-미색인" 16개(통합 전 크롤된 옛 URL 포함, how-to-lower-your-heating-bill은 7/18 크롤분), "발견됨-미색인" 22개(신규 전부).
- GA(11/2~11/29): 활성 1,272(-3%). bing 281, ddg 201, yahoo 104 — Bing 계열이 모두 소폭 감소. google 3.

## 0-AA2. ✅ 보강
- `blog/how-much-does-it-cost-to-run-a-refrigerator.html`: GSC 누적 상위 쿼리 "how much does a refrigerator cost"(구매가 의도, 쇼핑 단가 높음)에 대응.
  - 섹션 "What a Refrigerator Costs to Buy and Own" 추가: 유형별 구매가(HomeGuide 범위) + 12년 전기료(연방 한도 기준, 본문 표와 동일 수치) = 총비용 표.
  - 결론 문장: 미니 냉장고는 평생 전기료가 구매가보다 큼, 같은 유형끼리는 전기료 차이가 작음.
  - FAQ 섹션 신설(2개). 설명문에 구매가 반영, lastmod 11-30.
  - FAQ의 '옛 냉장고' 수치는 본문의 ENERGY STAR 근거($95/년 차이)에 맞춤.
- `blog/best-thermostat-settings-to-save-money.html`: 설명문의 "10–15% 절약" 과장 수정(DOE 기준 최대 10%) → 겨울 난방·여름 AC 설정, 1°F×8시간≈1%, 시간대별 스케줄, 히트펌프 예외로 교체. 제목은 유지(수익 1위 페이지라 제목 실험은 페이지별 데이터를 받은 뒤에).

## 0-AA3. 신규 보류 사유
- 11월 신규 7개가 GSC에서는 크롤되지 않았고, Bing 리포트 없이는 색인 여부도 확인할 수 없음. 이번 주 데이터로 근거 있는 신규 키워드도 없었음. 확장 전략은 유지.

## 0-AA4. 작업 환경
- 컨테이너가 교체돼 scratchpad가 초기화됨.
  - `h/faqlib.py`와 `checks.py`(noindex 예외 포함)는 다시 작성했음.
  - 레이아웃 검사는 `lay.js`(사전 설치된 playwright 사용, **npm으로 playwright를 따로 설치하지 말 것** — 브라우저 버전이 어긋남).
  - run.js, interlink.py, pagegen.py는 필요할 때 재작성.

---

# EcoEnergyCalc 인수인계 — v50-2 (2026-11-23, 저성과 페이지 정리 실행 — 사용자 지시 "진행할 거 다 진행")

## 0-Z1. 통합 20개 (흡수 → 남김, 리다이렉트 스텁. **스텁은 지우지 말 것**)
- compare/smart-thermostat-vs-programmable → blog/best-thermostat-settings-to-save-money (+FAQ: 스마트 온도조절기 가치, ENERGY STAR 약 8%)
- compare/solar-lease-vs-buy-vs-loan → blog/solar-panel-cost-2026
- compare/solar-panels-vs-battery-storage → tools/battery-storage
- compare/central-heat-vs-space-heater → tools/space-heater-cost-calculator
- compare/gas-car-vs-hybrid-carbon → tools/car-vs-ev-carbon
- compare/ev-vs-hybrid-vs-gas → compare/ev-vs-gas-car
- compare/window-insulation-vs-replacement → compare/double-vs-triple-pane-windows
- compare/supply-vs-delivery-charges, tools/electric-bill-spike-calculator → tools/bill-increase-breakdown-calculator (+FAQ 2)
- compare/auxiliary-heat-vs-emergency-heat → tools/heat-pump-aux-heat-calculator
- compare/spray-foam-vs-fiberglass-insulation → tools/insulation-savings
- compare/rain-barrel-vs-municipal-water → tools/rainwater-harvesting
- compare/condensing-vs-non-condensing-furnace → tools/furnace-afue-upgrade-calculator
- compare/demand-response-vs-time-of-use-vs-solar-battery, blog/demand-response-programs-get-paid-to-save-energy → tools/demand-response-savings-estimator (+FAQ 3)
- compare/rubs-vs-submetering → blog/is-my-apartment-utility-bill-fair
- compare/solar-panels-vs-wind-turbine → tools/wind-turbine
- blog/reduce-carbon-footprint → tools/carbon-footprint
- blog/is-community-solar-worth-it → tools/community-solar-savings-calculator (+FAQ 2)
- blog/net-metering-vs-net-billing → tools/net-metering-calculator (+FAQ 2)
- 옛 페이지 FAQ는 검증 가능한 내용만 다시 써서 옮김. 확인되지 않은 업체 주장(Nest 10~12%, SCE $160 등)은 뺌.

## 0-Z2. noindex 6개 (독립 주제지만 반응 0 → 검색 노출 제외, 페이지·허브 카드는 유지, 사이트맵·llms에서 제외)
- compare/well-water-vs-city-water, compare/monocrystalline-vs-polycrystalline-solar, compare/on-grid-vs-off-grid-solar, compare/solar-vs-generator, compare/public-transport-vs-car, blog/why-electric-bills-are-rising-ai-data-centers
- 다시 살리려면 robots 메타를 `index, follow`로 되돌리고 사이트맵에 다시 추가.

## 0-Z3. 유지
- 노출 신호가 있는 페이지: low-flow-vs-standard-showerhead, front-load-vs-top-load-washer, reduce-electric-bill, how-to-reduce-water-usage-at-home, are-carbon-offsets-worth-it.
- 여름 주제 5개(계절 탓일 수 있음): ceiling-fan-vs-ac, central-ac-vs-window-unit, whole-house-fan-vs-central-ac, portable-ac-vs-window-ac, how-to-lower-electric-bill-in-summer. 내년 6~8월 데이터로 재판단.

## 0-Z4. 정리 작업
- 내부 링크: 57개 파일의 링크를 남는 페이지로 교체.
- 링크 문구 66개를 새 대상에 맞게 수정(예: "Smart Thermostat vs Programmable" → "Best Thermostat Settings").
- 자기 자신을 가리키게 된 문장 8곳 재작성(일부는 v43 때부터 남아 있던 것).
- 메인 시즌 블록 문구 3개 수정.
- 사이트맵 161 → 135, 계산기 64, 색인 대상 비교 페이지 30. llms.txt 숫자 갱신.
- 도구: `scratchpad/w50/pairs.txt`, `scratchpad/w50/relink.py`. `checks.py`는 이제 noindex 페이지를 사이트맵 누락으로 표시하지 않음.
- 검증: checks 0건, 계산기 99개 기본값, 바뀐 64페이지 375/1280 정상.

## 0-Z5. 측정
- Bing: 흡수된 URL의 노출이 남긴 페이지로 옮겨 가는지. 총 클릭이 떨어지지 않는지(기준 816).
- 구글: 다음 색인 리포트에서 "크롤링됨-미색인" 수와 thermostat 블로그 상태.

---

# EcoEnergyCalc 인수인계 — v50 세션 (2026-11-23, 주간 데이터)

## 0-Y1. 데이터
- GSC 실적 파일은 이번에 없음. 색인 리포트만 받음.
  - **"크롤링됨-미색인" 12개에 `blog/best-thermostat-settings-to-save-money.html`(11/15 크롤)이 새로 들어옴** → Bing 1위 페이지조차 구글이 크롤한 뒤 색인에서 뺌. 페이지 문제가 아니라 사이트 단위 품질 판정이 계속되고 있다는 가장 강한 신호.
  - "발견됨-미색인" 23개: 10월 이후 신규 전부와 terms.html.
- Bing: 노출 28,163 → 31,702(+3,539), 클릭 747 → 816(+69).
  - thermostat 블로그 +1,115 노출 / +20 클릭: CTR이 4.0% → 3.4%로 떨어짐. 노출은 느는데 클릭이 따라오지 못함.
  - ai-water +1,009 노출 / +9 클릭. "per day" 27 @7.9, "chatgpt per day" 25 @7.5로, v45 보강이 잡히기 시작함.
  - 11월 신규 계산기 7개는 Bing 페이지 리포트에도 아직 거의 없음(gas-fireplace 5노출만) → Bing 색인도 느림.
- GA(10/26~11/22): 활성 1,314(+5%). google 3명, direct 547(증가).

## 0-Y2. ✅ 보강
- `blog/how-to-lower-your-heating-bill.html`
  - 신규 쿼리 "how can i lower my heating bill without freezing?"(15 @7.3)에 맞춰 섹션 "How to Lower the Bill Without Freezing" 추가: 전기담요 15¢/밤, 공간 히터 28¢/시간, 외풍, 습도 30~40%, 세트백 시간, 64°F/55°F 하한. 수치는 기존 전기담요 블로그·central-heat-vs-space-heater와 동일하게 맞춤.
  - FAQ 1개 추가. 오해 소지가 있던 h2 "The Tax Credit Opportunity in 2026" → "Federal Tax Credits Ended in 2026: What's Left"(본문은 원래부터 종료 사실을 적고 있었음).
- `compare/propane-vs-natural-gas.html`: "propane vs gasoline cost"(15 @10.6) 대응 FAQ 추가. 프로판 91,500 vs 가솔린 약 120,000 BTU/gal → 같은 에너지 기준으로 싸려면 가솔린 가격의 약 76% 이하여야 함. 이 페이지는 FAQ 섹션이 처음 생김.
- 두 페이지 사이트맵 lastmod를 11-23으로.

## 0-Y3. 신규를 하지 않은 이유
- 11월에 만든 계산기 7개가 구글에서는 크롤조차 안 되고 Bing 색인도 아직이라, 지금 페이지를 더 늘려도 효과가 거의 없고, 대량 생성 판정이 맞다면 오히려 불리함. 이번 주 Bing 신규 쿼리도 기존 페이지 보강으로 처리 가능한 것뿐이었음. 확장 전략 자체는 유지.

## 0-Y4. 사용자 결정 필요: 저성과 페이지 정리(가지치기) 제안
- 6~9월에 발행됐는데 최근 4주 GA 조회 3회 이하이고 Bing 누적 노출 30 미만인 페이지가 36개, 대부분 compare.
- 여름 주제(AC·선풍기·여름 전기요금)는 계절 탓일 수 있으므로 제외하고 판단할 것.
- 선택지:
  - ① 겹치는 주제는 통합(v43 방식).
  - ② 독립성이 약한 페이지는 noindex.
  - ③ 유지하고 품질 보강.
- 구글 품질 판정이 사이트 전체에 걸려 있을 때 저가치 페이지 비중을 줄이는 것은 일반적인 대응이지만, 확장 전략과 상충하므로 사용자 결정 사항.
- 목록 재생성: GA 페이지 제목 조회수 + Bing 페이지 리포트로 계산(이번 세션 코드 참조).
- 해당 페이지(통합·noindex 검토 대상, 날짜는 발행일):
  - compare: smart-thermostat-vs-programmable, solar-lease-vs-buy-vs-loan, solar-panels-vs-battery-storage, central-heat-vs-space-heater, gas-car-vs-hybrid-carbon, window-insulation-vs-replacement, well-water-vs-city-water, supply-vs-delivery-charges, auxiliary-heat-vs-emergency-heat(9/4), ev-vs-hybrid-vs-gas, monocrystalline-vs-polycrystalline-solar, on-grid-vs-off-grid-solar, solar-vs-generator, spray-foam-vs-fiberglass-insulation, rain-barrel-vs-municipal-water, condensing-vs-non-condensing-furnace, demand-response-vs-time-of-use-vs-solar-battery, low-flow-vs-standard-showerhead, public-transport-vs-car, rubs-vs-submetering, solar-panels-vs-wind-turbine, front-load-vs-top-load-washer
  - 여름 주제(계절 판단 보류): ceiling-fan-vs-ac, central-ac-vs-window-unit, whole-house-fan-vs-central-ac, portable-ac-vs-window-ac, blog/how-to-lower-electric-bill-in-summer
  - blog: reduce-carbon-footprint, why-electric-bills-are-rising-ai-data-centers, demand-response-programs-get-paid-to-save-energy, is-community-solar-worth-it, net-metering-vs-net-billing, reduce-electric-bill, how-to-reduce-water-usage-at-home, are-carbon-offsets-worth-it
  - tools: electric-bill-spike-calculator

---

# EcoEnergyCalc 인수인계 — v49 (2026-11-18, 색인 전체 점검)

## 0-X1. 점검 결과 (기술적으로 색인을 막는 요소는 없음)
- robots.txt 정상(handover.md, README.md, scripts/만 차단).
- noindex: 404.html만 해당(의도).
- canonical: 사이트맵 161개 URL 모두 자기 자신을 가리키고 사이트맵 주소와 일치.
- 사이트맵: XML 유효, 중복 없음, 리다이렉트 스텁과 noindex 페이지 없음. 색인 대상 페이지 중 사이트맵에서 빠진 것 없음.
- 리다이렉트 스텁 13개: 모두 대상 파일이 존재하고 canonical이 대상과 일치.
- 중복 제목·설명 0건.
- 근접 중복: 5단어 묶음 비교에서 기준(자카드 0.12 / 포함률 0.3)을 넘는 쌍이 없음.
- 공통 템플릿 문구 비중: 본문 기준 30% 넘게 겹치는 문구가 없음.
- 본문 단어 수 중앙값 1,055. 가장 적은 것은 비교 페이지 470~600단어(계산기 포함).
- 모바일 375px와 데스크톱 1280px 모두 넘침이나 JS 오류 없음.
- "발견됨-미색인" 18개 페이지도 내부 링크는 각각 3~11개 있고, 9개는 메인에서 바로 연결됨.
- **→ 원인은 기술 문제가 아니라 10/19 이후의 사이트 단위 품질 강등으로, 그 결과 크롤 우선순위도 함께 떨어진 것.** 새 페이지는 크롤조차 되지 않고, 6월에 크롤된 비교 페이지는 그 뒤로 다시 크롤되지 않음.

## 0-X2. ✅ 고친 것
1. **블로그 허브 누락**: `blog/how-many-trees-to-offset-carbon-footprint.html`(Bing 노출 232)이 처음부터 blog/ 목록에 없었음 → 카드 추가.
2. **사이트맵 lastmod 63개 누락** → 채움. 링크만 바뀐 커밋에 속지 않도록, git 이력에서 **실제 내용 변경(추가+삭제 7줄 이상)이 있었던 마지막 날짜**를 사용. 49개가 2026-08-10, 나머지는 각자 실제 수정일. 앞으로 lastmod는 내용을 실제로 바꿨을 때만 갱신할 것(구글은 lastmod가 꾸준히 정확한 사이트만 신뢰함).
3. **약하게 연결된 페이지 보강**: 다른 콘텐츠 페이지에서 오는 링크가 3개 미만인 44페이지에, 주제 유사도(TF-IDF 코사인 0.12 이상)가 높은 페이지의 기존 관련 목록 → 링크 약 60개 추가. 한 페이지당 최대 2개.
   - 스크립트: `scratchpad/h/interlink.py`. 먼저 그냥 실행해서 계획을 확인하고, `--apply`로 적용.
   - 블로그 관련 블록 형식이 3가지(h3+버튼 줄 / `<strong>Related:</strong>` 한 줄 / 없음)라 각각 처리함. 블록이 없는 페이지는 본문 끝에 Related 문단을 새로 넣음.
   - 유사도가 0.12 미만이라 남겨둔 페이지가 5개 있음(억지로 링크하지 않음).
4. **메인 "Recently updated" 정적 HTML이 10/13~14 페이지로 낡아 있었음.** JS가 실행되면 사이트맵 기준으로 다시 그리지만, HTML만 읽는 크롤러에는 옛 페이지가 보였음 → 사이트맵 lastmod 기준 최신 6개로 갱신. 새 페이지를 낼 때마다 이 목록도 다시 만들 것.

## 0-X3. 남은 것 (사용자 확인·조치 필요)
- GSC에서 확인할 것:
  - **직접 조치**: 아직 결과를 받지 못함. 가장 중요.
  - **설정 → 크롤링 통계**: 호스트 상태(DNS·서버 연결·robots 가져오기 실패 여부)와 10월 이후 크롤 요청 수 추이.
  - **사이트맵 재제출**.
  - **URL 검사 → 색인 생성 요청**: 하루 할당량이 있으므로 수익 우선순위 상위 페이지부터.
- 공개 노출 문제: `handover.md`는 robots로 막혀 있지만 GitHub Pages에서 누구나 열람 가능(.nojekyll이라 제외 설정이 안 됨). 색인 문제는 아니지만 전략 문서가 공개돼 있음 — 위치 변경은 사용자 판단.
- 품질 신호 쪽 후보(사용자 결정 필요): 운영자/작성자 정보(실명이나 경력)를 About에 보강.

---

# EcoEnergyCalc 인수인계 — v48 세션 (2026-11-16, 주간 데이터)

## 0-W1. 데이터
- **구글: 4주째 0 수준**(11/13까지 하루 1~4 노출). GA 구글 유입 4명(10/19~11/15).
- GSC 색인 리포트 2종:
  - "발견됨 - 색인 미생성" 18개: v40~v44 신규 페이지 전부, 한 번도 크롤링되지 않음.
  - "크롤링됨 - 색인 미생성" 9개: 6/27 크롤 후 미색인된 비교 페이지들(propane-vs-natural-gas, electric-heat-vs-gas-heat 등).
  - → 사이트 단위 강등과 함께 크롤링도 거의 멈춘 상태. 직접 조치 화면 결과는 아직 사용자에게서 받지 못함.
- **Bing 역대 최고 주간**: 노출 23,744 → 28,163(+4,419), 클릭 646 → 747(+101).
  - best-thermostat 블로그 **+1,184 노출 / +51 클릭**(누적 3,050/122, 사이트 1위 수익 페이지). ai-water +1,029/+12(CTR 1.2% 유지), water-bill-benchmark +393, heating-cost-by-fuel +349, propane-vs-natural-gas +215.
  - 온도조절기 쿼리가 다양해짐: "best money saving heat temperature", "good low temperature for heat", "how high to set thermostat ... economical", "what time to set the thermostat", 지역명 포함(nyc, wisconsin).
  - 프로판 쿼리 증가: "propane furnace cost per month" @11, "propane cost calculator", "propane vs heating cost calculator", "propane vs gasoline cost" @11.
- GA(10/19~11/15): 활성 1,251. 조회 1위 thermostat 블로그 252.

## 0-W2. ✅ 보강: `blog/best-thermostat-settings-to-save-money.html`(수익 1위)
- **사실 오류 수정**: "난방을 완전히 끄면 더 절약되나" 섹션이 "다시 데우느라 에너지가 더 들어 손해"라는 통념을 사실처럼 쓰고 있었음. DOE 공식 입장은 반대(실내가 낮을수록 열손실이 느려 깊은 세트백이 더 절약, 재가열 부담은 오해). 이에 맞춰 재작성하고, 끄지 말아야 할 이유(동파, 회복 시간, 히트펌프 보조 열선, WHO 18°C 권고)를 정리.
- FAQ 3개 추가: 최저 설정 온도(WHO 18°C/64°F), 경제적으로 몇 도까지 올려도 되나(°F당 약 3%, 72 vs 68 = 약 12%), 몇 시에 내리고 올리나(본문 스케줄과 일치). dateModified 11-16.

## 0-W3. ✅ 신규: `tools/propane-usage-calculator.html` (계산기 65, 사이트맵 161)
- 질문: "우리 집 프로판 월·연 몇 갤런 / 몇 번 배달". 기존 heating-cost-by-fuel(연 비용 비교)·days-left(현재 게이지 기준 남은 일수)와 질문이 다름.
- SERP: 프로판 판매사(Dead River, Superior Plus, Ferrellgas), 포럼, hunker, 스팸. 월별·크기·기후별 계산기는 없음.
- 모델:
  - 난방: heating-cost-by-fuel과 동일(kBTU/sqft 8/18/28/40 ÷ AFUE ÷ 91,500).
  - 월 배분: **NOAA 1991–2020 HDD — 시카고 [1234,1015,808,468,198,31,2,4,77,355,713,1069]=5,974(weather.gov LOT), 미니애폴리스 [1513,1243,983,542,214,34,4,10,128,489,906,1333]=7,399(NCEI LCD)**. 매우 추움은 MSP, 나머지 기후는 시카고 배분.
  - 기기: 온수기 62.5 gal/인/년, 레인지 50, 건조기 25, 벽난로 150/300(Dead River 범위). 벽난로 월 배분은 가정(10~4월, 12~1월 정점)이라고 명시.
  - 탱크: 80%까지 충전, 30%에서 재주문 → 배달 1회 = 용량의 50%.
- 검산: 2,000 sqft 한랭 80% + 온수기 + 레인지 = 연 1,065 gal, 1월 183 gal, 500갤런 탱크 배달 4.3회, 1월 기준 배달 1회가 약 6주. Dead River(뉴잉글랜드 퍼니스 500~900 gal)·Superior(2,000 sqft 888 gal)와 맞음.
- 교차링크: days-left, heating-cost-by-fuel, propane-heater-runtime, propane-vs-natural-gas, propane-vs-heating-oil, gas-fireplace → 프로판 사용량.
- 검증: 계산기 114개 기본값, 체크(404 사이트맵 제외 1건 정상), 375/1280 화면 정상.

## 0-W4. 작업 환경 메모
- FAQ 추가 도우미를 `scratchpad/h/faqlib.py`로 분리함: `add_faq(path, items, date)`. merge.py를 직접 import하지 말 것(통합 작업이 다시 실행됨).

## 0-W5. 측정·다음
- thermostat 블로그 CTR(4.0%)과 새 FAQ 쿼리 유입. propane-usage 쿼리: "propane furnace cost per month", "how much propane does a house use per month", "how long does a 500 gallon propane tank last".
- 후보:
  - 집주인 최저 난방온도(뉴욕시 68/62°F 등): 시 정부·법률 사이트가 강해서 보류.
  - 프로판 vs 가솔린 발전기 연료비: Champion, SlashGear 등과 경쟁이 중간. 하게 되면 발전기 계산기 보강으로.

---

# EcoEnergyCalc 인수인계 — v47 (2026-11-10, 신규 발굴)

## 0-V1. 발굴
- **스타링크 전력**: 상위 결과가 배터리 판매사 블로그(Jackery, Bluetti, Anker, Redodo, UDPWR)와 스팸뿐. 중립적인 계산기가 없음. 레딧 r/Starlink 관심이 큼. 태양광·배터리 광고 단가가 높음 → 채택. 태양광·배터리 클러스터와 연결되는 새 갈래.
- **닭장 겨울 전기료**: 상위 결과가 BackYardChickens 포럼, 상품 페이지, AI 스팸 "best heater" 목록뿐 → 경쟁 약함, 관심 높음 → 채택. 새 클러스터(뒷마당 가축·홈스테드 겨울).
- 보류:
  - 우물 펌프 전기료: 경쟁은 약함. 그러나 kWh/1,000갤런 근거가 부족함(GBA 실측 1건, 효율 가정 근거 없음).
  - 공기청정기 24시간 비용: 브랜드 블로그가 강함.
  - 가축 물탱크 히터: 실측 근거 부족.

## 0-V2. ✅ 신규 2 (계산기 64, 사이트맵 160)
- `tools/starlink-power-calculator.html`
  - 키트 평균 전력(Starlink 공개 범위의 중간값, slashgear·NI 데이터시트로 확인): Mini 25~40 → 32.5 W, Standard Actuated 50~75 → 62.5 W, Standard 75~100 → 87.5 W. 고성능(Performance) 키트는 근거를 확인하지 못해 뺐고, 사용자가 와트를 직접 입력할 수 있음.
  - 오프그리드: 인버터 85% / DC 직결 95%, 배터리 사용 가능 90%, 태양광 0.80(사이트 공통). 30일 기준.
  - 기본값: Standard 24시간 2.1 kWh/일, $11/월, 1,000 Wh로 8.7시간, 패널 890 W, 하루 예비 배터리 2,750 Wh.
- `tools/chicken-coop-electricity-cost-calculator.html`
  - 히터(열램프 250 W / 복사 패널 200 W, Farm Innovators), 급수기(가열 받침 125 W, K&H 60 W), 산란 조명.
  - 일조시간: Forsythe et al. 1995 CBM 모델로 위도 30~48°, 월 중순 기준 계산(12월 40°N = 9.4시간).
  - 목표 조명 14~16시간: 익스텐션 권고(해 뜨기 전 아침에 추가, 16시간 초과 금지). 히터는 대부분 불필요하고 열램프는 화재 위험이라는 안내 포함.
  - 기본값: 월 $21(히터 61%).
- 교차링크: battery-storage, solar-panel-count, appliance-energy-cost, solar-vs-generator, on-grid-vs-off-grid → 스타링크. appliance-energy-cost, frozen-pipe, block-heater → 닭장.
  - ⚠ block-heater·frozen-pipe 페이지를 생성 스크립트(bhtool/fptool)로 다시 만들면 이 사이드바 링크가 빠짐. 재생성하면 다시 넣을 것.
- 검증: 계산기 113개 기본값, 체크(404 사이트맵 제외 1건 정상), 375/1280 화면 정상.

## 0-V3. 측정·다음
- 측정 쿼리: "starlink power consumption per month", "how long will a 1000wh battery run starlink", "solar panels to run starlink", "cost to heat chicken coop", "heated chicken waterer electricity", "how many hours of light chickens winter".
- 이번 주 신규가 7개(v44 3, v45 2, v47 2)라 페이스가 빠름. 구글 판정이 풀리기 전까지는 계산기 1개 = 질문 1개 원칙을 유지할 것.

---

# EcoEnergyCalc 인수인계 — v46 (2026-11-10, 애드센스 승인 대비 신뢰도 점검)

## 0-U1. 점검 결과
- 필수 페이지: About(679단어), Contact, Privacy, Disclosure는 있었음. **Terms(이용약관)는 없었음 → 신설.** 404 페이지도 없었음 → 신설.
- 모바일: 리다이렉트 스텁을 뺀 전체 157페이지를 375px에서 확인. 가로 넘침·JS 오류·헤더/푸터 누락 0건. 모바일 메뉴(☰) 정상 동작.
- 깨진 링크: 내부 링크 0건. 외부 링크는 작업 환경에서 접속이 막혀 직접 확인하지 못함. pvwatts.nlr.gov는 기관명 변경에 따른 의도적 교정(커밋 858e014)이라 유지.
- 기술 요소: 전 페이지 h1 1개, viewport, canonical, lang 정상. robots.txt·ads.txt 정상.
- 메인 하단에 런칭 디렉터리 배지 8개("Listed on")가 있음. 외부 이미지라 해당 사이트가 죽으면 깨진 이미지가 되고, 브랜드 사이트 느낌을 약간 해칠 수 있음. 게재 조건일 수 있어 **사용자 판단으로 남겨둠.**
- 애드센스 개인 정보 보호 및 메시지: **유럽 규정 메시지와 미국 주 규정 메시지 모두 사용 중(사용자 확인, 11/10).** 동의 팝업은 애드센스 스크립트가 띄우므로 사이트 코드에는 동의 관리 도구(CMP)가 없는 게 정상. 광고 스크립트가 없는 정책 페이지에는 팝업이 뜨지 않음.
- 이에 맞춰 privacy.html 수정:
  - 유럽은 구글 동의 메시지로 동의를 받고 광고 페이지의 설정 링크에서 철회할 수 있다고 명시.
  - 미국 주법(캘리포니아·콜로라도·코네티컷·버지니아·텍사스 등)에 따른 판매·공유 거부 안내 추가.
  - "개인정보 판매 안 함"을 "금전 판매는 안 하지만 광고 쿠키가 주법상 판매·공유로 볼 수 있어 거부 선택지를 제공"으로 교정.
  - GPC(Global Privacy Control) 신호를 존중한다는 문구는 구글 지원 여부를 확인하지 못해 넣지 않음.

## 0-U2. ✅ 변경
- `terms.html` 신설: 무료 이용, 추정치이며 전문 조언이 아님(히터·발전기·연료 안전 포함), 정확성, 광고·제3자 링크, 지식재산, 무보증·책임 제한, 변경, 연락처. 사이트맵과 llms.txt에 등록.
- `404.html` 신설(noindex, 사이트맵 제외). checks.py가 "sitemap 누락"으로 표시하는 것은 정상.
- `contact.html`: 설명문 교체, 오류 신고 방법·수정 절차·문의 범위·About/Privacy/Terms/Disclosure 링크 추가.
- `privacy.html`: 설명문 교체, "Your Choices and Rights"(쿠키 차단, EEA·영국·캘리포니아 등의 권리, 개인정보 판매 안 함) 추가, Terms 링크 추가, 날짜를 2026년 11월로 갱신.
- `nav.js`: 헤더 메뉴에 Contact, 푸터에 Terms 추가. 375~1280px에서 헤더 한 줄 유지 확인.

---

# EcoEnergyCalc 인수인계 — v45 세션 (2026-11-09, 주간 데이터)

## 0-T1. 데이터
- **구글: 여전히 0 수준.** GSC 일별 노출이 10/19 이후 11/6까지 하루 0~7회. 회복 신호 없음. 사용자에게서 직접 조치 화면 결과는 아직 받지 못함(0-R1).
- GSC 색인 리포트: "발견됨 - 색인 미생성" 12개. 목록에 v43에서 스텁으로 바꾼 2개(electric-blanket-vs-space-heater, gas-dryer-vs-heat-pump-dryer)가 들어 있어 데이터가 오래된 것. 손댈 것 없음.
- **Bing(누적 보고서, 주간 증가분)**: 노출 20,080 → 23,744(+3,664), 클릭 564 → 646(+82).
  - 증가 순: ai-water +975(4,774/57), best-thermostat **+628**(1,866/71, 3주째 급증), heating-cost-by-fuel +266(2,965/129), water-bill-benchmark +237, water-usage +214, propane-vs-natural-gas +125(449/12).
- GA(10/12~11/8): 활성 1,223. direct 425, bing 318, ddg 219, yahoo 129, ecosia 42, **google 22**(계속 하락). 조회 1위 thermostat 블로그 213, 2위 heating-cost-by-fuel 127, 3위 ai-water 89.
- AI 물 쿼리: "per prompt" 188노출 1클릭 @5.7. 그 외 per day, per search, chatgpt per day 같은 롱테일이 새로 생김.
- 물 클러스터 저CTR(water-usage 0.8%, 세탁기 블로그 0.45%)은 0-L2 판단(제로클릭 쿼리) 그대로 유지. **스니펫은 더 손대지 않음.**

## 0-T2. ✅ 신규 2 + 보강 1 (사이트맵 157, 계산기 62, 비교 50)
- `tools/propane-heater-runtime-calculator.html` — 휴대용 프로판 히터(Buddy류 4k/9k, Big Buddy 18k, 탱크톱 30k, 포스드에어 60k) × 공급원(1-lb 1·2개, 20/30/40/100-lb).
  - SERP: 하이재킹된 위키 스팸, 생존 블로그, 포럼, 판매 페이지뿐 → 경쟁 약함. 히터 이름 대신 BTU 설정 기준으로 일반화했다.
  - 모델: 프로판 91,500 BTU/gal, 4.24 lb/gal, 1-lb 실린더 = 16.4 oz ≈ 22,120 BTU.
  - 검증: Mr. Heater Buddy 스펙(1-lb로 저 6시간·고 3시간), Big Buddy "2개로 최대 11시간"과 맞음(계산값 5.5 / 2.5 / 11.1시간).
  - 비용 기본값은 가정: 1-lb 실린더 $6/개, 리필 $4/gal. 1-lb 실린더는 9,000 BTU에서 $2.44/시간, 리필은 $0.39/시간(약 6배). 1,500 W 전기 히터는 같은 열에 $0.47/시간.
  - 추운 날 기화 한계는 발전기 계산기의 100-lb 표(반 남은 상태)를 무게 비례로 축소(보수적). 20-lb는 0°F에서 약 13,000 BTU/h라 18k 고출력을 못 따라감.
  - 안전: ODS·실내용 표시·CO 경보기, Mr. Heater 고도 상한 7,000 ft.
- `compare/gas-fireplace-vs-furnace.html` — 비교 페이지 생성 함수 `compare_page`를 pagegen.py에 추가함.
  - 효율 선택지: 50%(캐나다 2020년 최소 기준), 65%(EnerGuide 예시), 80%(고효율 인서트), 99%(무배기형).
  - 주 난방: 80·95% 퍼니스(같은 연료), 전기, 히트펌프(COP 2.5).
  - 존 난방 절감 = 난방비 × 1% × 낮춘 °F × 시간/8 (사이트 공통 규칙).
  - 파일럿: 기본 800 BTU/h → 5.84 therm/월. 가스 $9.93, 프로판 $16. 근거 범위는 BuildItSolar 5~12 therm/월, WPS 2.6. 캐나다는 신형 파일럿 자동 소등 또는 7일 제한.
  - 결론: 65% 벽난로는 95% 퍼니스보다 열 단위로 46% 비쌈. 기본값(4시간·4°F)에서 월 $16 더 듦. 주 난방이 전기면 벽난로가 이김.
- 보강 `tools/ai-water-footprint-calculator.html`
  - "하루 사용량" 섹션과 표 추가: ChatGPT 하루 25억 프롬프트(OpenAI, 2025년 7월, TechCrunch 보도) × 0.32 mL = 약 80만 L(21.1만 갤런). 발전용 물까지 넣으면 250만~2,500만 L.
  - FAQ 2개 추가(ChatGPT 하루 사용량, AI 검색 1회). title·설명문에 "Per Day" 반영. 연간 수치 오류 수정: "한 자릿수 리터"는 틀렸고, 하루 20회 기준 현장 냉각수만 약 2 L, 발전용 물 포함 시 최대 약 70 L.
- 교차링크 추가: generator, garage, space-heater, power-outage → 프로판 히터. heating-cost-by-fuel, thermostat-setback, propane-vs-natural-gas, propane-vs-heating-oil, central-heat-vs-space-heater → 벽난로.
- 검증: 계산기 111개 기본값, 체크 0건, 375/1280 화면 정상.

## 0-T3. 측정·다음
- ai-water의 "per day", "chatgpt per day" 노출 변화와 CTR(기준 1.19% @5.2).
- 신규 쿼리: "how long will a 20 lb propane tank last heater", "buddy heater 1 lb how long", "gas fireplace vs furnace cost", "pilot light cost per month".
- 다음 후보: 가축 물탱크 히터(실측 근거가 생기면). 등유 히터 비용은 프로판 히터 페이지와 겹치므로, 하게 되면 그 페이지에 연료 선택지로 넣는 쪽이 낫다.
- 주의: w43/merge.py를 import하거나 exec하면 모듈 수준의 통합 작업이 다시 실행된다(이번에는 결과가 같아 변화 없었음). `add_faq`가 필요하면 함수만 복사해서 쓸 것.

---

# EcoEnergyCalc 인수인계 — v44 세션 (2026-11-05, 신규 발굴)

## 0-S1. 발굴 (겨울·연말 시즌 롱테일)
- 후보와 판정:
  - **블록 히터 비용/플러그인 시간**: 상위 결과가 포럼(tractorbynet, ford-trucks, bobistheoilguy), 부품 판매사(fridayparts), 농촌 전력조합(Verendrye ND, WHE MN), 스팸 사이트. 계산기 없음 → 채택.
  - **동파 방지 비용(수도꼭지 물 흘리기 vs 열선)**: 지역 방송 재배포 기사, MSU 익스텐션, moneydigest, 스팸 사이트. 계산기 없음 → 채택. 차별점: **겨울 하수도 평균 산정(Austin 12~3월 3개월 평균이 1년 하수도 요금을 결정) 때문에 흘린 물이 하수도 요금으로 약 4배 청구**된다는 함정. 다른 곳에서는 거의 다루지 않음.
  - **크리스마스 조명**: SoFi, EnergySage, 영국 매체가 강함 → 경쟁 강함. **인플레이터블 포함 전체 디스플레이**로 롱테일화해 채택(4분기 광고 단가가 가장 높은 시기).
  - 보류: 가축 물탱크 히터(포럼뿐이라 문서는 적지만 소비량 모델 근거가 없음. builditsolar 실측 8.5~30 kWh/일 1건뿐), 바닥 난방(WarmlyYours가 계산기로 장악), 가스 벽난로(중간).
- 구글 판정 이후라 **질문 하나에 페이지 하나**(블로그+계산기 쌍을 만들지 않음). 계산기 본문 안에 표와 FAQ로 답을 넣었다.

## 0-S2. ✅ 신규 계산기 3개 (계산기 61, 사이트맵 155)
- `tools/block-heater-cost-calculator.html`: 와트 프리셋(400/600/750/1,000/1,500 W). 권장 시간은 >20°F 불필요, 0~20°F 1시간, −20~0°F 2시간, <−20°F 3시간이고 750 W 이상(대형·디젤)은 +1시간(최대 4).
  - 근거: Anchorage 20°F·1~2시간, NRCan 2시간·−20°C에서 연비 최대 10%, Verendrye 2~3시간·300~1,000 W, Wiens 1972(4시간 이후 효과 미미).
  - 기본값(600 W, 10시간, −5°F, 60일 밤): $1.08 → $0.22/밤, 겨울 $52 절약, $20 타이머는 24일 밤에 회수.
- `tools/frozen-pipe-prevention-cost-calculator.html`
  - 물 흘리기: 1 gal/h(MSU의 "1시간에 1갤런 물병"). 물·하수도는 각 $6/1,000 gal로 가정. 하수도 평균 산정을 켜면 하수도 요금 ×4.
  - 열선: 7 W/ft(Frost King, 38°F 이하에서 켜지고 45°F 이상에서 꺼짐). 열램프 250 W.
  - 비교 기준: State Farm 동결 청구 평균 $30,000 이상(2024.1~2025.6, 2만 건 이상).
- `tools/christmas-lights-cost-calculator.html`
  - 와트: LED 미니 100구 7.5 W, 백열 40 W(EnergySage). C9 백열 7 W, LED 1 W(EnergySage 500ft 3,500 W/480 W). C7 백열 5 W(DOE 표에서 역산). 인플레이터블은 사용자 입력(기본 100 W; 12 V 어댑터 모델 18 W 실례, 영국 매체 기준 50~250 W).
  - 기본 디스플레이 355 W: 6시간×40일, 시즌 $15.
- 등록: tools 허브 카드 3개, 사이트맵, llms.txt(계산기 61), 메인 난방 시즌 블록 10개(블록 히터와 동파 추가).
  - 교차링크: power-outage, garage, thermostat-setback, generator, water-usage, space-heater → 블록히터·동파. led-vs-incandescent, electric-bill-spike → 크리스마스.
- 검증: 계산기 109개 기본값, 체크 0건, 375/1280 화면. 본문 표는 `class="compact"`로 해야 모바일 375px에서 넘치지 않음.

## 0-S3. 측정·다음
- 11~1월: "block heater cost per night", "how long to plug in block heater", "cost to drip faucet overnight", "heat tape cost to run", "christmas inflatable electricity cost", "christmas lights cost calculator".
- 크리스마스 계산기는 1월 이후에는 메인에 노출하지 않음(현재도 시즌 블록에 넣지 않았음).
- 다음 후보: 가스 벽난로 vs 퍼니스, 가축 물탱크 히터(실측 근거를 찾으면).
- 구글 직접 조치 확인 결과는 아직 받지 못함(0-R1).

---

# EcoEnergyCalc 인수인계 — v43 세션 (2026-11-02, 주간 데이터) — ⚠ 구글 노출 붕괴 진단

## 0-R1. 구글: 10/19부터 2주째 거의 0 (지연 아님, 확정)

- GSC 일별 노출: 10/1~10/18 하루 400~930 → **10/19~10/30 하루 0~7**. 데이터는 10/30까지 들어와 있으므로 v41에서 의심한 "보고 지연"은 아님.
- 페이지별 3개월 누적을 지난 export와 비교(10/24~30 증가분): **50여 개 페이지에 1~8회씩 노출이 계속 찍힘** → 색인에서 빠진 게 아니라 **사이트 전체 순위가 일괄로 내려간 패턴**(수동 조치 또는 사이트 단위 알고리즘 강등의 전형).
- 우리 쪽 기술 원인 없음: robots.txt·CNAME·canonical 정상, noindex 없음, 배포 정상. GSC 속성은 도메인 속성(파일명 형식)이라 www/http 문제도 아님. Bing·DDG·Yahoo 유입은 계속 증가(빙 2,719노출/479클릭, 전주 2,436/415).
- 10/14~10/18 변경은 메인·푸터 개편(10/14)과 v39 페이지 2개뿐이고, 그 뒤 4일간 노출 정상이었음 → 직접 원인 가능성 낮음.
- **가장 유력**: 구글의 대량 생성 콘텐츠(scaled content) 계열 판정. 5개월에 160여 페이지, 비슷한 템플릿, 주제 겹치는 페이지 다수.
- **사용자 확인 요청(이 세 가지로 갈림)**: ① GSC → 보안 및 직접 조치 → **직접 조치(Manual actions)** 화면, ② GSC → 색인 생성 → **페이지** 차트(색인된 페이지 수 추이), ③ 구글에서 `site:ecoenergycalc.com` 결과 수 + heating-cost-by-fuel URL 검사 결과.
  - 수동 조치 있음 → 해당 사유 정리 후 재검토 요청(정리 범위는 사용자 결정).
  - 수동 조치 없음 + 색인 유지 → 알고리즘 강등. 품질 정리(겹치는 페이지 통합) 후 다음 코어 업데이트까지 대기.
- 이번 주는 판정 전이라 **신규 페이지 추가를 보류**(대량 생성 판정이면 페이지를 늘릴수록 불리). 확장 전략 자체는 유지, 판정 결과 보고 재개. 대신 겹치는 페이지 통합은 바로 실행(0-R2).

## 0-R2. ✅ 겹치는 페이지 13개 통합 실행 (사용자 지시로 즉시 실행)

- 기준: 같은 질문에 답하는 페이지 쌍에서 **Bing·구글 실적이 큰 쪽을 남김**. 흡수되는 쪽에 Bing 클릭이 3회 이상 있으면 **통합하지 않음**(나무 블로그, 물 블로그들, 태양광 CO2 블로그, 냉장고 블로그·계산기 쌍, 탄소 계산기 2개, 태양광 savings/ROI는 유지).
- 흡수 → 남김:
  - blog/how-long-will-my-house-stay-warm-without-power → tools/power-outage-house-cooling-calculator (+FAQ 2: 정전 시 첫 조치, 실내 오븐·발전기 금지)
  - blog/heat-pump-vs-furnace → compare/heat-pump-vs-furnace-vs-boiler
  - compare/led-vs-cfl-vs-incandescent → tools/led-vs-incandescent
  - compare/gas-dryer-vs-heat-pump-dryer, blog/how-much-does-it-cost-to-run-a-dryer → tools/dryer-energy-cost (+FAQ 2: 밤에 돌리면 싼가, 사용량 줄이는 법. 블로그의 가스 $0.23/회는 틀려서 옮기지 않음)
  - blog/ev-vs-gas-true-cost → compare/ev-vs-gas-car (+FAQ: IRS 마일리지 요율. 원문의 76¢ 수치는 검증 안 돼 뺌)
  - blog/how-much-does-it-cost-to-charge-an-ev-at-home → tools/ev-charging-cost-calculator (+FAQ 2: 100마일당 비용, 야간 충전)
  - blog/how-many-solar-panels-do-i-need → tools/solar-panel-count-calculator
  - blog/solar-panel-guide → blog/solar-panel-cost-2026 (+FAQ 3: 회수기간, 방향, 집값 LBNL)
  - blog/how-much-does-it-cost-to-run-a-space-heater → tools/space-heater-cost-calculator (FAQ 섹션 신설 3개)
  - compare/electric-blanket-vs-space-heater → blog/is-an-electric-blanket-cheaper-than-heating
  - blog/how-much-does-it-cost-to-run-ac → tools/ac-running-cost (+FAQ 2: 창문형 월 비용, 외출 시 끄기)
  - blog/is-it-cheaper-to-heat-or-cool-your-home → tools/heating-vs-cooling
- 방식(GitHub Pages라 301 불가): 흡수 페이지 파일은 **리다이렉트 스텁**으로 교체(canonical → 남는 페이지 + meta refresh 0초 + JS location.replace). 사이트맵·llms.txt·허브 카드에서 제거, 사이트 전체 내부링크를 남는 페이지로 교체(26개 파일), 자기 자신을 가리키게 된 링크·중복 사이드바 항목 제거.
- 결과: 사이트맵 165 → 152 URL, 비교 페이지 52 → 49. 검증: 계산기 106개 기본값, 링크·FAQ·태그, 375/1280px, 리다이렉트 동작 모두 정상.
- **스텁 파일은 지우지 말 것**(외부·구글에 남은 옛 주소를 넘겨주는 역할).

## 0-R3. 그 외 데이터

- GA(10/5~11/1): 활성 1,235(전 1,184). bing 305, ddg 195, **yahoo 112**, ecosia 44, **google 38**(전 56, 하락 반영 시작).
- Bing: best-thermostat-settings **1,238/53**(전 804/32, 계속 급증), heating-cost-by-fuel 2,699/116, water-bill-benchmark 1,266/37, ai-water 3,799/49("per prompt" 130노출 @6.2 0클릭). 신규 dual-fuel 계산기 7노출 4클릭.
- 색인(사용자 제공): 발견-미크롤 12(v40 신규 4개 중 3개 + 블로그 1 포함) — 구글 판정 이후 크롤 우선순위가 낮아진 영향과 맞음.

---

# EcoEnergyCalc 인수인계 — v42 세션 (2026-10-29, 신규 발굴)

## 0-Q1. 발굴

- 후보: 발전기 프로판 런타임(백로그), 차고 난방비, 가스 벽난로 vs 퍼니스, 동파 방지 수도꼭지 물 흘리기 비용.
- **발전기 런타임**: SERP = 판매사(Bluetti, Anker) + 스팸 + slashgear + 포럼, 그리고 **VoltFlow(꼼꼼한 계산기 사이트, 연료비/시간 표)**. "연료비/시간"은 경쟁 있음 → **롱테일(탱크 크기별 일수 + 겨울 기화량 한계)**로 차별화. 채택.
- **차고 난방**: 크기(BTU) 쿼리는 스팸 계산기 농장이 장악, **월 비용·상시 vs 사용 시만** 쪽은 포럼뿐(garagejournal, grassrootsmotorsports, tractorbynet, rokslide) → 비용 중심으로 채택.
- 가스 벽난로: 미디어(hunker, thepricer)+유틸리티+판매사 — 중간. 다음 후보.
- 수도꼭지 물 흘리기 비용: 대학 익스텐션(MSU, Clemson)+TV 방송 — 계산기 없음. 물 클러스터(빙 최대)와 맞음. 다음 후보.

## 0-Q2. ✅ 신규 4페이지 (165파일, 계산기 58)

- `tools/generator-propane-runtime-calculator.html` — 소비량: **Generac Guardian 9–22 kW 스펙시트**(half/full LP gal/h, NG ft³/h; 22 kW: 2.16/3.68 gal/h, NG 184/281) 두 점 직선(0부하 = 2×half−full, 22 kW ≈0.64 gal/h). 포터블 3,500 W: **Champion 100401 20-lb 탱크 50% 부하 10.5시간** → 0.45 gal/h(공회전 30% 가정). 탱크: 실린더 lb/4.24 gal, 벌크 (게이지−20%). 기화량: **Flame Engineering 100-lb 표**(반 남은 상태 기준, 20/30/40-lb는 무게 비례 축소 = 보수적 추정) + **Elliott Electric 발전기 탱크 표**(0/20/40°F). 기본값 22 kW·6 kW 평균·500 gal 80%: 8.5일, $88/일.
- `blog/how-long-will-a-propane-tank-run-a-generator.html` — 포터블×실린더 표, 22 kW×탱크×부하 표(+9 kW), 하루 비용(프로판 $2.50, NG $1.70), 겨울 기화 섹션.
- `tools/garage-heater-cost-calculator.html` — UA = 벽/문/천장 면적÷R + 슬래브 둘레 0.73 + 0.018×체적×ACH. R값(대표값): 무단열 벽 4, 단열 11, 무단열 문 1.5, 단열 문 6, 천장 2.5/30, ACH 1.5/1.2/0.75. 부착형은 한 벽 제외. 사용 시만 모드 +25% 예열. 연료: 가스·프로판 유닛 히터 80%, 전기 100%, 미니스플릿 COP 2.5(30°F 미만 2.0). 기본 2-car 무단열: 38,000 BTU/h, 8시간/주 60°F $17~43/월, 50°F 상시 $196~486/월.
- `blog/how-much-does-it-cost-to-heat-a-garage.html` — 무단열/완전단열 × 4가지 사용방식 × 4연료 월 비용 표, 크기×단열 BTU 표.
- 등록: tools·blog 허브, 사이트맵, llms.txt(계산기 58), 메인 난방 시즌 블록 8개, 교차링크(power-outage, solar-vs-generator, oil-propane-days-left, house-warm 블로그, space-heater, insulation-savings).

## 0-Q3. 작업 환경 메모

- 이번 세션 시작 시 작업 컨테이너가 초기화됨. 저장소는 `/home/claude/ecoenergycalc`. 검증 스크립트(run.js 기본값 실행, 체크 스크립트: JSON-LD 파싱·FAQ 이름=h3·내부링크·사이트맵 누락·태그/앵커 균형)는 스크래치패드에 재작성. 계산기 기본값 실행 109개 모두 정상.

## 0-Q4. 측정

- 11~1월: "how long will a 20 lb propane tank run a generator", "500 gallon propane tank generator how many days", "cost to heat a garage per month", "how many btu to heat a 2 car garage".
- v41에서 기록한 **GSC 구글 노출 0 구간(10/19~)**: 다음 주간 데이터에서 채워졌는지 확인 필수.

---

# EcoEnergyCalc 인수인계 — v41 세션 (2026-10-26, 주간 데이터)

## 0-P1. 데이터

- GA(9/28~10/25): 활성 **1,184명**(전 1,026). bing 293, ddg 181, **yahoo 90**(전 59), google 56, ecosia 43.
- Bing: heating-cost-by-fuel **2,309/109**(전 1,969/97). **best-thermostat-settings 블로그 804노출/32클릭**(전 336/10, 2.4배 — 겨울 온도조절 쿼리 급증), propane-vs-natural-gas 221(전 113), ai-water 3,087/37.
- **⚠ GSC 구글 노출 급감처럼 보임**: 10/18까지 하루 400~800 → 10/19~10/23 하루 0~6. 우리 쪽 원인 점검 결과 이상 없음(robots.txt·CNAME 그대로, 10/19·10/21 배포 정상, 사이트 전체 변경은 10/14 메인·푸터뿐이고 그 뒤 10/14~18 노출 정상). 업계에서 **10월 중순 Search Console 데이터 지연(52시간~1주) 보고**(Search Engine Watch 10/19, 구글 미확인)가 있어 **지연 가능성이 가장 높음**. **다음 주 데이터에서 10/19~25가 채워지는지 반드시 확인.** 그대로 0이면: 수동 조치·보안 문제 화면, `site:ecoenergycalc.com` 확인 요청.
- 색인(사용자 제공): 발견-미크롤 **8→7**(can-a-heat-pump-replace-a-boiler가 빠짐 = 진척). 크롤링-미색인 1건은 sitemap.xml 자체(무해).
- GSC 쿼리 신호: "smart thermostat savings calculator" @53, "thermostat savings calculator" @47, "do setback thermostats save money" @26, "cost difference between 68 and 70 degrees heat" @52. Bing에 "45 vs 50 when away", "same temperature all day" 등 질문형 다수.

## 0-P2. ✅ 신규: `tools/thermostat-setback-savings-calculator.html` (계산기 56)

- 입력: 연 난방비, 난방 방식(퍼니스/전기/HP+전열/듀얼퓨얼/바닥난방), 기후, 현재 온도, 재실·야간·외출 온도와 시간·요일 → 구간별 %·$, "하루 종일 1°F" 가치.
- 규칙: **1°F × 8시간 ≈ 난방비 1%**(NYSERDA 워크시트, DOE "7~10°F × 8시간 → 최대 10%"). 기후 보정: 한랭 1.0%, 혼합 **1.2%**(NOAA 1991–2020 시카고: 10~4월 212일 ÷ 5,974 HDD ÷ 3), 온난 1.5%(DOE "온난 기후일수록 비율 큼" — 추정치로 표기).
- 경고: HP+전열 3°F 초과 세트백(DOE: 히트펌프 세트백은 절감 상쇄 가능), 바닥난방, 55°F 미만(동파).
- 경쟁: NYSERDA PDF, 유틸리티 **상업용** 계산기(We Energies·WPS), 판매사(Cielo) 블로그 → 주거용 계산기 공백.

## 0-P3. ✅ 보강: `blog/best-thermostat-settings-to-save-money.html`

- 계산기 링크, **"68 vs 70" 표**(연 난방비 $600~$2,500 × 기후: 6%/7.2%/9%), "~8% daily during those hours" 오표현 수정, **FAQ 4개 신설**(68 vs 70, 같은 온도 유지가 싼가, 겨울 외출 온도 55°F, 히트펌프 설정).
- 메인 난방 시즌 블록: space heater → thermostat setback 교체. 교차링크: personal-heating, smart-vs-programmable, aux-heat, how-to-lower-heating-bill.

## 0-P4. 정리

- 저장소 루트에 실수로 커밋된 `v38_solar.png`(스크린샷) 삭제.

---

# EcoEnergyCalc 인수인계 — v40 세션 (2026-10-21, 신규 발굴)

## 0-O1. 발굴 (다음 신규 세션 참고)

- 후보: 듀얼퓨얼 전환온도, 펠릿·장작 난방비/소요량, 발전기 프로판 런타임, (보류) 냉장고 구매가.
- **듀얼퓨얼 전환온도**: SERP = 포럼(Sense 커뮤니티, heatinghelp, bobistheoilguy, lemmy) + HVAC 블로그 1개(pickhvac) + **NEEA 2026 기술문서**. 관심 많고 경쟁 약함 → 채택.
- **펠릿/장작**: SERP = 포럼만(hearth.com, tractorbynet, arboristsite, 심지어 toyota-4runner 포럼). "how many tons of pellets" 스레드 다수 → 채택.
- 발전기 프로판 런타임: 판매사(Bluetti, Anker, Powerblanket) + 스팸 → 렌즈 1 해당, **다음 후보로 남김**(정전 클러스터 확장용).
- 네이버: 미국 대상 사이트라 의미 있는 신호 없음.

## 0-O2. ✅ 신규 4페이지 (160파일, 계산기 55)

- `tools/dual-fuel-switchover-calculator.html` — 경제적 전환점(손익분기 COP = 전기$/kWh × 293.07 × AFUE ÷ 연료$/MMBtu, NEEA 문서와 일치) + 열적 균형점(용량 47/17°F 선형 vs 65°F 기준 직선 열손실) → 둘 중 높은 값 권장. COP 곡선: 47/17°F(+선택 5°F) 선형 보간·외삽, 하한 1.0. 프리셋(대표값, 사용자 교체 권장): 단단 3.6/2.3, 인버터 4.2/2.8/2.1, 한랭지 4.0/2.9/2.3; 용량 36,000/21,600·26,000·31,000. 50°F 이상은 "50°F or warmer"로 표시(47°F 위 외삽 신뢰 낮음). 기본값 결과: 32°F(경제) / 26°F(열적).
  - 근거: **NEEA 2026 "Dual Fuel Gas Furnace and Heat Pump System Control"**(포틀랜드 30→40°F 전환 시 가스 105→309therm, $821→$912; 미줄라 프로판은 20°F 이하가 최저, 배관가스는 40°F가 최저), **ENERGY STAR 한랭지: 5°F COP ≥ 1.75**.
- `blog/dual-fuel-heat-pump-switchover-temperature.html` — 가스가($1.00/1.50/2.00)×전기(12/18/24/30¢) 전환온도 표(95%·80% 퍼니스, 단단/인버터), 프로판·오일 표, 열적 균형점, 흔한 실수 3가지.
- `tools/pellet-firewood-heating-cost-calculator.html` — 펠릿·장작 vs 가스·프로판·오일·HP·전기 시즌 비용 + 톤/포대/코드 + **펠릿 손익분기 가격**(프로판 $2.50 대비 $437/톤, 오일 $3.80 대비 $413, 가스 $1.70 대비 $272, HP $270, 전기 $675). 난방 부하는 heating-cost-by-fuel과 동일(8/18/28/40 kBTU/sqft).
  - 근거: **USDA FPL Fuel Value Calculator**(펠릿 16.4 MMBtu/톤, 건조 장작 20 MMBtu/코드), **EPA 인증 난로 기본 효율**(40 CFR 60.536(i)(3): 비촉매 63%, 촉매 72%, 펠릿 78%). 구형 비인증 50%는 근사치로 표기.
- `blog/how-many-tons-of-pellets-do-i-need.html` — 톤/포대·코드 표(크기×기후), 기온별 하루 포대 수(3 BTU/sqft/도일 가정 = 혼합기후 18 kBTU/sqft ÷ 시카고 5,974 HDD), FAQ 4개.
- 등록: tools·blog 허브, 사이트맵, llms.txt(계산기 수 55), 메인 난방 시즌 블록(6개로), 사이드바 교차링크(aux-heat, heat-pump-vs-furnace, aux-vs-emergency, heating-cost-by-fuel, propane-vs-heating-oil), 난방비 블로그 본문 링크.

## 0-O3. 측정

- 11~12월: "dual fuel switchover temperature", "heat pump balance point gas furnace", "how many tons of pellets", "pellet stove vs propane cost", "how many cords of wood for winter".

---

# EcoEnergyCalc 인수인계 — v39 세션 (2026-10-19, 주간 데이터)

## 0-N1. 데이터

- GA(9/21~10/18): 활성 **1,026명**(전 984). google/organic **59**(전 41), bing 243, ddg 145, yahoo 59, ecosia 38. copilot·gemini ai-assistant 유입 첫 등장(4).
- GSC: 하루 노출 650~930 유지, 평균 순위는 20~35로 **하락처럼 보이지만 깊은 순위 신규 노출 증가 탓**("in 2026 solar panels" 887노출 @75 → solar-panel-cost-2026). 3개월 59클릭.
  - v38 재구축 효과 신호: **wind-turbine 7클릭/371 @6.4(사이트 1위)**, freezer 3클릭/362 @5.6, power-outage 3클릭 @5.3, budget-billing 18.8% CTR.
- Bing: heating-cost-by-fuel **1,969/97/4.93%**(전 1,570/80) 계속 1위. ai-water **2,337노출/28클릭**, "per prompt" 75노출 @7.0 여전히 0클릭(제목 변경 효과 없음 — 순위 7이 원인, 더 손대지 않음). 난방 연료 비교 쿼리들이 @1~2에서 클릭.
- 색인(사용자 제공): 크롤링-미색인 2(v37 신규 2개, 10/13 크롤 — 정상 대기). **발견-미크롤 6→8**: can-a-heat-pump-replace-a-boiler, ai-data-centers 블로그, aux-vs-emergency, electric-blanket-vs-space-heater, gas-dryer-vs-heat-pump-dryer, solar-shingles, ai-carbon-footprint, baseboard-heat-pump. 손대지 않음(aux-vs-emergency는 메인 계절 블록에서 이미 링크).

## 0-N2. ✅ 신규: `blog/how-much-does-it-cost-to-heat-a-house.html` (156파일)

- **근거**: Bing "how much does it cost heating 3000 sq ft home…", "how much more is it to heat a 1200 sf home with electric vs gas"; Google "heating and cooling costs", "calculate heating costs", "heating cost calculator". 난방 시즌 + 난방 클러스터가 Bing 최고 수익 페이지.
- **경쟁**: SERP가 포럼(early-retirement, anandtech, heatinghelp)과 저품질 스팸(risingsunartscentre 등) → 약함. 관심은 큼(포럼 스레드 다수).
- **내용**: heating-cost-by-fuel 모델 그대로(kBTU/sqft 8/18/28/40, 가스·프로판 80%, 오일 85%, HP COP 2.5/2.5/2.2/2.0, 전국가 $1.70/18¢/$2.50/$3.80). 표 5개: 2,000sqft×기후, 혼합기후 크기별(1,000~3,000), **1월 청구액**(NOAA 1991–2020 시카고 1월 HDD 1,234/5,974=20.7%), **sqft당 비용**, 지역가(heating-cost-by-fuel 프리셋). FAQ 5개(1,500/2,000/3,000sqft, 겨울 월 비용, 가장 싼 난방).
- 등록: 블로그 허브, 사이트맵, llms.txt(100갤런 블로그도 누락돼 있어 함께 추가), heating-cost-by-fuel 사이드바, how-to-lower-your-heating-bill·is-it-cheaper-to-heat-or-cool 본문 링크.

## 0-N3. ✅ 보강: `compare/electric-vs-gas-water-heater.html`

- **근거**: Google 변형 쿼리 다수(is gas water heater cheaper than electric 41 @36, electric versus gas 34 @42, monthly cost 17 @50, operating cost 15 @53 …, 페이지 512노출 @45). Bing @3.7, 12클릭.
- **오류 수정**: 본문에 옛 수치($1.40/therm, 0.64EF 250therm $350, 4,210kWh $758, HPWH COP 3.5 $216, FAQ "4~6년 회수")가 계산기($231/$506/$192)와 불일치 → 전부 계산기 기준으로 교체.
- **추가**: 제목·H1에 월 비용(가스 $19 vs 전기 $42), 결과표 월/연 열, **손익분기 규칙**(전기탱크가 가스 이기려면 ¢ < 4.8×가스$/therm ≈ 8.2¢; HPWH가 가스탱크 이기려면 ¢ < 12.7× ≈ 22¢; 탱크리스 대비 10.2×) — 계산기가 입력값으로 동적 문구 출력, **지역별 표**(북동부·중서부·서부는 가스 우위, 남부만 HPWH 우위), "지금 가진 게 뭐냐에 따라" 전환 판단 섹션, FAQ 4개.

## 0-N4. 보류

- 냉장고 **구매가** 쿼리("how much does a refrigerator/fridge cost" 합계 ~214노출 @22~28): 구매가 출처가 약함(Synchrony 2022 범위 $400~$11,000 수준, Fixr 접근 실패). 출처 확보되면 냉장고 블로그에 "구매가 + 수명 운영비" 섹션 추가.

---

# EcoEnergyCalc 인수인계 — v38-2 (2026-10-14, 메인·푸터 개편)

## 0-M1. 왜

사용자의 다른 사이트들(GPAVault, MyInsuranceCalc, MyWellnessCalc, CookingCalcs)과 메인 구조가 같았다: 가운데 정렬 히어로 + 알약 배지 3개 + "50+ / 100% / $0" 숫자 3개 + 툴 카드 격자. 툴이 계속 늘어 카드 나열도 한계.

## 0-M2. ✅ 변경

- `index.html` 전면 교체 + 전용 `assets/css/home.css`.
  - **히어로 = "청구서 원장(ledger)"**: 왼쪽 정렬 H1 + 실제 질문 8줄, 점선 리더, 오른쪽에 **각 계산기의 기본값 실제 결과**(노란색). 아래 캡션에 "기본 입력값 기준 예시" 명시. CookingCalcs(위젯+일러스트)와도 다른 구조.
  - **계절 블록**: 월에 따라 JS로 난방(10~3월)/냉방(6~9월)/환절기(4~5월) 세트 자동 전환. 정적 기본값은 난방.
  - **데이터 출처**(DOE·NOAA·EIA·EPA·NREL·USDA) + **최근 업데이트 6개**: sitemap.xml lastmod + 허브 3곳(/tools/, /compare/, /blog/)의 카드 h3로 **자동 생성** → 새 페이지 추가 시 메인 수정 불필요(사이트맵 lastmod와 허브 카드만 갱신하면 됨).
  - 런칭 디렉터리 배지는 하단 "Listed on"으로 축소 유지(링크 그대로).
- **푸터 사이트 전체 단순화**(`assets/js/nav.js`, style.css 푸터 블록 교체): 로고 + 링크 한 줄(Tools, Compare, Blog, Glossary, About, Contact, Privacy, Advertising disclosure) + 면책 한 줄. 툴 목록 없음.
- **주의**: 메인 원장의 예시 결과는 계산기 기본값이 바뀌면 같이 고쳐야 한다(bill-increase-breakdown, oil days-left, power-outage, aux-heat, solar-panel-count, refrigerator, rubs, ev-charging).
- 메인에서 툴 41개 링크가 빠졌지만 허브 3곳·사이트맵·헤더 메뉴로 모두 연결됨.
- **v38-3 보강(같은 날, 사용자 "너무 휑하다" 피드백)**: 히어로 오른쪽 **아날로그 전력량계 SVG**(모바일은 다이얼 5개 가로 띠로 대체)(바늘 1회 스윕 애니메이션, reduced-motion 존중), **"집 에너지 돈이 어디로 가나" 막대 차트**(EIA RECS 2020 표 CE3.6: 가구 평균 $1,884 = 기타 가전 $725/39%, 난방 $492/26%, 온수 $286/15%, 냉방 $265/14%, 냉장고 $116/6%; 각 행에 관련 계산기 링크), **주제별 8개(직접 그린 라인 아이콘 + 링크 4개씩)**, **"나란히 본 운영비" 미니 차트 3개**(온수기 $507 vs $192, 히트펌프/가스퍼니스/보일러 $760/$644/$720, 건조기 $176/$98/$88 — 각 비교 페이지 기본값). 이 숫자들도 해당 페이지 기본값이 바뀌면 같이 수정.

---

# EcoEnergyCalc 인수인계 — v38 세션 (2026-10-14, 초기 범용 페이지 업그레이드)

## 0-L1. 왜 했나

초기(6~7월) 범용 계산기 9개가 "계산기 공장" 인상 + 부풀린 모델(냉장고 정격W×24, 풍력 이용률 22~42%, 가전 프리셋)이었다. 애드센스 '가치 없는 콘텐츠' 대응 겸 신뢰도 정비. **출처 있는 모델 + 남들이 안 하는 판단 포인트**를 각 페이지에 넣는 게 원칙.

## 0-L2. ✅ 페이지별 변경 (12파일)

- `tools/refrigerator-energy-cost.html` — 연방 최대 사용량 공식(10 CFR 430.32, 등급 3/5/5A/7/11A, AV=냉장+1.76×냉동) 기반 재구축. EnergyGuide 라벨 입력, 구형 실측 kWh/일 → 교체 절감·회수. 기본 18cu ft 상냉동 407kWh/$73. "먼저 측정" 섹션.
  - `blog/how-much-does-it-cost-to-run-a-refrigerator.html` 수치 전부 이 공식으로 교체(제빙기 연방 차이 ~170kWh).
- `tools/freezer-running-cost.html` — 연방 공식(등급 8/9/10, AV=1.73×용량). 체스트 vs 업라이트(무성에 +50%), "꽉 채우면 절약" 신화 정정(USDA 48h/24h는 정전 시 이야기).
- `tools/wind-turbine.html` — AEO≈0.01328×D²(ft)×V³(mph)(Windustry) + 1/7 지수 풍속 보정 + 이용률 표시, 22% 초과·10mph 미만 경고. "kW보다 로터 크기", "타워 높이" 섹션.
  - `compare/solar-panels-vs-wind-turbine.html` 풍력 모델도 같은 식으로 교체(kW→로터 직경 8.2×kW^0.46, CF 상한 22%). 기본 5kW·10mph: 3,925kWh, 회수 35년. 시애틀 태양광 수치 정정.
- `tools/appliance-energy-cost.html` — 프리셋·문단 수치 정정(냉장고 45W 평균), **기본값 비어 있어 $0 나오던 문제 → 냉장고 프리셋 기본 선택**.
- `tools/solar-panel-count-calculator.html` — 일사 드롭다운을 도시표와 일치(4.4 기본), **도시표 패널 수 오류 정정**(900kWh 시카고 16→22장), 설치단가 입력, **풀 넷미터링 vs 넷빌링 회수기간 동시 표시**(수출 4.5¢, 자가소비 35% — net-metering 계산기의 '소매가 25%'와 일치). 핵심 분석: 넷빌링에선 절반 규모가 더 빨리 회수(25.3년 vs 19.6년).
  - `blog/how-many-solar-panels-do-i-need.html` 피닉스/시애틀 수치와 넷빌링 문단(“90~95%로 맞춰라” → 계산기 결론과 일치) 수정.
- `tools/led-vs-incandescent.html` — 백열/할로겐/CFL × 밝기, LED 가격 → 전구당 회수기간·1년 회수 손익분기(60W 기준 하루 약 45분). "어느 소켓부터 바꿀까" 표, CFL은 교체 가치 낮음. CO₂ 단위 오류 수정(0.386 kg = 0.85 lb). **2023-08-01 45lm/W 규정 + LIT Act(S.1568) 2026-09-30 상원 위원회 통과·미입법** 반영(inside.lighting 2026-10 기사).
- `tools/dryer-energy-cost.html` — 히트펌프 2,000W×1.25배 사이클(1.9kWh), 가스 $0.38/회 — 사이트 다른 건조기 페이지와 일치. 결과에 "다른 건조기 4종 비교표" 추가. 반올림 ε 처리.
- `tools/carbon-footprint.html` — 항공 0.9t/편 → 국내 왕복 0.5t + 장거리 왕복 2t 입력 분리. 기본값 채움(886kWh, 12,000마일 → 10.9t).
- `tools/electric-bill.html` — "평균 단가 ≠ 절약 1kWh 가치"(고정요금 제외 한계단가) 행·섹션 추가, 고정요금 비중 안내, spike/breakdown/budget 계산기 연결, 수치 정정(EV $540~900).

## 0-L3. 남은 것 / 주의

- `compare/wind-vs-solar-energy.html`, `compare/heat-pump-dryer-vs-electric.html`(일반 건조기 5kWh/회 가정)은 손대지 않음 — 다음에 수치 일관성 점검 대상.
- 검증: scan/faq/links 0, 계산기 100개 기본값 실행 이상 없음, 입력 범위 0, 375/1280 오버플로 없음.
- 측정: 2~4주 뒤 위 페이지들 GSC 노출·CTR 변화(특히 solar-panel-count, led, refrigerator).

---

# EcoEnergyCalc 인수인계 — v37 세션 (2026-10-13, 신규 발굴)

## 0-K1. 발굴 과정 (다음 신규 세션 참고)

후보를 넓게 훑었다: 오일/프로판 잔량, 프리바이 요금제, 블록히터, 발전기 프로판 런타임, 오일탱크 게이지 차트, 크리스마스 인플레이터블, 온실 난방, 파충류 사육장 전기료, 열선(heat tape).
- **틈새 가전·취미 계산기는 이미 포화** — agentcalc, geckonest, zocalculator, kwcalc, wattcosts 같은 계산기 공장 사이트가 다 차지했다. 단순 "X 전기료 계산기"로는 진입 가치 낮음. **기록: 앞으로 이 유형은 후보에서 빼도 된다.**
- 비어 있는 곳은 여전히 **돈이 걸린 결정 + 판매업체 콘텐츠만 있는 영역**(렌즈 1, 7번째 적용). 오일·프로판 관련 검색결과는 거의 전부 연료 딜러 블로그.

## 0-K2. ✅ 신규 클러스터: 오일·프로판 배달 연료 (155파일)

- `tools/heating-oil-propane-days-left-calculator.html` — 게이지→갤런(탱크 형상 계산) + 연간 사용량을 날씨 연동분/온수분으로 분리 + 예상 기온 → 재주문까지 일수·바닥까지 일수·기온별 표. 딜러 K-factor 직접 입력 가능.
  - **탱크 형상**: 275/330 타원 탱크(27"×44", 길이 60/72", 231 in³/gal, 경판 +2.2%) 직립/눕힘, 원통형 500/550/1000. **oiltankcharts.com 275 직립 표와 일치 확인**(1/4=58, 1/2=137, 3/4=216). 프로판 게이지는 부피 %라 보정 없음, 최대 80% 충전.
  - K-factor = **도일÷갤런**(업계 정의, HOP/Cromwell 확인). 보스턴 800gal 가구 K≈8.7 → 딜러 예시(K=8)와 부합.
  - 온수분은 인당 25gal/일 × 500BTU ÷ 0.67 (사이트 공통 가정).
- `compare/heating-oil-pre-buy-vs-cap-vs-market-price.html` — 시장가 −25%~+35% 6개 시나리오별 3개 요금제 비용, 손익분기 가격 3개, **"최선 대비 최악 손해"** 열. 핵심 결론: **시즌 평균 기준으로 캡은 (캡>프리바이일 때) 절대 1등이 아니고 항상 2등 = 보험.** 시즌 내 급등은 평균에 안 잡힌다는 단서 명시.
  - 근거: **NH 에너지국 소비자 가이드**(캡 수수료 예: 갤런당 약 20¢ 또는 1회 $50~100, 미사용 크레딧은 보통 그때 가격으로 적용). 딜러 블로그는 결론이 갈림(Shipley "캡이 최고 가치", SmartTouch "캡 절대 사지 마라").
- `blog/how-long-will-100-gallons-of-heating-oil-last.html` — 소형/일반/대형 주택 × 45/35/25/15°F 표(일반 800gal 가구: 37/26/20/16일), 게이지 실제 갤런, 500gal 프로판 탱크 표.
- 용어집: k-factor 추가. 허브 3곳·홈·사이트맵, propane-vs-heating-oil·heating-cost-by-fuel에서 링크.

## 0-K3. CSS 추가

- `table.compact` 클래스: 숫자 열이 여러 개인 결과표를 휴대폰에서 가로 스크롤 없이 표시(패딩 축소, 줄바꿈 허용). 기존 표에는 영향 없음. 375px에서 4열 표가 잘리면 이 클래스를 붙일 것.

## 0-K4. 측정

- 11~1월: "how long will 100 gallons of oil last", "oil tank 1/4 how many gallons", "k factor heating oil", "pre-buy heating oil worth it", "500 gallon propane tank last" 계열 쿼리 확인.

---

# EcoEnergyCalc 인수인계 — v36 세션 (2026-10-12, 주간 데이터)

## 0-L1. 데이터

- GA(9/14~10/11): 활성 **984명**(전 808). google/organic **41**(전 26), bing 208, ddg 139.
- GSC: 하루 노출 **800~930** 유지, 클릭 하루 1~5. 3개월 누적 39클릭/11,406노출. 국가: 미국 8,954노출.
- Bing: `heating-cost-by-fuel` **1,570/80클릭/5.1%**(전 1,178/61) 1위 유지. `ai-water-footprint-calculator` **1,479노출**(2주 만에 4배) — "how much water does ai use per prompt" 43노출 @7.0 **0클릭**, "how much water does chat gpt use" 20 @7.5 0클릭.
- 색인(사용자 제공): 발견-미크롤 6건, 4주 연속 동일. v35 신규 3페이지는 목록에 없음. 손대지 않음.

## 0-L2. 물 클러스터 저CTR — 두 엔진 모두에서 확인 (가설 기록)

- 같은 페이지가 Bing·Google 둘 다 낮다: water-usage(Bing 0.81% / Google 0.28% @12), 세탁기 블로그(0.39% / 0% @7.9), water-bill-benchmark(Google 0.32% @8.9).
- 이 페이지들을 부르는 쿼리는 "how many gallons does a family of 4 use per month" 같은 **단답형**이다. 검색 결과 화면(AI 요약·추천 스니펫)에서 답이 끝나는 **제로클릭 쿼리**일 가능성이 높다. 스니펫을 두 번 고쳐도(v33) 변화가 없는 것과도 맞는다.
- → **물 페이지 스니펫은 더 손대지 않는다.** 클릭을 받는 건 "우리 집 기준"이 필요한 계산형 쿼리. 확인하려면 GSC 페이지→쿼리 드릴다운이 필요(요청 대상).

## 0-L3. ✅ 신규: `compare/propane-vs-heating-oil.html` (152파일)

- **근거**: GSC "is propane cheaper than oil" @3, "oil vs propane heating cost" @3, "propane vs oil heat cost calculator" @3, "disadvantages of propane heat" @3 — 우리가 이미 상위인데 전용 페이지가 없었다. Bing 난방 쿼리 중 oil/propane 비교 다수.
- **경쟁**: 상위권이 대부분 **연료 판매업체 블로그**(Shipley, Moyer, Kauffman, Dollarwise — 프로판 회사는 프로판, 오일 회사는 오일 결론). 렌즈 1 적용: 중립 계산기.
- **차별점**: ① 지역별 결론 역전 표(heating-cost-by-fuel과 같은 지역가 사용): 800gal 오일 가구 기준 북동부 오일 $500 저렴, 중서부 프로판 $528 저렴. ② **손익분기 프로판 가격** = 오일가 × (91,500×프로판효율)/(138,500×오일효율). 콘덴싱 95% vs 오일 86% → **오일가의 73%**, 비콘덴싱 80%면 61%. ③ 전환 가치 = 연 절감액 × 15년(전환 견적 상한). 전환 비용 추정치는 근거가 없어 넣지 않음. ④ 히트펌프 열 동시 표시(COP는 heating-cost-by-fuel의 기후 매핑과 동일: 북동부·중서부 2.2, 남부·서부 2.5).
- 효율 근거: **DOE 2021 보일러 최저 AFUE** — 오일 온수 86%, 가스(프로판 포함) 온수 84%, 오일 증기 85%, 가스 증기 82% (US Boiler 자료). 오일 퍼니스 83%.
- 등록: 비교 허브·홈 "Popular comparisons"·사이트맵. heating-cost-by-fuel(본문+사이드바), propane-vs-natural-gas, 보일러 블로그에서 링크.

## 0-L4. ✅ 보강

- **ai-water-footprint-calculator**: title/H1을 "How Much Water Does AI Use Per Prompt?"로(쿼리 의도 일치). 본문의 **"공개한 곳은 두 곳뿐" → 사실 오류 수정**: Mistral이 2025년 7월 전 과정 평가에서 400토큰 답변당 **45 mL**, 1.14 gCO₂e 공개(데이터센터 냉각 외 전력·하드웨어 포함 → 다른 두 곳보다 100배 이상 큼). 계산기에 Mistral 옵션 추가. Copilot·Claude·Meta는 미공개로 명시. FAQ "Copilot per prompt" 추가. 기존 FAQ의 "하루 수백 건이어도 연 몇 리터" **과소 주장 수정**(100건/일 = 현장 수치로 연 12L, 10mL 전 과정 추정으로 연 365L).
- **propane-vs-natural-gas**: 잔존 $1.40/therm 기준 수치와 "2~3배" 표현을 $1.70 기준으로 재계산(약 1.3~2배, 퀵팩트 MMBtu당 가스 ~$18).
- **compare/index.html**: 카드 2개 `</a>` 누락(프로판 vs 가스, 창문 단열) — 뒤 카드까지 링크가 이어지는 마크업 오류. 수정.

## 0-L5. 표준 검증에 추가

- **`<a>` / `</a>` 개수 균형 검사**를 전 페이지에 추가 (scan.py는 div/section/script/table만 봤다).
- 그 외 유지: 계산기 103개 기본값 실행, input 범위, 375px 가로넘침.

## 0-L6. 다음 세션

1. GSC **페이지→쿼리 드릴다운** (물 클러스터 제로클릭 가설 확인, AI water 클릭 0 원인).
2. AI water 제목 변경 효과: 기준선 Bing 1,479노출/21클릭/1.42%, "per prompt" 43노출 0클릭.
3. propane-vs-heating-oil 노출 확인(11월).

---

# EcoEnergyCalc 인수인계 — v35 세션 (2026-10-05, 주간 데이터)

## 0-M1. 🚀 구글이 열렸다 (가장 중요한 변화)

- GSC 일별 노출: 9/24까지 하루 3~14 → **9/26부터 하루 600~830**, 클릭 하루 2~4. 3개월 누적 클릭 19 중 **19건 전부 9/26 이후.**
- 평균 순위가 70~85위대에서 **5~20위대로 올라온 페이지가 다수**: wind-turbine @6.2, freezer-running-cost @5.6, ac-running-cost @7.3, heating-cost-by-fuel @9.0, water-bill-benchmark @9.5, washing-machine 블로그 @8.0, home-energy-cost @10.0, space-heater @10.4, insulation-savings @10.1, solar-panel-cost-2026 @8.2.
- 시점상 v34 배포(9/28)보다 **이전**에 시작됐다 → 특정 작업 효과로 단정하지 말 것. 신규 도메인 샌드박스 이탈로 보는 게 합리적.
- GA(9/7~10/4): 활성 **808명**(전 673). google/organic **26**(전 8).
- ⚠️ 위 페이지들은 5~10위인데 클릭이 거의 0이다. 그러나 **노출 데이터가 1주일치뿐**이라 스니펫 수정은 이르다. **2~3주 더 쌓인 뒤 GSC 페이지별 CTR로 판단**할 것(진단법은 v33 0-O2 참고).

## 0-M2. Bing (10/5)

- `heating-cost-by-fuel` **1,178노출/61클릭/5.18%** (전 911/48) — 계속 1위. 키워드 리포트상 난방 쿼리 CTR 33%.
- `ai-water-footprint-calculator` 349 → **718노출**으로 2배. "how much water does ai use per prompt" 류 신규 쿼리 다수. 페이지·설명문 점검 결과 이미 해당 의도를 다룸 → 손대지 않음.
- 물 CTR 재측정: water-usage **0.82%**(기준 0.92), 세탁기 블로그 **0.34%**(기준 0.25). 개선 없음. 단, 키워드 리포트의 가구 물 쿼리 CTR은 20%라 **저CTR의 원인 쿼리가 키워드 리포트에 안 잡힌다**(키워드 리포트 합계 노출 1,499 vs 페이지 리포트는 수천 단위). 다음 세션에 Bing 웹마스터에서 **페이지 → 쿼리 드릴다운**을 받아야 진단 가능.
- 색인(사용자 제공): 발견-미크롤 6건, 3주 연속 같은 목록. 손대지 않음.

## 0-M3. ✅ 신규 클러스터: 보일러 → 히트펌프 (난방 시즌·고단가 HVAC)

**근거**: GSC "heat pump for boiler" / "heat pump boiler" 17노출 @12~14 (구글이 열리자마자 잡힌 수요). Bing 난방 쿼리 CTR 33%로 우리 최강 영역. 북동부 오일 보일러 가구 = 난방비 최고·전환 결정 금액 최고.
**경쟁 회피**: "oil to heat pump savings calculator"는 이미 있음(minisplitreview, toolgrit 등) → 진입 안 함. 대신 두 가지 빈 곳:
1. **연료 사용량으로 히트펌프 용량 산정** — 업계(에너지 감사·NY HCR 가이드)에서 쓰는 방법인데 소비자용 계산기는 얇음.
2. **기존 베이스보드가 히트펌프 수온(≈120°F)으로 버티는가** — 포럼·업계 자료뿐, 소비자용 계산기 없음 (렌즈 1 "업계용만 있음" 6번째 적용).

**신규 3페이지** (148 → 151파일)
- `tools/heat-pump-size-from-fuel-bills.html` — 연간 연료 − 온수분(여름 1달×12 또는 인당 25gal/일) → ×열량×효율 → ÷(HDD×24) → ×(65−설계온도). 보스턴 오일 800gal·3인 → **30,224 BTU/hr(2.5톤)**. 보일러 출력 입력 시 배율 표시. 47/17/5°F·설계온도별 부하 → NEEP 스펙시트 열과 바로 비교.
- `tools/baseboard-heat-pump-calculator.html` — 출력 = 정격(180°F) × ((평균수온−65)/115)^1.35. 지수 1.35는 JLC 예제(200°F 600 → 179°F 480)에서 역산, EN 442 n≈1.3과 일치. 120°F에서 정격의 **37%**(직선 추정 48%보다 낮음 — 차별화 포인트). 결과는 예/아니오가 아니라 **전환 외기온도**(이 온도 위는 히트펌프, 아래는 보일러). 보스턴 30k 부하·80ft → 34°F, 120ft → 19°F, 148ft면 설계일도 단독.
- `blog/can-a-heat-pump-replace-a-boiler.html` — 3가지 경로(미니스플릿+보일러 유지 / 공기-물 하이브리드 / 완전 교체) + **손익분기 COP 표**(북동부가: 프로판 1.6, 오일80% 2.1, 오일85% 2.2, 가스80% 3.0, 가스95% 3.6). 결론: 프로판 대비 거의 항상 이득, 오일 대비 시즌 대부분 이득(혹한기 근접), 가스 대비는 미미. heating-cost-by-fuel의 북동부 순위(가스 < 오일 ≈ HP < 프로판)와 일치.
- 도시 프리셋 25개: **HDD = NOAA 1981–2010 정상값(ggweather), 설계온도 = ASHRAE 99.6%(FGIA 표)**. 두 툴이 같은 표를 쓴다. 수정 시 `CITY` 객체 두 곳 모두 고칠 것.
- 용어집 2개 추가: heating-degree-days, design-temperature. 허브 3곳·홈·사이트맵 등록, heating-cost-by-fuel / heat-pump-aux / heat-pump-vs-furnace-vs-boiler에서 내부링크.
- 측정: 11~12월에 GSC "heat pump boiler", "baseboard heat pump", "heat pump size oil" 계열 쿼리 확인.

## 0-M4. ✅ hot-tub 계산기 재구성 (v34에서 남긴 결함 해결)

- 기존: 듀티 30%×24h + 1,200W 펌프 4h → 본문($36~50)과 2~3배 불일치.
- 신규 근거: **캘리포니아 Title 20 / APSP-14(2019) 최대 대기전력** — 하드셸 3.75×V^(2/3)+40 W, 인플레이터블 7×V^(2/3) W. 시험조건 수온 102°F·기온 ≤63°F·커버 덮음(DOE 시험절차 연방관보). 외기온도로 (설정온도−외기)/42 비례. 사용분은 **CEC 분석 "대기 유지 ≈ 에너지의 75%"** → 정상 사용 시 +1/3.
- 결과: 300gal 하드셸 60°F **$36/월**, 20°F $70/월. 250gal 인플레이터블은 같은 조건 $48 / $94 → **"인플레이터블이 운영비가 싸다"는 기존 본문 결론을 뒤집음**(갤런당 허용 열손실이 약 2배).
- 근거 없는 수치(커버 상태 배율 등)는 넣지 않고 노트로만 처리.

## 0-M5. 다음 세션

1. **GSC 페이지별 CTR** (구글 노출 2~3주 쌓인 뒤): 5~10위인데 0클릭인 페이지부터 스니펫 진단.
2. Bing **water-usage 페이지 → 쿼리 드릴다운** 요청(저CTR 원인 쿼리 특정).
3. 보일러 클러스터 쿼리 측정(11~12월).
4. 표준 검증 유지: 전 계산기 기본값 실행(이번 102개 전부 정상), input 범위 검사, 375px 가로넘침.

---

# EcoEnergyCalc 인수인계 — v34.1 (2026-09-29, 애드센스 심사 점검)

- **ads.txt 신설** (`google.com, pub-5592663499707350, DIRECT, f08c47fec0942fa0`). 그전엔 404였다.
- **빈 광고 자리(.adslot) 숨김.** 122곳이 100px 점선 빈 상자로 보였고, 홈 히어로 바로 아래에도 있었다 → 미완성 사이트처럼 보임. CSS에서 기본 `display:none`, 안에 `ins.adsbygoogle`가 들어가면 자동 표시. **수동 광고 단위를 넣을 때 이 div 안에 넣으면 된다.**
- **홈 하단 디렉토리 배지**: 숨김 링크(launchbison, `display:none`) 삭제 — Google 스팸 정책의 hidden links에 해당. `boostdomainrating.com`(DR 부스팅 서비스) 삭제. 나머지 8개는 `rel="nofollow"` 처리(상호 링크 = link scheme 소지). **배지·상호링크 추가 시 nofollow 필수, 숨김 금지.**
- 개인정보처리방침에 AdSense 필수 문구(제3자 공급업체 쿠키, aboutads.info, EEA 동의) 보강. → **AdSense 콘솔 '개인정보 보호 및 메시지 > 유럽 규정' 메시지를 켜야 방침 문구와 일치.**
- 홈 "18+ tools" → "50+", llms.txt "38개·데이터 수집 없음" 문구 정정. `assets/js/nav.js.bak` 삭제.
- 148페이지 전수: JS 오류 0, 푸터(개인정보·연락처·공시) 전 페이지 노출, 깨진 링크 0, 중복 title/description 0, 본문 중앙값 약 1,000단어.

---

# EcoEnergyCalc 인수인계 — v34 세션 (2026-09-28, 주간 데이터)

> ⚠️ **날짜 교정**: v31~v33 헤더의 날짜(10-19 / 10-26 / 11-02)는 틀렸다. 실제 커밋일은 09-09 / 09-14 / 09-21. 이 드리프트가 JSON-LD `dateModified`·`datePublished`와 sitemap `lastmod`에까지 **미래 날짜**로 박혀 있었다(10개 파일 + sitemap 5건). v34에서 전부 실제 커밋일로 교정. **앞으로 날짜는 `git log` 또는 시스템 날짜 기준으로만 쓸 것.**

## 0-N1. 📈 데이터 (Bing 9/28, GA 8/31~9/27)

- **`heating-cost-by-fuel` = Bing 클릭 1위(911노출/48클릭/5.27%) + GA 1위(84뷰/65명).** 전주 604/33. 명실상부 최대 수익 페이지.
- GA 활성 **673명**(전 613). google/organic **8**(전 1) — 처음으로 의미 있는 숫자. bing 139 · ddg 94 · yahoo 28 · ecosia 18.
- ⚠️ GA 국가에서 **싱가포르 274명** — 봇/프록시로 추정. 수익 판단에서 제외할 것.
- 물 CTR 재측정: `water-usage` 0.9%(기준 0.92), 세탁기 블로그 0.2%(기준 0.25). **v33이 9/21 배포라 아직 유효한 측정 아님** — 다음 주에 다시 볼 것.
- 색인(사용자 제공): 발견-미크롤 6건, **전주와 동일 목록**. 변화 없음, 손대지 않음.

## 0-N2. ✅ heating-cost-by-fuel 보강 — 천장 높이 + $/MMBtu

**근거 쿼리**: 난방 쿼리 중 노출 1위가 `how much does it cost heating 3000 sq ft home with 8 ft ceilings vs 2675 sq ft home with 9 ft ceilings`(7노출/0클릭 @9.1). 그 외 `why is per mmbtu cost of propane more than natural gas`, `cost per btu heating oil`, `heating fuel cost comparison chart`, sq ft 특정 쿼리 다수(1200/1700/5300 sq ft).

**경쟁**: 천장 높이 콘텐츠는 포럼(건축비 논의) + **HVAC 업계용**(HVAC Laboratory의 Manual J 사이징 가이드)뿐. **천장 높이를 받는 소비자용 난방비 계산기는 없음** → 검증된 렌즈("업계용만 있고 소비자용 없음") 5번째 적중.

**조치**
- 천장 높이 셀렉터(8/9/10/12ft). 계수 `0.5 + 0.5 × (h/8)` → 9ft +6%, 10ft +13%, 12ft +25%. **8ft = 1.00이라 기본값 결과는 기존과 완전히 동일.**
- 근거: 높이에 비례하는 건 벽 전도 + 침기(연간 난방 에너지의 최대 1/3, CED Engineering). 지붕·바닥(최대 면적 2개)과 창문은 불변. 둘을 절반씩으로 봄.
- ★ **업계 경험칙(1ft당 +10%)과 다른 이유를 본문에 명시**: 그건 최대 부하 *용량 사이징*(+층화 마진)이고, 우리는 *연간 연료 소비*. 반직관적 핵심 결론: **3,000sqft@8ft와 2,675sqft@9ft는 공기량이 같지만(24,000 vs 24,075 cu ft) 후자가 약 5% 싸다** — 발자국(footprint)이 지붕·바닥 손실을 결정하므로.
- 층화(stratification)는 숫자에 넣지 않고 본문에 명시(업계 +10~15%, 천장팬으로 대부분 회수 가능하므로 사용자 상황에 따라 다름).
- **$/MMBtu**: 각 연료 결과 밑에 표시(주택 크기와 무관한 값). 프로판이 가스보다 MMBtu당 비싼 이유(91,500 vs 100,000 BTU) 설명. FAQ 3개 추가.
- ⚠️ 처음엔 4열 표로 넣었다가 **375px에서 174px 가로 넘침** 발견 → 금액 셀 아래 작은 글씨로 합쳐 3열 유지. 수익 1위 페이지라 모바일 확인 필수였다.
- **설명문(meta description)은 건드리지 않음** — 이미 사이트 최고 CTR 페이지. 잘 되는 스니펫은 유지.

## 0-N3. 🚨 감사 중 발견한 실제 계산 버그 (이번 세션의 진짜 성과)

전 계산기 100개를 **기본값으로 실제 실행**해서 결과 크기를 눈으로 점검했다. 구조 스캔·FAQ 스캔·node --check는 전부 통과하던 상태였는데 아래가 전부 숨어 있었다. **→ 앞으로 매 세션 "전 계산기 기본값 실행 + 결과 크기 상식 점검"을 표준 검증에 포함할 것.** 스크립트는 handover 하단 참고.

| 페이지 | 버그 | 기간 | 영향 |
|---|---|---|---|
| **compare 8개** (electric-heat-vs-gas-heat, heat-pump-vs-furnace-vs-boiler, induction-vs-gas-vs-electric-stove, gas-dryer-vs-heat-pump-dryer, propane-vs-natural-gas, **electric-vs-gas-water-heater**, electric-vs-gas-dryer, tankless-vs-tank-water-heater) | 가스 기본값 `value="70"`($70/therm). 원인: 8/10 커밋 `f9ea463` 일괄 치환이 `1.10`→`70`으로 망가뜨림. JS fallback은 1.70이었지만 `parseFloat("70")`이 truthy라 fallback 미작동 | **7주** | 기본값으로 누르면 가스가 천문학적으로 비싸게 나와 **결론이 뒤집힘**. electric-vs-gas-water-heater는 Bing CTR 16.67% 페이지 |
| **tools/water-usage** (사이트 노출 1위, 2,451) | 실외 급수 `× (26/7)` → 실제의 ~52배. 기본값 결과 **971 gal/day**(정상 ~110) | 5/19부터 | "우리 집 정상인가" 의도로 v33에서 설명문까지 맞췄는데 **계산기가 모든 사용자에게 "평균보다 800갤런 초과"라고 답하고 있었다** |
| 同 | 세탁·식기 물이 가구당 고정 4gal/day | 5/19부터 | 1인당 9.5gal(WRF 2016)로 수정 |
| heat-pump-vs-furnace-vs-boiler | 열손실계수 6 → 부하 ~40배. 기본값 **$25,768/yr** | 6/26부터 | 0.15로 교정(= heating-cost-by-fuel 18 kBTU/sqft와 일치) |
| heat-pump-water-heater-vs-electric, solar-water-heater-vs-electric | BTU→kWh를 `/(1e6*293.07)` → ~86,000배 작음. **0 kWh, 회수기간 164,105년** | 6/26부터 | `/3412`. 결과가 electric-vs-gas-water-heater($506/$192)와 정확히 일치 |
| tools/home-energy-cost | 단위 혼재. 전기난방 선택 시 **$19,346/yr**, 가스 $35/yr, 전기 이중계산 | 5/19부터 | 모델 재구성: heating-vs-cooling 부하표 + heating-cost-by-fuel 연료가·효율 + 온수(인당 25gal/day) + 가전(3,500+1,300×인원 kWh). 기본값 $2,261(본문 "$2,000~3,000"과 일치). '전기-히트펌프/전기-저항' 옵션 분리 |
| heating-vs-cooling | 난방유를 `/100000` BTU로 계산(실제 138,500/gal) → 38% 과대 | — | 교정 |
| gas-dryer-vs-heat-pump-dryer | 히트펌프 건조기 0.8kWh/load → 본문($0.34)·타 페이지와 모순 | — | 1.9kWh로 통일. 30년 넘는 회수기간은 "에너지만으론 회수 안 됨" 표시 |
| smart-thermostat | 연 단위 회수기간을 "months"로 표시(0.3 months) | — | ×12 |
| central-heat-vs-space-heater | `$$22` 이중 달러 | — | 수정 |

## 0-N4. 본문 사실 오류 수정

- **$/kBTU 소수점 오류**: electric-heat-vs-gas-heat("전기저항이 가스보다 *약간* 비쌈" → 실제 **약 3배**), heat-pump-vs-furnace-vs-boiler("히트펌프가 2.8배 쌈" → 실제 **동률**), 루이지애나 "전기저항이 가스보다 쌈"(틀림 — 전기저항이 95% 가스를 이기려면 6¢/kWh 미만 필요). electric-vs-gas-dryer 무배기 건조기 "$0.046/load"(→ $0.63~0.72, 결론도 반대).
- **"미국 평균 16¢/kWh" 잔존** 정리: space-heater 블로그(수치 전부 재계산), ac-running-cost(3개월 시즌 합계가 30일치로 계산돼 있던 산술 오류도 수정), ceiling-fan-vs-ac, ev-vs-gas-car, glossary 2곳. 전부 해당 페이지 계산기 기본값과 일치시킴.
- **25C 세액공제를 현행처럼 쓴 곳 17건** 정리(2025-12-31 종료). 13개 파일. 특히 틀린 것: appliance-energy-cost "히트펌프 건조기 $840 IRA 세액공제"(건조기는 원래 25C 대상 아님, $840은 HEEHRA 리베이트), compare 허브 "히트펌프 건조기는 30% IRA 세액공제 대상". **HEEHRA(소득 기준 주 리베이트)와 25C(세액공제)를 혼동하지 말 것.**

## 0-N5. ⏸ 의도적으로 남긴 것 1건 (진단 완료, 다음 세션 대상)

**tools/hot-tub-running-cost** — 본문 "$36~50/월 @13~16¢"와 계산기 기본값(인플레이터블 $80/월, 대형 빌트인 $143/월)이 2~3배 어긋남. 원인은 요금이 아니라 **계산기 기본값**(히터 30% 듀티 24시간 + 1,200W 펌프 4시간 — 인플레이터블의 순환펌프는 ~100W대). 요금 라벨만 바꾸면 틀린 숫자를 덮는 것이라 **손대지 않았다.** 신뢰할 소스(CEC Title 20 포터블 스파 대기전력 기준 등)로 듀티·펌프 기본값을 정한 뒤 본문과 함께 한 번에 고칠 것. 트래픽은 미미(GSC 10노출 @88, Bing 없음)하나 겨울 쿼리("are hot tubs expensive to run")라 시즌 전에 처리 권장.

## 0-N6. 다음 세션

1. **물 두 페이지 CTR 재측정** (기준 0.92% / 0.25%). ★ 이제 water-usage 계산기가 정상 결과를 내므로 **체류·전환 지표도 함께** 볼 것 — 이전엔 모든 사용자가 "평균 800갤런 초과"를 봤다.
2. heating-cost-by-fuel 유입 쿼리 주간 확인 계속. 천장 높이 쿼리 CTR 변화 확인. **캐나다 쿼리 다수**(halifax, nova scotia, winnipeg, edmonton, vernon bc) — 단위(GJ/리터/CAD)가 달라 현재 미대응. 비중이 더 커지면 검토하되 RPM이 미국보다 낮으니 우선순위는 낮게.
3. hot-tub 기본값 수정(0-N5).
4. 표준 검증에 **전 계산기 기본값 실행** 추가 (아래 스크립트).

### 전 계산기 실행 스크립트 (매 세션 재생성)
```js
// run.js — node run.js <file.html> <fnName> ['{"id":"override"}']
// 페이지의 input value / select selected 를 그대로 읽어 DOM 스텁으로 계산 함수를 실행하고 결과 텍스트를 출력
const fs=require('fs');const [,,file,fn,ov]=process.argv;const html=fs.readFileSync(file,'utf8');const vals={};
for(const m of html.matchAll(/<input[^>]*>/g)){const t=m[0];const id=(t.match(/id="([^"]+)"/)||[])[1];const v=(t.match(/value="([^"]*)"/)||[])[1];if(id)vals[id]=v??'';}
for(const m of html.matchAll(/<select[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)){vals[m[1]]=(m[2].match(/<option[^>]*value="([^"]*)"[^>]*selected/)||m[2].match(/<option[^>]*value="([^"]*)"/)||[])[1];}
if(ov)Object.assign(vals,JSON.parse(ov));const els={};
const mk=id=>els[id]||(els[id]={id,get value(){return vals[id]},set value(v){vals[id]=v},textContent:'',innerHTML:'',style:{},classList:{add(){},remove(){},toggle(){}},scrollIntoView(){},addEventListener(){}});
global.document={getElementById:mk,querySelector:()=>mk('_q'),querySelectorAll:()=>[],addEventListener(){}};global.window=global;
eval([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n'));eval(fn+'()');
for(const k in els){const t=(els[k].textContent||els[k].innerHTML).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();if(t)console.log(k,':',t.slice(0,300));}
```
루프: `for f in tools/*.html compare/*.html; do for fn in $(grep -oE 'onclick="[a-zA-Z]+\(\)"' $f | sed -E 's/onclick="([a-zA-Z]+)\(\)"/\1/' | sort -u); do node run.js $f $fn; done; done`
추가로 **input 기본값이 자기 min/max 범위를 벗어나는지** 검사하면 `value="70"` 류를 즉시 잡는다.

---

# EcoEnergyCalc 인수인계 — v33 세션 (2026-11-02, 주간 데이터)

## 0-O1. 📈 GA 거의 2배 + 구글 첫 클릭

| | Google (GSC 3개월) | Bing (주간 페이지 합계) |
|---|---|---|
| 노출 | 703 | **5,052** |
| **클릭** | **1 (사상 첫 클릭)** | **156** |
| 평균 순위 | 70~77위 | 5~6위 |

- GA(8/24~9/20): 활성 **613명**(전 357, **+72%**), 이벤트 2,666. Bing계열 263세션(bing 125 + ddg 91 + yahoo 25 + ecosia 22).
- **`heating-cost-by-fuel`이 Bing 604노출/33클릭으로 클릭 1위.** 2주 전 183/9 → v30 지역 프리셋 + 난방 시즌 진입 효과. **v30 작업이 명확히 통했다.**
- `ai-water-footprint-calculator` 252노출 @4.26 상승 중 — 점검 결과 이미 완비(Gemini 0.26/ChatGPT 0.32/UC Riverside 500mL 해설), 추가 작업 불필요.

## 0-O2. ✅ v33 작업: 물 클러스터 CTR 누수 수정 (커밋 `cad54eb`) — 파일 148 유지

### 발견: 5~6위인데 CTR이 비정상적으로 낮았다
- `tools/water-usage.html`: **2,176노출(사이트 최대) / 20클릭 = 0.92%** @5.97
- `blog/how-much-water-does-a-washing-machine-use.html`: **404노출 / 1클릭 = 0.25%** @5.70
- 5~6위면 3~5%가 정상. → **순위는 이미 얻었는데 클릭을 흘리고 있었다.** 가장 싼 성장 지점.

### 원인 2가지 (다음에도 쓸 진단법)
1. **쿼리 의도와 스니펫 불일치.** 물 노출의 64%가 세탁기 쿼리인데 클릭은 37%뿐(CTR 5.8% vs 가구 쿼리 14%). 세탁기 쿼리를 까보니 **브랜드·모델 특정**이었다: `bosch 5000`, `ifb 8kg`, `ge top loading`, `14 year old oil top loading`, `hoover 700l`, `semi automatic`. 우리 스니펫은 "표준 세탁기 40~45갤런" → 자기 기계를 찾는 사람이 건너뜀.
2. **제로클릭 설명문.** 두 페이지 설명문이 답을 스니펫에서 전부 줬다("4인 가족 300~400갤런", "표준 40~45갤런"). 검색자가 클릭 없이 만족하고 떠남.

### 조치
**① `washing-machine-water-usage`에 IWF 모드 추가** (기존 계산기 로직 무수정, 별도 블록)
- IWF(통합물계수) = 사이클당 갤런 ÷ 용량(cu ft). **미국에서 판매된 모든 모델의 공식 수치가 공개 DB에 있다.**
- **브랜드별 사양을 지어내지 않았다.** 대신 "당신 모델의 정확한 수치 찾는 법"을 제공 → 정직하고, 어떤 브랜드든 커버.
- ★ **경쟁 차별화**: 대부분 ENERGY STAR Product Finder만 안내하는데 그건 **인증 모델만** 나온다. **DOE CCMS 데이터베이스**(regulations.doe.gov)는 비인증 구형 모델까지 전부 커버 → "14년 된 탑로더" 쿼리에 답할 수 있는 건 이쪽뿐. (GE 공식 지원 페이지도 이걸 안내)
- 기준치는 **EPA 문서로 확인**: 연방 최소 전면 4.7 / 상부 6.5, ENERGY STAR 전면 3.2 / 상부 4.3.
- ⚠️ **2026 강화설(3.0/4.0)은 단일 비공식 출처라 인용하지 않았다.** 대신 "최신 기준은 energystar.gov 확인"으로 처리. **확인되면 갱신할 것.**
- 검증: **실제 LG WM9900H (IWF 2.6 × 5.8 cu ft) → 15.1갤런**, ENERGY STAR 공개치 연 4,418갤런과 일치.
- 2015년 이전 모델은 구 WF 지표, 2011년 이전은 수치가 없을 수 있음을 명시.

**② 블로그에 "정확한 모델 찾는 법" 섹션 신설 + 설명문 교체.**
**③ `water-usage` 설명문 교체** — 유입 쿼리 다수가 "6,000갤런이 2인 가구에 정상인가" 류라 "우리 집이 정상인가" 의도로 맞춤.

**설명문 교체 원칙 (유지할 것)**: 답을 숨겨서 클릭을 유도하는 게 아니라, **페이지의 실제 가치(개인화)를 드러내는 방향.** 전국 평균은 우리가 제공하는 것 중 가장 덜 유용한 정보다. 페이지가 약속을 실제로 지키는 경우에만 이 방식을 쓸 것.

### 측정 계획
**2~3주 뒤 두 페이지의 CTR을 재확인할 것.** water-usage 0.92%, 세탁기 블로그 0.25%가 기준선. 설명문 변경 효과는 Bing 재크롤 후에 나타난다. 개선되면 이 진단법(고노출·저CTR 페이지 → 쿼리 의도 분해 → 스니펫 교정)을 다른 페이지에도 적용.

## 0-O3. 색인 (사용자 제공, 2026-09-21)

- 발견-미크롤 **6건으로 감소**(전주 10건). **v28/v29 신규 4건이 목록에서 빠짐**(is-an-electric-blanket, why-is-my-heat-pump, heat-pump-aux-heat-calculator, personal-heating) → 크롤 진행.
- 남은 것: v29 compare 2건(aux-vs-emergency, electric-blanket-vs-space-heater, 3주차라 정상) + 장기 잔존 4건(ai-data-centers, gas-dryer-vs-heat-pump, solar-shingles, ai-carbon-footprint).
- **"구글 색인에 리소스 쓰지 않는다" 판단이 또 한 번 옳았다** — 방치해도 진행 중이고, 구글 첫 클릭도 나왔다.

## 0-O4. 다음 세션

1. **물 두 페이지 CTR 재측정** (기준선 0.92% / 0.25%)
2. **heating-cost-by-fuel이 클릭 1위 = 현재 최대 수익 페이지.** 난방 시즌 피크(12~1월)까지 이 페이지를 계속 방어·보강할 것. 유입 쿼리를 매주 확인.
3. 난방 시즌 4종(v28/v29/v31/v30) 측정 — v30은 이미 대성공 확인.

---

# EcoEnergyCalc 인수인계 — v32 세션 (2026-10-26, 주간 데이터)

## 0-P1. 📈 Bing 클릭이 8배로 — 주별 6 → 21 → 23 → 24 → **50**

| | Google (GSC 3개월) | Bing (32일) |
|---|---|---|
| 노출 | 659 | **5,684** |
| **클릭** | **0** | **124** |
| 평균 순위 | 70~77위 | 5~6위 |

- 주별 클릭 추이가 핵심: **6 → 21 → 23 → 24 → 50(주37).** 최근 7일만 1,575노출/51클릭.
- GA(8/17~9/13): 활성 **357명**(전 268), 이벤트 1,672. Bing계열 218세션(bing 102 + ddg 76 + ecosia 21 + yahoo 19).
- **google/organic이 처음으로 1 기록.** 0에서 벗어난 첫 신호이나 아직 의미 부여할 수준은 아님.
- **GA 3위 = `heating-cost-by-fuel` 36뷰/32명(전주 24뷰) — v30 지역 프리셋 작업 후 50% 상승. 효과 확인됨.** GA 1위는 여전히 driving-vs-flying(52뷰), v27 모델 수정 이후 계속 선두.

## 0-P2. ⚠️ v32는 신규 클러스터를 만들지 않았다 — 판단 근거 (중요)

세 가지를 검토하고 전부 기각했다. **같은 판단을 반복하지 않도록 근거를 남긴다.**

**1) 이번 주 Bing 자료에 키워드·페이지 리포트가 없었다.** 일별 총계(`SearchPerformanceOverview`)만 업로드돼 실증 기반 타겟팅이 불가능했다. → **다음 세션에 `KeywordReport`와 `PageTrafficReport`를 함께 요청할 것.** 이 둘이 없으면 우리 주력 채널을 못 본다.

**2) GSC 최대 수요인 태양광 CO2 클러스터는 온페이지로 풀 문제가 아니다.**
- 쿼리 6종 합계 **142노출**: `solar panel carbon offset calculator` 34@83.9, `solar panels carbon footprint calculator` 31@84.2, `solar carbon footprint calculator` 30@94.7, `solar carbon offset calculator` 21@85.4, `co2 emission reduction with solar calculator` 15@84.9, `solar co2 offset calculator` 11@94.1
- **점검 결과 `tools/solar-co2-offset-calculator.html`에 결함이 없다**: 일조 지역 + 전력망 지역 셀렉터 둘 다 있고, 본문도 eGRID 지역계수·탄소 회수기간(1~4년)·탄소 크레딧 구분까지 다룸. title/desc도 v20에서 이미 정렬됨.
- 84~95위는 **사이트 전체 구글 순위(70~85)와 같은 수준**이다. 페이지 문제가 아니라 도메인 권위 문제. v20에서 홈 앵커 수정도 이미 시도했고 효과 없었음.
- → **이 클러스터를 다시 "고칠 것"으로 올리지 말 것.** 구글 권위가 올라오면 자연히 따라온다.

**3) 겨울 단전 유예(winter shutoff moratorium)는 의도적으로 진입하지 않았다.**
- 커버리지 0건(`moratorium`/`arrears`/`past due`)이고 시즌상 타이밍도 최적이었으나 **기각.**
- 이유: **법률·복지 영역**이고 주별로 매년 바뀐다. LIHEAP Clearinghouse(liheapch.acf.gov)와 주 법률구조 사이트가 정본이다. 우리는 50개 주 유예 날짜·소득기준을 최신으로 유지할 수단이 없고, **틀리면 취약가구가 난방을 잃는다.**
- 우리 원칙과도 일치한다(v26 RUBS 계산기에 "산술을 검증하지 법을 판단하지 않는다"고 명시한 것과 같은 선). **다음 세션에서도 이 판단을 유지할 것.**

## 0-P3. ✅ v32 작업: 난방 페이지에 요금 지원 안내 (커밋 `50ce4c5`) — 파일 148 유지

위 3번의 책임 있는 최소 조치. 난방비를 계산하고 "못 내겠다"가 되는 사용자를 빈손으로 돌려보내지 않기 위해 `tools/heating-cost-by-fuel.html`과 `blog/how-to-lower-your-heating-bill.html`에 지원 안내 섹션 추가.

**서술 원칙 (유지할 것)**:
- LIHEAP 존재, crisis 구성요소(단전 임박·연료 소진 시), 의료적 필요 보호, 대부분 한랭주의 동절기 단전 제한을 **일반론으로만** 서술
- **날짜·소득기준은 의도적으로 미기재.** 낡은 수치가 사람 난방을 끊을 수 있다는 이유를 본문에 명시함
- LIHEAP Clearinghouse와 주 PUC를 정본으로 안내
- 실무 포인트 2개: **단전 유예는 채무 면제가 아니다**(청구는 계속 쌓임), **연체 전에 전화하는 편이 분할납부 협상이 쉽다**

## 0-P4. 색인 (사용자 제공, 2026-09-14)

- 크롤됐으나 미색인 1건: `water-bill-benchmark-calculator`(9/05 크롤)
- 발견-미크롤 10건 중 **6건이 v28/v29 신규**(electric blanket 2, heat pump aux 3, personal heating 1) — 생성 1~3주차라 **정상 진행**
- 장기 미크롤 잔존 4건: `why-electric-bills-are-rising-ai-data-centers`, `gas-dryer-vs-heat-pump-dryer`, `solar-shingles-vs-solar-panels`, `ai-carbon-footprint-calculator`
- **`community-solar-vs-rooftop-solar`와 `tankless-vs-tank-water-heater`는 목록에서 빠짐** — 다음 단계로 이동. v30에서 확인한 "방치해도 시간이 지나면 진행된다"가 재확인됨. **구글 색인에 리소스 쓰지 않는 판단 유지.**

## 0-P5. 다음 세션

1. **Bing KeywordReport·PageTrafficReport를 꼭 받을 것** (0-P2 참조)
2. **난방 시즌 4종**(v28 개인난방, v29 AUX, v31 정전냉각, v30 지역 프리셋)을 11~12월 데이터로 함께 측정. v30은 이미 +50% 확인됨.
3. `home carbon footprint calculator`는 v27부터 계속 후보로 남아 있으나 Bing 키워드 데이터 없이는 판단 보류.

---

# EcoEnergyCalc 인수인계 — v31 세션 (2026-10-19)

## 0-Q. ✅ v31 신규 클러스터: 정전 시 주택 냉각 타임라인 — 커밋 `d10b6f3`, 146 → 148파일

**GSC 밖 탐색.** 2026 겨울 대비 보도(Generac 발표, NOAA 겨울 전망, 유틸리티 경보)에서 "난방이 멈추면 얼마나 버티나"가 반복 등장. 커버리지 `heat loss rate` / `cooldown` / `power goes out` **전부 0건**.

### ⭐ 경쟁 회피 장치 — 같은 렌즈가 4번째로 통했다
경쟁이 **전부 HVAC·배관 업체 리드젠**(One Hour Heating, Aire Serv, Arlinghaus, Ostrom, Naughton, Access Heating). v23(공급사 제휴) → v26(부동산관리 SW) → v29(HVAC 리드젠) → v31. **"업계용만 있고 소비자용 계산기가 없는 영역" 렌즈는 이제 검증된 발굴 공식이다.**

결정적 발견: **이들의 답이 서로 다르다.** "6~10시간"(One Hour), "8~12"(Aire Serv), "12~24"(WRAL), "보통 24시간 내"(Naughton). 그리고 **아무도 단열 수준과 외기온도를 묻지 않는다** — 결과를 지배하는 두 변수를 전부 생략.

### 차별화 3가지 (유지할 포지션)
1. **뉴턴 냉각법칙 기반 실제 계산.** 시정수(τ)를 건축 연대별 5단계(10/15/22/32/45h)로 두고 풍속 보정(×1.0/0.85/0.72).
   - **검증이 핵심**: 평균집·외기 20°F에서 55°F까지 **6.9시간** → 업체들의 "6~10시간"을 정확히 재현. 즉 모델이 그들 주장과 일치하면서, **동시에 실제 범위가 2.1h(낡은집·0°F)~28.1h(고성능·40°F)임을 드러낸다.** "6~24시간"이 가리고 있던 것.
2. **예열 효과 정량화** — 68→75°F로 미리 올리면 평균집 기준 **+3.0시간** 확보(검산 일치). 무료이고 실행 가능한데 아무도 수치로 안 줌.
3. **임계온도 4단계**(60°F 결로 / 55°F 배관 / 50°F 저체온 / 40°F 거주불가)를 **v28 개인난방 계산기와 동일 기준으로 통일.** 클러스터 간 일관성 유지 — 앞으로 온도 임계값을 쓸 땐 이 4단계를 재사용할 것.

### ★ 안전장치 (절대 톤 낮추지 말 것)
이 주제는 사람이 죽는 영역이다. 다음을 유지할 것:
- **발전기 실내·차고 금지, 백피드 금지, 오븐·그릴 난방 금지, CO 경보기 권고**를 툴·블로그 양쪽에 명시
- **"배관은 온도조절기보다 차갑다"** — 실제 터지는 배관은 외벽·크롤스페이스·다락이라 실내 타임라인보다 먼저(4~6h) 언다는 점을 **결과문에도** 넣어 오독 방지
- **"40°F 이하면 나가라, 대피소 가는 건 실패가 아니다"** 명시
- 계산기 한계(단일 공간 가정, τ는 연대별 추정치이지 실측 아님) 결과문에 기재

### 구성
`tools/power-outage-house-cooling-calculator.html` / `blog/how-long-will-my-house-stay-warm-without-power.html`
compare는 만들지 않음 — 기존 `compare/solar-vs-generator.html`이 백업전원 비교를 이미 담당하므로 카니발 방지. 대신 양방향 링크로 연결.

### 부수 효과
단열의 **"정전 회복력"** 가치를 명시했다 — 페이백 계산에 안 잡히는 편익이라 `insulation-savings`에 새 각도를 준다. 향후 단열 콘텐츠에서 재사용 가능.

### 계절성
v28 개인난방, v29 AUX와 함께 **난방 시즌 3종 세트**가 됐다. 이벤트성(한파·정전 발생 시 급증)이라 **11~2월 데이터로 함께 측정할 것.** 지금 심는 게 타이밍상 맞다.

---

# EcoEnergyCalc 인수인계 — v30 세션 (2026-10-12, 주간 데이터)

## 0-R1. 📈 Bing 2,758노출 / 70클릭 (전주 1,534/41)

| | Google (GSC 3개월) | Bing (주간) |
|---|---|---|
| 노출 | 577 | **2,758** |
| **클릭** | **0** | **70** |
| 평균 순위 | 68~77위 | **5~6위** |
| CTR | 0% | **10.57%** |

- GA(8/10~9/06): 활성 **268명**(전 214), 이벤트 1,322. bing 79 + duckduckgo 78 = 157+ 세션. **google/organic 0 유지.**
- Bing 최대 자산 `tools/water-usage.html` **1,368노출/12클릭**. 2위 washing-machine-water-usage 384/7, 3위 how-much-water-does-a-washing-machine-use 229.
- **GA 1위 페이지는 `compare/driving-vs-flying-carbon`(53뷰/39명)** — v27에서 모델 결함을 고친 그 페이지. Bing에서도 64노출/11클릭 @3.11로 CTR 최고. 수정이 통했다는 신호.

## 0-R2. ✅ v30 작업: 급등 자산 보강 (커밋 `77cfc16`) — 신규 없음, 파일 146 유지

### `tools/heating-cost-by-fuel.html`에 지역별 연료가 프리셋 추가
**이 도구가 급등했다**: Bing 183노출/**9클릭** @4.93위(전주 14/1), GA 4위 페이지(24뷰/21명). 난방 시즌 진입 신호.

**갭**: 유입 쿼리가 명확히 **지역 특정**인데 도구는 4개 연료가를 수동 입력만 받았음 — 자기 프로판·오일 가격을 모르는 사용자가 답을 못 얻고 있었다.
- `which is cheaper in 11975 - propane or natural gas or electric heat?` (ZIP, 클릭 발생)
- `heating a home in longview wa which is more expensive natural gas or electricity`
- `average monthly heating bills across new york counties. compare oil, gas, and heat pump`
- `cheapest home heating oil vs propane vs electric` (**2클릭 @2위**)

**조치**: 지역 선택(Northeast/Midwest/South/West) 시 4개 연료가 자동 입력.

**★ 차별화 근거 — 지역 편차가 순위를 뒤집는다** (실측 확인, 본문에 명시):
- 프로판 동부 $3.26/gal vs 중서부 $1.96/gal = **동일 연료 66% 차이**
- 동일 조건(1,800sqft, cold)에서 **동북부는 오일($1,648) < 프로판($2,272)인데 중서부는 프로판($1,377) < 오일($1,477)로 역전**
- 남부는 히트펌프 $1,007 ≈ 가스 $1,008로 사실상 동률
- → "한 지역용 조언이 다른 지역에선 틀리다". 전국 평균만 제시하는 경쟁사와의 차별점.

**안전장치**: 프리셋은 출발점이지 견적이 아님을 라벨·안내문·본문 **3곳**에 명시하고 "반드시 본인 청구서로 덮어쓰라"고 반복. 지역 내 편차도 크다는 점 기재. **이 문구들 유지할 것.**

## 0-R3. ✅ 색인 — 4주 정체가 드디어 풀렸다

- **`water-bill-benchmark-calculator`가 `1970-01-01`(미크롤) → `2026-09-05` 크롤됨.** v21에 만들어 4주 넘게 정체돼 있던 페이지.
- **미크롤 목록에서 빠진 것**: `community-solar-vs-rooftop-solar`, `tankless-vs-tank-water-heater` — 다음 버킷으로 이동한 것으로 보임.
- 현재 "발견됨-미크롤"은 대부분 **v28/v29 신규**(electric blanket, heat pump aux 계열)로, 생성 1~2주차라 정상.
- → **v24~v27에서 "구글에 리소스 쓰지 말 것"이라 판단했는데, 방치해도 시간이 지나면 크롤이 진행된다는 게 확인됐다.** 이 판단 유지. 별도 조치 불필요.

## 0-R4. ⚠️ 운영 메모: 토큰이 세션 중간에 revoke될 수 있음

v30 세션에서 작업 도중 토큰이 401로 죽었다(사용자가 실수로 revoke). **로컬 커밋은 살아있었고 새 토큰으로 remote만 재설정해 푸시 성공.**
```
git remote set-url origin https://<NEW_TOKEN>@github.com/canghun13/ecoenergycalc.git
git push origin main
```
→ 푸시 실패 시 작업을 다시 하지 말 것. `git log`로 로컬 커밋 확인 후 remote만 갈아끼우면 된다.

## 0-R5. 다음 세션 후보

1. **`home carbon footprint calculator` 3클릭 @6위** — 여전히 단일 최다 클릭 키워드. v27부터 계속 후보로 남아있음. 순위를 올리면 바로 먹히는 자리.
2. **난방 시즌이 시작됐다** — heating-cost-by-fuel, heating-vs-cooling(33/3), v29 AUX 클러스터, v28 개인난방이 모두 11~2월에 피크. **다음 2~3주 데이터로 이 4개를 함께 측정할 것.**
3. 물 클러스터는 여전히 압도적 1위(1,368노출)이므로 계속 방어.

---

# EcoEnergyCalc 인수인계 — v29 세션 (2026-10-05)

## 0-S. ✅ v29 신규 클러스터: 히트펌프 보조열(AUX) — 커밋 `43b7172`, 143 → 146파일

**GSC 밖 탐색.** 2026 겨울 요금 보도에서 *"히트펌프 소유자가 한파에 보조 전기열이 켜지면서 특히 크게 당했다"*는 구체적 신호를 포착.

### 중복 확인
`auxiliary heat` / `aux heat` / `emergency heat` / `heat strip` / `balance point` **전부 0건**. **히트펌프 페이지가 이미 4개나 있었는데 정작 요금 폭탄의 실제 원인이 누락돼 있었음** — 기존 클러스터에 구멍이 나 있는 패턴이니, 다음에도 "우리가 이미 다루는 주제인데 핵심 메커니즘이 빠져 있지 않은가"를 점검할 것.

### 경쟁 회피 장치 (유지할 포지션)
경쟁은 **전부 HVAC 업체·전기조합 리드젠 페이지**(Craighead Electric, Jackson EMC, Watkins, tbyrd, Charlotte Comfort 등 — 하나같이 "전화주세요"로 끝남). 전부 "AUX는 2~5배 비싸다"고만 하고 **계산기가 없음.**
→ **v23(공급사 제휴만 존재), v26(부동산관리 SW만 존재)과 동일한 "업계용만 있고 소비자용 없음" 비대칭. 이 렌즈가 세 번째로 통했다.**

1. **실제 금액 산출** — 스마트 온도조절기(Ecobee/Nest)가 보고하는 aux 런타임 시간을 입력받음. 60h/10kW → 추가 **$108**. 정상 4kW $0.72/h vs aux 14kW $2.52/h = **3.5배**.
2. **진단 기능** — aux가 난방시간의 몇 %인지로 3단계 판정(18% 정상 / 57% 이상징후 / EM heat 사용 시 별도 경고). "설정 문제인가 고장인가"를 구분. 원인을 빈도순 제시(온도조절기 lockout 미설정 > 과도한 setback > 냉매 부족 > 제상 고장 > 리버싱밸브 고착).
3. **AUX vs EM heat 반직관 정량화** — EM이 전력은 **덜** 쓰는데($1.80/h vs $2.52/h) 열 단위당은 **더** 비쌈($0.18 vs $0.12). 히트펌프를 꺼버리기 때문. 경쟁사는 "더 비싸다"고만 하고 이유를 수치로 안 보여줌.

### ★★ 자체 조언 정정 (무결성 — 중요)
**v28에서 만든 `personal-heating-savings-calculator`가 DOE 기준 "7~10°F setback"을 권하는데, 이는 furnace 전제라 히트펌프+저항열 사용자에게는 역효과다.** 깊은 setback → 회복 시 strips 작동 → setback으로 아낀 것보다 더 지출. 계산기 note와 `best-thermostat-settings-to-save-money` 본문에 **"히트펌프는 2~3°F"** 경고를 추가했다.
→ **교훈: 신규 클러스터가 기존 조언의 결함을 드러낼 수 있다. 새 주제를 팔 때 기존 페이지가 그 주제와 모순되지 않는지 반드시 역방향으로 점검할 것.** (v27의 driving-vs-flying 모델 결함 발견과 같은 계열)

### 구성
`tools/heat-pump-aux-heat-calculator.html` / `blog/why-is-my-heat-pump-electric-bill-so-high.html` / `compare/auxiliary-heat-vs-emergency-heat.html`

### 계절성
난방 시즌(11~2월) 한파 때 검색이 몰리는 **이벤트성 쿼리**다. v28 개인난방과 함께 11~12월 데이터로 측정할 것. 지금 심어두는 게 타이밍상 맞다.

### 균형 서술 (유지할 것)
"제대로 설정된 히트펌프는 여전히 저항열보다 훨씬 싸고 대부분 지역에서 가스와 경쟁력 있다 — 문제는 strips가 필요 이상으로 도는 것이지 히트펌프 개념의 실패가 아니다"를 블로그에 명시했다. 요금 충격을 겪은 사용자가 히트펌프 자체를 후회하게 만들지 않도록 한 장치이니 유지할 것.

---

# EcoEnergyCalc 인수인계 — v28 세션 (2026-09-28)

## 0-T. ✅ v28 신규 클러스터: 개인난방(Personal Heating) — 커밋 `34de6ed`, 140 → 143파일

**GSC 밖 탐색.** 후보 여럿(셉틱·우물 설치비, 수영장 물, 홈오피스, 썸프펌프)을 경쟁·코어 적합성으로 걸러 선정. `electric blanket`/`heated blanket`/`portable heater`가 **사이트 전체 0건**이면서 난방비 상승기와 맞물린 "heat the person, not the house" 각도.

### 중복 확인
- 개인난방 기기류 0건.
- `blog/best-thermostat-settings-to-save-money.html`이 setback을 산문으로 다루지만 **계산기 없음**(`calc-box` 0). 카니발 없이 보완재로 성립하며, 이 블로그 본문에서 신규 툴로 역링크 추가함.

### ⭐ 경쟁 회피 장치 (유지할 포지션)
경쟁은 heavy하지만 **거의 전부 영국**(Uswitch, MoneySuperMarket, EDF, VonHaus, NimbleFins, ClearScore) — 펜스·Ofgem 요금상한 기준이라 미국 사용자에게 사실상 무용. 미국 콘텐츠는 얇고 요금도 낡음($0.12/kWh 등).
1. **미국 단위·2026 요금**(18.4¢/kWh, therm, °F) — 영국 지배 니치에 대한 근본 차별. **"경쟁이 많아 보여도 시장(국가)이 다르면 비어 있다"는 새 발굴 렌즈. v26의 '업계용만 있고 소비자용 없음' 렌즈와 함께 재사용할 것.**
2. **순 계산: setback 절감 − 기기 전기료.** 경쟁은 전부 "기기가 시간당 2센트"까지만 계산하고 멈춤. 실제 결정은 "온도를 몇 도 내릴 수 있나"인데 아무도 답을 안 함. DOE 1%/°F 기준으로 순액 산출(담요 $22 지출 vs setback $84 절감 = 순 $62). **"담요 사고 온도 안 내리면 $22 손해"라는 실패 모드를 전면 배치.**
3. **안전 하한 3단계** — 55°F 동파 / 60°F 결로·곰팡이 / 64°F WHO 최소(영유아·고령자 68°F). 영국 경쟁 글들은 곰팡이를 언급만 하고 임계값을 안 줌. 입력 설정온도에 따라 계산기가 자동 경고(52/58/62/66°F 4단계 전부 발화 검증 완료).

### 정직성 장치 (건드리지 말 것)
- **개인난방은 "더 추운 집을 감수해서 아끼는 것"**이고 단열은 그 트레이드오프 없이 아낀다는 점을 명시, `insulation-savings`로 연결.
- **공간히터는 가스·히트펌프 중앙난방 대비 BTU당 약 3배 비싼 연료**라는 점을 compare에 명시 — 경쟁이 "100% 효율"로 뭉개는 지점. 단 전기저항 중앙난방이면 정직하게 역전됨을 계산기가 보여줌.

### 검증
전 계산기 node 실행 + 수동 교차검산 일치. **두 계산기가 독립 경로로 담요 순 $62를 동일 산출.** 공간히터는 표준조건 순 −$204이나 전기저항난방+큰 setback($3,000/18°F)에서 +$28로 역전.

### 구성
`tools/personal-heating-savings-calculator.html` / `blog/is-an-electric-blanket-cheaper-than-heating.html` / `compare/electric-blanket-vs-space-heater.html`

### 계절성 참고
이 클러스터는 **북반구 난방 시즌(10~3월)에 트래픽이 집중**된다. 지금 심는 게 타이밍상 맞고, 효과 측정은 11~12월 데이터로 할 것. 여름에 성과가 낮다고 실패로 판단하지 말 것.

---

# EcoEnergyCalc 인수인계 — v27 세션 (2026-09-21, 주간 데이터)

## 0-U1. 📈 Bing 또 2배 — 1,534노출 / 41클릭

| | Google (GSC 3개월) | Bing (주간) |
|---|---|---|
| 노출 | 469 | **1,534** (전주 977) |
| **클릭** | **0** | **41** (전주 20) |
| 평균 순위 | 68~74위 | **5~6위** |

- GA(8/03~8/30): 활성 214명(전 135), 이벤트 1,176. **Bing계열 155세션**(bing 61 + ddg 61 + ecosia 21 + yahoo 12) — 전주 72에서 또 2배. **google/organic 0 유지.**
- Bing 최대 자산: `tools/water-usage.html` **771노출/10클릭**. 2위 washing-machine-water-usage 197, 3위 how-much-water-does-a-washing-machine-use 126.
- **v26 신규 3개 클러스터 전부 GA에 등장 시작**(RUBS 툴·compare, 발코니, 화로 각 1~3뷰). 색인·노출까지는 시간이 더 필요.
- 단일 최다 클릭 키워드: **`home carbon footprint calculator` 3클릭 @6위** → `tools/home-carbon-footprint.html`. 순위를 올리면 바로 먹히는 자리이니 다음 세션 후보.

## 0-U2. ✅ v27 작업: 최고 전환 자산 보강 (커밋 `88a043a`) — 신규 없음, 파일 수 140 유지

이번 주는 **신규를 만들지 않고 기존 자산의 결함을 고쳤다.** 근거는 아래.

### ⚠️ `compare/driving-vs-flying-carbon.html` 모델 결함 발견·수정 (중요)
이 페이지는 **Bing 38노출/7클릭(CTR 18.4%, 사이트 최고)이자 GA 2위 페이지(46뷰/33명)**인 최고 전환 자산인데, **계산기가 틀려 있었다.**
- 비행 계수가 거리와 무관한 고정값(255g/pass-mile)이라 **200마일이든 3,000마일이든 승자가 동일**했음. 그런데 같은 페이지 본문은 "이착륙이 단거리 연료의 25~40%"라고 서술 — **본문과 모델이 정면 모순**.
- 거리 의존 모델로 교체: **이착륙 고정분 32,250g/승객/사이클 + 순항 215g/pass-mile**. 본문 서술에 맞게 보정했고(500마일 이착륙 비중 23%, 200마일 43%), 800마일 실효계수가 기존 255g와 일치해 연속성 유지.
- 좌석등급을 절대값 → **배수(1 / 1.49 / 2.24)**로 변경해 거리 모델과 결합.
- **손익분기 거리 신규 출력.** Bing 쿼리가 정확히 이걸 묻는다: `driving versus flying for a long trip which is less emmitting?`, `co2 of flying per mile vs driving (assume car is 45 mpg)`.
- 검증: 20mpg 1인 → 141마일, 30mpg 1인 → 397마일, 45mpg 1인 및 2인 이상 → 전 거리 운전 우세.
- **본문 정정**: "300마일 미만은 탑승인원과 무관하게 운전 승리"는 모델과 배치(1인 SUV는 140마일에서도 비행 유리). "탑승인원이 거리보다 중요하다"로 재작성.
- ⚠️ **교훈: 잘 팔리는 페이지일수록 계산 로직을 한 번 검산할 것.** 이 결함은 노출 상위 페이지에 수개월간 있었다.

### `tools/dryer-energy-cost.html` 시간당 비용 추가
v24가 남긴 "건조기 CTR 0 = title 문제 가능성"을 재검증한 결과 **title/description은 쿼리와 잘 맞음(CTR 문제 아님)**. 실제 갭은 쿼리가 **시간 단위**로 들어온다는 것: `run a dryer for 140 minutes`, `15 hours a month`, `220 volts dryer cost to run for a hour time`(클릭 발생). 분당 입력은 받으면서 시간당 출력이 없었음 → 행 추가(검산 $0.90/h 일치).

## 0-U3. 진입하지 않기로 판단한 건

**수영장 물 사용** — Bing에 `estate in bryn mawr pa have a pool` 등 쿼리가 있고 사이트 커버리지 0건이지만, larryspool(증발·급수 계산기 2종), completecalculators, cal87 등 **풀 전문 사이트가 이미 성숙하게 운영 중**이고 우리 코어(에너지·기후)도 아님. 무리한 진입 안 함. 다음 세션에서도 같은 판단 유지 권장.

## 0-U4. 색인 (사용자 제공 기준, 2026-08-31)

- **미크롤 7건 변화 없음**(4주째): why-electric-bills-are-rising-ai-data-centers, community-solar-vs-rooftop-solar, gas-dryer-vs-heat-pump-dryer, solar-shingles-vs-solar-panels, tankless-vs-tank-water-heater, ai-carbon-footprint-calculator, water-bill-benchmark-calculator
- 크롤됐으나 미색인 1건: `bill-increase-breakdown-calculator`(8/22 크롤)
- **v24의 판단 유지**: 이 중 일부는 Bing에서 이미 노출·클릭 중(ai-carbon-footprint 12노출/1클릭). **구글 색인에 리소스 쓰지 말 것.**

---

# EcoEnergyCalc 인수인계 — v26 세션 (2026-09-14)

## 0-V. ✅ v26 신규 클러스터: 아파트 유틸리티 배분(RUBS) — 커밋 `487c025`, 137 → 140파일

**GSC 밖 탐색.** 레딧·지역뉴스의 세입자 사례에서 발굴: 미시간 세입자가 공용 지하실(집주인이 히터 틀고 TV 보던 공간)이 **본인 회로**에 물려있던 것을 발견한 건, 뉴헤이븐 $702 전기요금 시위, 텍사스 세입자 요금 4배 급등. 공통점은 **"내 청구액이 맞는지 검증할 방법이 없다"**.

### ⭐ 이번 발견의 핵심: 콘텐츠 생태계의 비대칭
검색 상위가 **doorloop / azibo / nchm / hemlane / rentlane / hoozzee — 전부 부동산관리 SW 벤더**이고, 내용이 하나같이 *"임대인이 유틸리티 비용을 회수하는 법"*. **세입자 측 검증 도구가 전무함.** 이건 우리가 이미 두 번 써먹은 패턴과 동일: supply-vs-delivery(제휴 사이트 대응), balcony solar(벤더 키트 대응). **"업계용 콘텐츠만 있고 소비자용이 없는 영역"을 찾는 게 이 사이트의 재현 가능한 발굴 공식이 됐다. 다음 세션도 이 렌즈를 우선 적용할 것.**

### 차별화 3가지 (유지할 포지션)
1. **5개 배분식 동시 산출**(균등/면적/인원/침실/하이브리드) — 어느 식이냐에 따라 같은 집이 $136~158로 갈리는 걸 보여줌. 배분식은 법으로 정해진 바가 없어서 "불공평하다"는 주장 자체가 법적 근거가 못 됨.
2. **초과회수 탐지 (이게 실제 무기)** — 청구액÷배분지분으로 건물 전체 역산. 대부분 주에서 **"전 세입자 청구 합계가 실제 청구서를 초과할 수 없다"**가 유일하게 강제력 있는 조항이라, 공정성 논쟁 대신 **산술 불일치**를 잡아줌. 검증: 면적 5% 지분에 $205 청구 → 역산 $4,100 vs 실제 $3,000 = **+30% 초과** 탐지.
3. **RUBS와 공용미터(shared meter) 구분** — 후자는 다수 주에서 위법이라 훨씬 강한 카드인데 대중적으로 혼동됨. 위 미시간 사례가 정확히 후자.

### 안전장치 (건드리지 말 것)
- **"이 도구는 산술을 검증하지 법을 판단하지 않는다"** 명시. 배분식은 법정 사항이 아니고 주별로 다르므로 주 법무장관/세입자 단체로 안내.
- **정직성**: RUBS가 무조건 나쁜 게 아니라 *효율적 가구엔 불리, 과다사용 가구엔 유리*하다는 비대칭을 compare에 명시. 한쪽 편들지 않음.
- **면적·침실 방식에선 절약해도 요금이 전혀 안 준다**는 점을 세 페이지 모두에 기재(헛된 절약 조언 방지).

### 구성
`tools/rubs-utility-bill-checker.html` / `blog/is-my-apartment-utility-bill-fair.html` / `compare/rubs-vs-submetering.html` / 용어집 RUBS·Submetering·Shared Meter

### 오디언스 관점
세입자 라인이 이제 4개 클러스터로 확장됨: 커뮤니티솔라 → 발코니솔라 → (v26) RUBS. **집을 소유하지 않은 사용자 전용 자산군이 형성됐으니, 다음에 세입자 주제를 다룰 때 이들끼리 상호링크할 것.**

---

# EcoEnergyCalc 인수인계 — v25 세션 (2026-09-07)

## 0-W. ✅ v25 신규 클러스터: 2028 화로 규제 (95% AFUE) — 커밋 `ac53a96`, 134 → 137파일

**GSC 밖 탐색으로 발굴.** 2026년 가전 효율기준 입법 뉴스에서 포착한, **기한이 확정된 소비자 결정** 주제.

### 배경 사실 (다음 세션에서 상태 변화 반드시 재확인할 것)
- **2028-12-18부터 주택용 가스화로는 95% AFUE 이상 의무** → 비콘덴싱 80% 생산 종료. DOE가 2025년 말 법적 다툼 끝에 기준 유지 확정.
- ⚠️ **유동적임**: `Energy Efficiency Reform Act of 2026`(Sen. Mike Lee) 발의됨(v25 시점 약 2주 전). 가스 순간온수기 규정은 2025-05-09 CRA로 이미 폐기(재발의 불가). DOE는 17개 기준 철회 제안 중(Consumer Reports 추산 소비자 부담 +$540억). **2028 날짜가 바뀌면 이 클러스터 3페이지 전부 갱신 필요.**
- DOE 공식 추산: 화로 기준으로 가구당 생애 순절감 ~$350, 연 최대 ~$50. 약 1/20 가구가 히트펌프로 전환 예상.

### 중복 확인
`non-condensing` 0건, 2028 규제 언급 0건. AFUE는 산발 언급만 있었고 업그레이드 경제성·배관 개조를 다루는 페이지 없었음. 기존 `heat-pump-vs-furnace-vs-boiler`는 95% AFUE를 전제로만 사용.

### 경쟁 회피 장치 (유지할 포지션)
경쟁은 HVAC 업체 블로그와 뉴스 기사뿐, **계산기 없음**. 차별화 3가지:
1. **"규제 전에 싼 80% 사두자"는 통념을 수치로 반증.** 80→95%는 15%p가 아니라 **비율 1−(0.80/0.95)=15.8%** 절감. 700therms/$1.70 기준 연 $188, 프리미엄 $1,200 회수 6년, 18년 순 **+$3,199**. 툴과 compare 두 계산기가 독립 경로로 동일하게 $3,199를 산출하는 것 교차검증함.
2. **"손익분기 프리미엄" 출력** — 배관 견적이 얼마를 넘으면 싼 유닛이 이기는지 역산. 온난기후+비싼 배관(350therms/$1.10/프리미엄 $2,800)에서는 실제로 비콘덴싱 승리로 정직하게 뒤집힘.
3. **DOE 수치가 왜 작아 보이는지 해명** — 전국 평균이고 구입가 차감 후이며 히트펌프 전환 가구가 섞임. 경쟁사가 안 하는 설명.

### 중립성·안전장치 (건드리지 말 것)
- 정책 논쟁 주제라 **양측 논거를 병기**함(효율 옹호측 생애비용 절감·CR 설문 87% 지지 vs 가스업계 장비비 상승·선택권 축소). 한쪽으로 기울이지 말 것.
- **"작동 중인 화로를 교체할 필요 없다"**(규제는 제조일 기준이지 소유 기준이 아님)를 툴·블로그·compare 세 곳 모두에 명시. 이 문장은 반드시 유지할 것 — 불필요한 교체를 유도하지 않기 위한 장치.

### 구성
`tools/furnace-afue-upgrade-calculator.html`(역전 입력 방어 포함) / `blog/furnace-efficiency-rule-2028.html` / `compare/condensing-vs-non-condensing-furnace.html` / 용어집 Condensing·Non-Condensing Furnace 신설 + 기존 AFUE 항목에 2028 규제 반영

---

# EcoEnergyCalc 인수인계 — v24 세션 (2026-08-31, 주간 데이터 확인)

## 0-X1. 📈 Bing 폭증 — 977노출/20클릭 (전주 340/6에서 3배)

| | Google (GSC 3개월) | Bing (주간) |
|---|---|---|
| 노출 | 489 | **977** |
| **클릭** | **0** | **20** |
| 평균 순위 | 68~78위 | **5위권** |
| CTR | 0% | 6.49% |

- **v21에서 세운 "Bing이 주력 채널" 판단이 완전히 확증됨.** 계속 이 기준으로 갈 것.
- Bing 페이지 1위: `tools/water-usage.html` **484노출/5클릭** — 압도적 단일 자산. 2위 `washing-machine-water-usage` 117, 3위 `blog/how-much-water-does-a-washing-machine-use` 107.
- **클러스터별 Bing 성과**: 물/세탁 135노출·6클릭 / 건조기 46·0 / 나무·오프셋 46·3 / 비행·운전 34·**6클릭(CTR 17.6%, 최고)** / 난방연료 25·4 / 냉장 21·1 / 태양광 12·2.
- Google은 여전히 클릭 0. 노출은 445→489로 완만 증가, 순위 68위대 정체.

## 0-X2. ✅ v24 작업: 미터법 대응 (커밋 `b3d11f4`, 133 → 134파일)

**발견**: Bing 물/세탁 쿼리가 **미터법·드럼용량 기준**으로 들어오는데 사이트에 `litre`/`kg` 언급이 **0건**이었음.
- 실제 쿼리: `ifb 8kg washing machine water usage per cycle`, `washing machine water use per cycle gallons **liters**`(8노출), `water usage hoover 700l series`(**클릭 발생**), `large capacity washer`, `5 star washing machine`
- GSC 국가: 미국 338 다음이 **영국 59**, 필리핀 11, 인도 10, 터키 7, 베트남 6, 태국 4 — 미터법권이 2위 그룹 전체

**신규**: `tools/washing-machine-water-efficiency-calculator.html` — L/kg 효율 판정
- 경쟁은 실재(waterconsumptioncalculator.online kg별 페이지군, inthewash 60종, love2laundry L/kg 표)하나 **전부 정적 표 또는 단순 곱셈**. "내 기계가 효율적인가" 판정 도구가 없음 → water-bill-benchmark에서 검증된 역방향 벤치마크 패턴 재사용.
- 벤치마크는 실측 13종에서 도출: **3.90~6.72 L/kg, 중앙값 5.31**. 전면/상부/반자동 별도 척도(상부식 13~22 L/kg는 구조적으로 다른 계급).
- kg↔cu ft(1 cu ft ≈ 2.8 kg), 리터↔갤런 양방향.

**보강(신규보다 레버리지 큼)**: Bing 3위 페이지 `blog/how-much-water-does-a-washing-machine-use.html`(107노출)에 kg별 리터 섹션 신설, 2위 tool 사이드바 연결.

## 0-X3. ⚠️ 색인: 구글 미크롤 7건이 3주째 그대로

사용자 제공 드릴다운(2026-08-24) 기준:
- **`1970-01-01`(미크롤) 7건**: why-electric-bills-are-rising-ai-data-centers, community-solar-vs-rooftop-solar, gas-dryer-vs-heat-pump-dryer, solar-shingles-vs-solar-panels, tankless-vs-tank-water-heater, ai-carbon-footprint-calculator, **water-bill-benchmark-calculator(v21 신규가 여기 합류)**
- **크롤됐으나 미색인 1건**: `bill-increase-breakdown-calculator`(2026-08-22 크롤) — v23 신규가 3일 만에 크롤된 건 정상
- v20에서 홈 링크를 추가한 뒤 3주가 지났는데 미크롤 7건에 변화 없음. **홈 링크 추가만으로는 구글 크롤을 유도하지 못한다는 게 확인됨.**
- ⚠️ 단 **이 중 3건은 Bing에서 이미 노출 중**(ai-carbon-footprint 9노출, gas-dryer-vs-heat-pump 1노출, water-usage 계열). 구글만의 문제이고, 우리 실제 트래픽 채널은 Bing이므로 **여기에 더 이상 리소스를 쓰지 말 것.** 다음 세션에서도 그대로면 무시하고 Bing 최적화에 집중하는 게 맞다.

## 0-X4. 다음 세션 후보 (우선순위 순)

1. **비행 vs 운전 클러스터가 CTR 17.6%로 최고** — 34노출에 6클릭. `compare/driving-vs-flying-carbon.html`(35노출·6클릭·3.2위)이 이미 강함. radiative forcing·acres는 이미 커버돼 있으니 신규보다 **이 페이지 자체를 더 두껍게** 하는 게 나을 수 있음.
2. **건조기 클러스터는 46노출인데 클릭 0** — 순위는 5~6위대로 나쁘지 않은데 CTR이 0. 커버리지 문제가 아니라 **title/description 문제일 가능성**. 다음 세션에서 이 4개 페이지 메타 문구를 점검할 것.
3. 물 클러스터는 이미 최대 자산이므로 미터법 대응 효과를 2~3주 뒤 재측정.

---

# EcoEnergyCalc 인수인계 — v23 세션 (2026-08-31)

## 0-Y. ✅ v23 신규 클러스터: Bill Breakdown (공급/배송 요금 분해) — 커밋 `4d1a157`, 130 → 133파일

**v22와 같은 방식(GSC 밖 탐색)으로 진행.** 2026년 전기요금 분노 관련 보도·레딧 인용에서 반복 등장하는 실제 문장을 포착: *"사용량은 20% 줄었는데 요금은 33% 늘었다"*, *"실제 전력비보다 delivery fee가 더 크다"*, *"$200 중 $130이 delivery"*.

### 배경 수치 (본문에 인용, 다음 세션에서 갱신 확인할 것)
- 2025년 요금인상 신청 **사상 최고 약 $310억** (전년의 2배), 2026 상반기만 **$186억** 추가
- 주택용 소매 전기요금 2025년 한 해 **+7%**, 미국 평균 2022년 ~15¢ → 2026년 **18.4¢**
- 2026-03 갤럽: 미국인 **10명 중 7명이 지역 데이터센터 건설 반대**
- ⚠️ **데이터센터 영향은 양방향 증거가 존재함**: EPRI 연구는 2024년까지 대형부하가 오히려 평균가격을 *낮췄다*고 봄(고정비 분산 효과). 본문에 이 점을 균형있게 서술했으니, 한쪽으로 단정하는 방향으로 수정하지 말 것.

### 중복 확인
`delivery charge` / `distribution` / `supply charge` / `capacity charge` 전 사이트 **0건**. 기존 `electric-bill.html`은 단일 혼합요율만 받고, `electric-bill-spike-calculator.html`은 청구액만 받아 요율 분해가 **구조적으로 불가** → 카니발 없는 보완재로 성립.

### 경쟁 회피 장치 (다음 세션이 유지해야 할 포지션)
경쟁은 (a)정적 해설 글 (b)**공급사 제휴 사이트**(choosemypower, electricrates.org, electricchoice, abcenergy 등)뿐. 둘 다 "청구서 1장 해설"에 그치고, 제휴 쪽은 절감액을 총청구액 대비로 부풀림.

1. **청구서 2장 비교 분해 — 시장에 없는 기능.** 사용량 / 공급요율 / 배송요율 / 고정료 / 세금 5개 요인으로 분해하며 **합산 항등식이 정확히 성립**(레딧 케이스: 사용량 −$32인데 요율 +$64로 상쇄, 총 +$41.04가 5요인 합과 소수점까지 일치). 지배 요인에 따라 처방을 분기 — 배송이 원인이면 공급사 변경 무의미, 고정료가 원인이면 절약 무의미, 사용량이 원인이면 그때만 효율 개선 권유.
2. **중립 포지션** — 공급사 변경이 청구서의 몇 %만 건드리는지 명시. 검증: 공급13.5¢/배송10.5¢/고정$15면 shoppable **53%**, 11¢ 오퍼는 공급요율 기준 19% 할인이지만 **총액으로는 9.8%**. 월 수수료 포함 시 더 싼 헤드라인 요율이 오히려 **손해**로 판정되는 케이스도 정확히 잡아냄.

### 구성
- `tools/bill-increase-breakdown-calculator.html`
- `blog/why-did-my-electric-bill-go-up-when-i-used-less.html` — 검침추정·청구일수 같은 **지루한 원인을 먼저 배제**하도록 구성(계량기 고장부터 의심하는 걸 막음)
- `compare/supply-vs-delivery-charges.html`
- 용어집 3항목: Delivery Charge, Supply Charge, Capacity Charge

### 알려진 한계 (본문에 명시함)
계산기는 양 기간 모두 **정액 요율 구조**를 가정한다. 누진제·TOU 요금제에서는 실효요율이 사용 패턴에 따라 움직여 "사용량 vs 요율" 분리가 근사치가 된다(총합은 여전히 정확). 세율은 양 기간 동일 적용, 청구일수 차이는 사용량 증가로 계상됨.

---

# EcoEnergyCalc 인수인계 — v22 세션 (2026-08-24)

## 0-Z. ✅ v22 신규 클러스터: Balcony Solar (플러그인 태양광) — 커밋 `01e441b`, 127 → 130파일

**이번 세션은 GSC/Bing 데이터 밖에서 니치를 찾는 방식으로 진행함.** 우리 데이터는 이미 있는 페이지의 성과만 보여주지 신규 기회를 알려주지 않기 때문. 레딧 고전기요금 스레드에서 "balcony plug-in solar panels" 언급이 반복 등장하는 걸 포착 → 웹 검증.

### 왜 지금 이 주제인가
- 미국은 2025년 3월 **유타 HB 340**이 최초 합법화. 표준 계통연계 규정이 5~25kW 지붕형 기준이라 400W 발코니 패널도 사실상 불법이었던 걸, 유타가 "소형 휴대 태양광 기기" 별도 카테고리로 예외 신설(독일 800W Balkonkraftwerk 프레임워크 모델).
- **2026년 8월 기준 8개 주 시행**: 유타·메인·버지니아·콜로라도·메릴랜드·코네티컷·버몬트·뉴햄프셔. **약 22개 주가 지난 1년간 발의** — 계속 늘어나므로 이 목록은 다음 세션에서 반드시 재확인할 것.
- 독일 100만+ 등록 시스템 vs 미국 문서 축적 15개월치 → **관심 급증 + 문서 희소**의 전형.

### 경쟁 회피 장치 (다음 세션이 유지해야 할 포지션)
경쟁은 (a)키트 판매 벤더(ecoflow, ussolarsupplier, balconysolar.uk — 대부분 제휴링크형) (b)입법 트래커뿐. **중립적 페이백 계산기가 없음.** 우리 차별화 2가지:

1. **제로수출 폐기분 모델링** — 플러그인은 수출이 불가해서 상시부하를 초과하는 생산분이 크레딧되지 않고 그냥 버려진다. 벤더 계산기는 전량 사용을 가정해 저축액을 부풀림. 우리는 일조 곡선(sin)을 12시간 창에 적분하고 시간대별 `min(생산, 상시부하)`로 실사용분만 계산.
   - 검증 결과: 상시부하 300W → 자가소비 88% / 페이백 10.2년 · 120W → 43% / 21년 · CA(500W, 6시간, 33¢) → 98% / 3.7년.
   - **핵심 메시지: 같은 장비·같은 가격인데 3.7~21년으로 벌어진다. 패널 크기가 아니라 상시부하가 결정한다.**
2. **30% 연방세액공제가 2025-12-31 만료**됐는데 경쟁 페이지 상당수가 아직 "공제 후" 가격/페이백을 싣고 있음. 우리는 전액 지불 기준으로 계산하고 이 점을 본문에 명시.

### 구성
- `tools/balcony-solar-payback-calculator.html` — 상시부하 찾는 법 3가지(유틸리티 인터벌 데이터 / 전력 모니터 / 가전 추정) 포함
- `blog/is-balcony-solar-worth-it.html` — 주별 합법 현황, **임대차·HOA가 주법을 덮지 못하는 문제**(유타만 세입자 명시 보호, 플로리다는 아파트 난간을 명시적으로 제외), UL 3700 인증 갭(2025-12 발행, 2026-01 시험 개시라 완제품 인증 미비 다수)
- `compare/balcony-solar-vs-community-solar.html` — 지붕 없는 사람의 두 선택지 직접 비교. **기존 커뮤니티솔라 클러스터와 상호 연결**해 세입자 오디언스를 하나로 묶음
- 용어집 2항목: Balcony Solar, Zero Export

### 다음 세션 확인 사항
- 주별 합법 현황은 빠르게 바뀐다. 캘리포니아 SB 868이 2026-08-31까지 하원 통과해야 진행되며 통과 시 2027-01-01 발효 — **CA가 열리면 이 클러스터 가치가 크게 오르므로 반드시 확인할 것.**
- UL 3700 인증 완제품이 나오기 시작했는지 확인. 나왔다면 본문의 "인증 갭" 서술을 갱신해야 함.

---

# EcoEnergyCalc 인수인계 — v21 세션 (2026-08-17)

## 0-A. ⚠️⚠️ 전략 재정의: Bing이 주력 채널로 확정됨 (v21 최대 발견)

**GSC만 보면 이 사이트는 실패한 것처럼 보이지만, 실제로는 Bing에서 이미 성공하고 있다. 앞으로 성과 판단은 Bing Webmaster + GA를 기준으로 할 것.**

| 지표 | Google (GSC, 3개월) | Bing (WMT) |
|---|---|---|
| 노출 | 445 | 340 (페이지 기준) |
| **클릭** | **0** | **6** |
| **평균 순위** | **60~90위** | **5.32위** |
| CTR | 0% | 5.36% |

- GA 세션(7/20~8/16): Bing계열 합계 **72세션**(bing 28 + duckduckgo 28 + yahoo 9 + ecosia 7) — 전주 36에서 **2배**. google/organic은 여전히 **0**. copilot 5.
- GA 전체: 활성 135명(전 106), 이벤트 870(전 750), 참여시간 51초(전 39초) — 전 지표 개선.
- **Bing 쿼리는 대부분 길고 대화체**("on adverage, how much water does it take to do a 5 star washing machine load twice in a day") — AI 어시스턴트 경유 트래픽으로 보임. 이게 우리가 롱테일·질문형 콘텐츠를 계속 만들어야 하는 이유.

### Bing 페이지 순위 (실제 돈이 되는 자산)
water-usage 187@6.19 · washing-machine-use(blog) 32@5.13 · dryer-energy-cost 25@5.80 · run-a-dryer(blog) 22@6.14 · washing-machine-water-usage 20@5.35 · heating-cost-by-fuel 14@4.50 · driving-vs-flying-carbon 11@4.64

**→ Bing 노출의 70%가 물 클러스터다.** 태양광 라인이 수익화 1순위라는 기존 방침은 유지하되, **트래픽이 실제로 발생하는 곳은 물/건조기 클러스터**라는 점을 인지하고 양쪽을 병행할 것.

## 0-B. ✅ v21 신규: Water Bill Benchmark 클러스터 (커밋 `33cea1e`, 125 → 127파일)

**갭 발견 경로**: Bing 롱테일 쿼리가 반복적으로 "내 청구서 숫자가 정상이냐"를 묻는데(`is 800 cf in one month for 3 person house normal or alot`, `how many cf's of water are used per month in a home with two people` ← **클릭 발생**), 기존 `water-usage.html`은 역방향(습관→추정)만 지원해 답을 못 주고 있었음.

**경쟁 조사 결과**: 시장에 (a)단순 CCF→갤런 변환기 (b)요금 계산기 (c)정적 EPA 페이지만 존재. **"청구서 숫자 → 가구원수 정규화 → 정상 여부 판정"을 하는 도구가 없음.** 경쟁이 비어 있는 각도.

- `tools/water-bill-benchmark-calculator.html` — 6개 단위(CF/CCF/gal/천갤런/m³/L) → gal/person/day 정규화 → 판정
- `blog/how-much-water-should-a-family-of-4-use.html` — 가구원수별 벤치마크

**차별화 4가지(다음 세션이 유지해야 할 포지션)**:
1. **CF vs CCF 혼동**(100배 차이)을 전면 경고하고 자릿수로 판별하는 법 제시 — 경쟁사가 안 다루는 실사용자 최대 함정
2. **청구주기 일수 입력** — 격월/분기 청구서를 월로 오독하는 흔한 오해 차단
3. **실외급수 여부로 벤치마크 조정**(82/105/145 gpcd) — 무조건 82와 비교하는 건 부정확
4. **"볼륨은 정상인데 청구서가 비싸다"면 요금구조 문제**라고 명시 — 누진/하수도/고정료

검증: node 실행으로 800CF/3인=66gpcd(정상), 800CF/1인=199(누수의심), 8CCF/3인=66(CF·CCF 등가), 20CCF/2인/60일=124.7 전부 수동검산 일치.

## 0-B2. ⚠️ 빌드 상태 확인 방법이 바뀌었다 — `/pages/builds` API를 믿지 말 것

이번 세션에서 `/pages/builds` API가 `status: errored, duration: 0`을 반환해 빌드 실패로 오판했음. **실제로는 Actions 기반 배포가 정상 성공하고 있었다.** 이 레포는 `build_type: legacy`로 표시되지만 실제 배포는 `pages build and deployment` 워크플로로 돌아가며, 레거시 빌드 API는 그 상태를 반영하지 못한다.

**앞으로 배포 확인은 반드시 아래 두 가지로 할 것:**
```
# 1) 워크플로 결과 (이게 진짜)
curl -s -H "Authorization: Bearer $TOKEN" \
  "https://api.github.com/repos/canghun13/ecoenergycalc/actions/runs?per_page=5" \
  | python3 -c "import sys,json;[print(r['name'],r['conclusion'],r['head_sha'][:7]) for r in json.load(sys.stdin)['workflow_runs'][:5]]"

# 2) 배포 상태
curl -s -H "Authorization: Bearer $TOKEN" \
  "https://api.github.com/repos/canghun13/ecoenergycalc/deployments?per_page=1"
```
- 연속 푸시 시 앞선 실행이 `cancelled`로 뜨는 건 **정상**(동시성 제어로 최신 커밋만 배포). 실패가 아님.
- 참고: 과거 세션들이 "빌드 API가 이전 커밋에 머물러 있다"며 기다린 것도 같은 원인. 그냥 워크플로를 보면 된다.

**부수 조치**: `.nojekyll` 추가함(커밋 `0d2415b`). 이 사이트는 수기 정적 HTML이라 Jekyll이 불필요하고, 143KB 한글 `handover.md` 파싱 리스크만 있었음. 배포 속도도 개선됨.

**✅ handover.md 노출 처리 완료 (커밋 `robots.txt`)**: 매 세션 이 문서를 읽어야 하는 워크플로 때문에 레포 밖으로 뺄 수는 없으므로, `robots.txt`에 `Disallow: /handover.md`, `/README.md`, `/scripts/`를 추가해 검색 크롤링을 차단함.
- 확인 결과 handover.md는 sitemap·llms.txt·내부 HTML 링크 **어디에도 없어서** URL을 직접 추측해야만 접근 가능한 상태였음. 크롤 차단으로 검색 노출 경로는 닫힘.
- **한계(알고 있을 것)**: robots.txt는 크롤만 막고 파일 접근 자체는 막지 않는다. GitHub Pages는 커스텀 헤더(`X-Robots-Tag`)를 지원하지 않아 이 이상은 불가능. 진짜로 비공개가 필요해지면 별도 private 레포로 분리하는 수밖에 없음.

## 0-C. 색인 현황 (사용자 제공 드릴다운 기준, 2026-08-17)

- **v20 신규 4페이지는 8/15에 이미 크롤됨** → "크롤링됨 - 현재 색인이 생성되지 않음". 생성 2일 만의 크롤이므로 **정상 궤도**. 색인은 통상 수주 걸리니 다음 세션에서 재확인만 할 것.
- **v20에서 홈 링크를 추가한 미크롤 7페이지는 여전히 `1970-01-01`(미크롤)** — 7일 경과했지만 변화 없음. 홈 링크 추가만으로는 부족했다는 뜻. 다음 세션에서도 그대로면 다른 수단(사이트맵 우선순위 상향, 해당 페이지 콘텐츠 보강)을 고려할 것. 단 **Bing에서는 이 중 일부가 이미 노출 중**(solar-shingles, tankless, electric-vs-gas-dryer, gas-dryer-vs-heat-pump)이므로 구글만의 문제임.

## 0-D. Google 쪽 관찰 (참고용, 행동 근거로 삼지 말 것)

- 3개월 누적 노출 445, 클릭 0. 8/09~8/17 구간 52노출 @74.5위.
- 냉장고 페이지가 유일한 성과: `how much does refrigerator cost` **20노출 @18.1위**, 페이지 35노출 @33.6(전주 27.9에서 개선).
- 태양광 CO2 클러스터(56노출 @~91위)는 v20의 홈 앵커 변경 후에도 순위 변화 없음. 구글 자체가 이 사이트를 낮게 평가하는 상태라 온페이지 조정으로는 한계.

---

## 0. v20 세션 핵심 요약 (2026-08-10, Opus 분석 세션 — 코드 수정 없음, 진단만)

### 0-0-8. ✅ 필수 누락 클러스터 3종 신규 구축 (커밋 `dfb04ad`) — 파일 118 → 122

"경쟁이 있어도 사이트 정체성상 반드시 있어야 하는 것"을 기준으로 선정. compare/ 신규는 여전히 만들지 않음(0-0-5 재평가 대기).

1. **Net Metering (최대 구멍)** — 태양광 페이지를 12개나 가진 사이트에 net metering 전용 페이지가 **0개**였음. `tools/net-metering-calculator.html` + `blog/net-metering-vs-net-billing.html`.
   - **차별화 각도**: 경쟁사 대부분이 "NEM 3.0이 75% 깎였다"만 반복하는데, 이 사이트는 **자가소비분은 정책과 무관하게 소매가 그대로 유효**하다는 점을 전면에 세움. 자가소비 비율이 정책 종류보다 결과를 더 크게 좌우한다는 게 핵심 메시지.
   - 배터리 가치를 `(소매가−수출가) × 이전kWh`로 정량화해 "배터리 사야 하나" 질문에 숫자로 답함.
   - 롱테일: net metering vs net billing, NEM 3.0 영향, grandfathering, 수출 크레딧 확인 방법.

2. **EV Charging Cost** — EV 비교 페이지(`car-vs-ev-carbon`, `ev-vs-gas-true-cost` 등)는 있었지만 **충전비용 전용 계산기가 없었음**. `tools/ev-charging-cost-calculator.html`.
   - **차별화 각도**: 경쟁 조사에서 "TOU 최적화 누락(critical)"이 명시적 갭으로 확인돼 이를 핵심 기능으로 채택. 공공 급속충전 비율을 분리 입력받아 **집충전 불가 세입자 시나리오**를 모델링(경쟁사 계산기 대부분이 집충전만 가정).
   - "Level 1이 Level 2보다 싸다"는 흔한 오해를 정면 교정(kWh당 동일, 다만 오프피크 창 안에 못 끝내면 Level 1이 더 비쌀 수 있다는 미묘한 반전까지 설명).

3. **Community Solar** — 전 사이트 언급 **0건**. 이 사이트가 한 번도 안 건드린 **세입자·아파트 거주자** 오디언스. `tools/community-solar-savings-calculator.html`.
   - **차별화 각도(유일 포지션)**: 사업자 계산기들이 전부 숨기는 **"두 장 청구서" 구조**를 전면 배치. 고정요금을 별도 입력받아 실질 절감률이 광고 할인율보다 낮다는 걸 정직하게 표시(예: 10% 할인 광고 → 실제 7.2%).
   - 지붕형이 가능한 주택 소유자에겐 지붕형이 유리하다고 명시해 중립성 유지(기존 태양광 자산과 모순 방지).

**품질 검증 방법(앞으로 계산기 만들면 반드시 이렇게 할 것)**: node로 DOM 스텁 만들어 **계산기를 실제 실행**하고 출력값을 python으로 수동 교차검산. 이 과정에서 community solar의 5년 누적 계산 버그를 발견함 — 구독료가 (a)크레딧 성장 (b)자체 에스컬레이터로 **이중 증가**해서, 유틸리티 인상률이 에스컬레이터보다 높은데도 절감액이 줄어드는 모순이 있었음(설명문과 정반대). 에스컬레이터를 1년차 기준 독립 적용으로 수정. **구조 스캔만으로는 절대 못 잡는 종류의 버그임.**

**등록 완료**: sitemap 122 URL, 툴 허브 41카드, 블로그 허브, 홈페이지(툴카드 3 + 블로그카드 1), 용어집 3항목(net-metering, net-billing, community-solar), 기존 태양광 3페이지(`solar-panel-roi`, `solar-panel-guide`, `battery-storage`)에서 역링크.


### 0-0-4. ✅ 색인 미크롤 7건 해결 + 홈페이지 구조적 결함 발견 (커밋 `0643c3a`)

**사용자가 GSC 커버리지 드릴다운 CSV를 제공해 URL 특정 완료. 이 항목은 종결 — 다시 요청하지 말 것.**

7개 URL 전부 "발견됨 - 현재 색인이 생성되지 않음"이고 **최종 크롤 `1970-01-01`(= 한 번도 크롤된 적 없음)**. 페이지 자체는 전부 정상 실존. 원인은 내부링크 부족(3개는 일반 페이지 인바운드가 1개뿐).
- 대상: `blog/why-electric-bills-are-rising-ai-data-centers`, `compare/electric-vs-gas-dryer`, `compare/gas-dryer-vs-heat-pump-dryer`, `compare/solar-shingles-vs-solar-panels`, `compare/tankless-vs-tank-water-heater`, `compare/vegan-vs-meat-diet-carbon`, `tools/ai-carbon-footprint-calculator`
- 조치: 최고 권위 페이지인 홈에서 전부 직접 링크(tool 카드 1개 + blog 카드 1개 + comparisons 섹션 5개).

### 0-0-5. ⚠️ **홈페이지에 `compare/` 링크가 0개였음** (구조적 결함, 해결)

`grep 'compare' index.html` → **0건**. compare/ 44개 파일이 노출 45건에 그치던 구조적 원인이 이것. v19~v20 내내 "compare는 성과가 없으니 신규 생성 금지"로 판단해왔는데, **성과가 없는 게 아니라 홈에서 authority가 한 방울도 안 흐르고 있었던 것.** 'Popular comparisons' 섹션 신설로 해소. → **다음 세션은 compare/ 성과를 이 조치 이후 기준으로 재평가할 것.** 기존의 "compare 신규 금지" 방침은 근거가 흔들렸으므로 재검토 대상.

### 0-0-6. 태양광 CO2 클러스터 — 홈 앵커 정렬 조치 완료

사용자 제공 GSC 페이지 리포트로 홈 89노출 확인(전용페이지는 4노출). 56노출 클러스터가 홈으로 매칭된다는 가설과 부합. 홈 카드 앵커를 `Solar CO2 Offset Calculator` → `Solar Carbon Footprint & CO2 Offset Calculator`로 변경해 최다 쿼리(`solar carbon footprint calculator`, 16노출) 및 대상 페이지 title과 정렬. **2~3주 후 해당 쿼리 순위/매칭 페이지 변화를 재확인할 것.**

### 0-0-7. ⚠️ 홈페이지에 사실오류가 있었음 (해결) — 정기 점검 필요

홈은 노출 1위 페이지(89)인데 **이미 만료된 30% 연방 세액공제(2025-12-31 만료)를 아직 유효한 것처럼 광고**하고 있었음. 그 외 카드 금액 4건이 갱신된 본문과 어긋나 있었음(space heater $0.24→$0.27/hr, 냉장고 $68-171→$95-237, AC $3.64→$5.04/day, 세탁 $150-250→$210-350).
- **교훈: 하위 페이지를 고칠 때 홈페이지 카드 요약문은 자동으로 안 따라온다.** 본문 수치를 바꾸면 반드시 `index.html`의 해당 카드도 같이 검색해서 고칠 것.

### 0-0-3. ✅ 보류했던 콘텐츠 정확도 오류 4건 전부 해결 (커밋 `83d6508`) — **미결 항목 없음**

이전 세션들에서 "요금 갱신 범위 밖 / 원본 결함이라 별도 세션 필요"로 계속 미뤄왔던 것들. 전부 처리 완료.

1. **`compare/electric-vs-gas-dryer.html` — 10배 자릿수 오류**: `5kWh × 0.13 = $0.65`인데 `$0.065`로 표기. FAQ 스키마·화면표시 FAQ·본문 3곳에 전파돼 있었음. 추가로 본문은 5kWh/load 기준인데 페이지 계산기는 3.75kWh(45분 × 5kW) 기준이라 서로 안 맞던 것도 계산기 기준으로 통일.
2. **`tools/washing-machine-energy-cost.html`**: hot→cold 절감액 "$95/year"가 같은 페이지의 per-load 리스트($1.33 vs $0.07 × 260 = $328)와 3.5배 불일치. 세탁기 타입별 4항목도 명시된 W×분 기준으로 역산 안 됨. 둘 다 재계산.
3. **`compare/central-ac-vs-window-unit.html`**: "$35–$65 at 13¢"에서 상한($65)은 700W로 정확했으나 하한이 500W 기준 $47이어야 하는데 $35로 오기돼 있었음(그래서 이전 세션들이 "역산 불일치"로 계속 스킵). 명시된 500–700W 기준으로 재계산.
4. **`blog/how-much-does-an-ev-save-on-fuel-costs.html`** — ⚠️ **우리가 만든 문제**: 전국평균을 18¢로 올리면서, "near national average"로 분류된 州들(12~13¢)이 오히려 평균보다 훨씬 낮아지는 모순이 생김. **EIA 2026-08 실측 州별 요금을 웹에서 검증해 14개 州 전면 재계산·재분류.** Ohio는 19.52¢로 평균 이상이라 그룹 자체를 이동. 홈충전 요금대($0.10–0.16)도 현 평균 미달이라 갱신.
   - **교훈(다음 세션 주의)**: 전국평균을 바꾸면 "평균 대비" 표현을 쓰는 모든 곳이 깨진다. 요금 갱신 시 숫자만 보지 말고 **"average / typical / near national average" 같은 상대 표현**도 함께 검색해서 점검할 것.

**현재 남은 `13¢/kWh`·`$0.13` 5건은 전부 정당한 것들이라 건드리면 안 됨**: `electric-bike-vs-car`·`ev-vs-gas-car`·`public-transport-vs-car`의 `$0.13/mile`은 **휘발유차 마일당 비용**(전기요금 아님), `how-much-does-an-ev-save-on-fuel-costs`의 `$0.13`은 **오클라호마 실제 요금(13.38¢, 검증됨)**, `central-heat-vs-space-heater`의 `$0.13–$0.25`는 **州별 요금 스프레드 하한**(최저요금 州가 실제로 12.35~13.6¢라 유효).

### 0-0-0. ⚠️⚠️ P0-A가 `compare/` 전체를 누락했던 것 발견 → 해결 완료 (커밋 `fa48b59`)

**P0-A(요금 기본값 갱신)가 `tools/`만 처리하고 `compare/` 26개 + blog 2개 계산기를 통째로 빠뜨리고 있었음.** 즉 P0-A "완료" 보고 이후에도 사이트 계산기 28개가 계속 13¢/16¢로 계산하고 있었던 것. 입력 기본값 28건 + JS fallback 상수 28건 전부 18¢로 통일 완료.

- **재발 방지용 검증 커맨드(다음 세션에서 반드시 이걸로 확인할 것)** — `tools/`만 보지 말 것:
  ```
  for f in tools/*.html compare/*.html blog/*.html; do
    grep -oE '<input[^>]*id="[^"]*(rate|elec)[^"]*"[^>]*value="(1[0-7](\.[0-9])?)"' "$f" | sed "s|^|$f: |"
  done
  grep -rn "getElementById('[^']*\(rate\|elec\)[^']*')\.value)\s*/\s*100\s*||\s*0\.1[0-7]" --include=*.html .
  ```
  현재 두 스캔 모두 **0건**.
- **JS 무결성 검증 방법(이번에 도입, 앞으로 계산기 건드리면 매번 할 것)**: 컨테이너에 `node`가 있음. `node --check`로 46개 파일 문법 검사 통과, 나아가 DOM 스텁을 만들어 계산기를 **실제로 실행**해 출력값까지 확인함. 구조 스캔만으로는 JS 계산 버그를 절대 못 잡으니 반드시 실행 검증할 것.

### 0-0-2. ✅ `electric-heat-vs-gas-heat.html` 3중 불일치 — 원인 규명 후 전부 해결 (커밋 `fa48b59`)

이전 세션에서 "미수정, 별도 검토 필요"로 남겼던 건. 조사해보니 **셋 중 하나는 진짜 코드 버그였음**:

1. **[실제 버그] 계산기 크로스오버 공식이 COP를 나누지 않고 곱하고 있었음** — `(gas*10/0.95)/(293.07*2.5)`는 `/2.5`여야 맞음. 이 버그로 사용자에게 "히트펌프가 유리한 조건: 전기요금 **2.4¢/kWh** 미만"이라는 현실에 없는 값이 표시되고 있었음(정답 15.3¢). 수정 후 node로 실행해 15.3¢ 출력 확인.
2. **[내용 오류] 본문의 "히트펌프 COP3.0 = $0.053/kBTU"는 사실 전기저항(COP1) 값**이었음. 역산해보면 0.18/3.412 = 0.0528로 정확히 일치. 계산기 자체 기준(COP2.5/95% AFUE)으로 문단 전면 재작성 — 현 요금(18¢/$1.70)에서 히트펌프 COP3.0($0.018)과 가스퍼니스 95%($0.018)가 사실상 동률이고 COP2.5($0.021)는 오히려 가스보다 비싸다는 점을 정직하게 반영("electric wins decisively" 문구 삭제).
3. **[기준 혼선] 사이드바 크로스오버**를 계산기와 같은 기준(15¢)으로 정렬. 직전 커밋에서 넣었던 22¢는 다른 페이지(heating-vs-cooling.html)의 COP3/80% AFUE 기준을 잘못 가져온 것이라 정정.
- **결과: 계산기 출력 / 사이드바 / 본문 세 곳 수치 완전 일치.** 부수적으로 innerHTML의 미이스케이프 `<`도 `&lt;`로 수정.

### 0-0-1. ✅ 가스요금(1.10/1.30→1.70/therm) 전용 배치 완료 (같은 날 후속 세션, 커밋 `f9ea463`)

P0-B 작업 중 부수적으로 발견했던 "$1.10/therm 잔존 11개 파일" 이슈를 마저 정리함. 10개 파일 수정(1개는 원래 있던 electric-vs-gas-water-heater.html P0-B에서 이미 처리된 것으로 확인돼 제외). `grep -rln '\$1\.10/therm|value="1\.10"|value="1\.30"' --include=*.html .` 결과 **완전히 0건.**

- **계산기 8개**: 입력 기본값 + JS fallback 상수 기계적 수정(1.70 통일) — `electric-heat-vs-gas-heat`, `electric-vs-gas-dryer`, `gas-dryer-vs-heat-pump-dryer`, `heat-pump-vs-furnace-vs-boiler`, `induction-vs-gas-vs-electric-stove`, `propane-vs-natural-gas`, `tankless-vs-tank-water-heater`, (`electric-vs-gas-water-heater`는 P0-B에서 이미 처리됨).
- **`low-flow-vs-standard-showerhead.html`**: 사용자 입력 없는 하드코딩 JS 상수(가스 1.10→1.70, 전기 16¢→18¢ 동시 발견) + 드롭다운 라벨 동반 수정.
- **`blog/is-it-cheaper-to-heat-or-cool-your-home.html`**: 가스 1000therm 기준으로 역산 확인 후 재계산. **P0-B 때 "범위 밖"으로 미뤄뒀던 전기저항($3,000-3,900)·히트펌프($700→$1,000-1,300) 문구도 가스와 짝을 맞춰 이번에 같이 재계산함** — COP~3 기준으로 역산 정확히 맞음. "more than twice" 비교 문구도 새 비율(1.76-2.3x)에 맞게 "75-130% more"로 정정.
- **`compare/gas-dryer-vs-heat-pump-dryer.html`**: ⚠️ **결론이 또 뒤집힘** — 가스(1.10→1.70, +55%)가 전기(16→18¢, +12.5%)보다 훨씬 크게 올라서, 가스건조기와 히트펌프건조기 운영비가 사실상 동률로 수렴함("가스가 제일 저렴" → "거의 동률"). H2 제목·본문·Quick Facts 사이드바 3곳 전부 수정.
- **`compare/electric-heat-vs-gas-heat.html`**: 손익분기점(elec<17¢ at $1.30gas) 재계산해서 22¢(at $1.70gas)로 갱신. **⚠️ 단, 이 파일 자체에 3중 불일치 발견함(미수정, 별도 검토 필요)**: ①계산기는 COP2.5·95%AFUE 가정 ②이 손익분기점 문구는 역산해보니 실제로는 COP3·80%AFUE 기준(계산기와 다름, 대신 heating-vs-cooling.html과는 일치) ③본문 문단(line 52)의 "히트펌프 COP3.0 → $0.053/kBTU"는 역산해보면 실제로는 전기저항(COP1) 값과 정확히 일치함 — 히트펌프 값이 아니라 전기저항 값을 히트펌프라고 잘못 표기한 것으로 보임. 세 군데가 서로 다른 가정을 쓰고 있어 어느 게 "의도된" 기준인지 판단 불가, 콘텐츠 정확도 전용 세션 필요.

### 0-0. ⚠️ (같은 날 후속 세션 기록) IndexNow 구현 — 키 파일 커밋 완료, 제출은 이 샌드박스에서 불가능함이 확인됨

- **키 확정**: `284760dd18f46ec1273996ed32a8e5f4` (32자 hex). **다시 만들지 말 것** — 재생성하면 기존 제출 이력이 무효화됨.
- 루트에 `/284760dd18f46ec1273996ed32a8e5f4.txt` 커밋 완료(내용=키 문자열만, 개행 없음, 32바이트 정확히 확인).
- `scripts/submit_indexnow.py` 커밋 완료 — sitemap.xml 118개 URL을 IndexNow 벌크 엔드포인트로 POST하는 스크립트. **아직 한 번도 성공 실행되지 않음.**
- **원인**: 이 세션이 실행되는 샌드박스의 네트워크 egress 프록시가 `api.indexnow.org`와 `ecoenergycalc.com` 둘 다 차단함(`x-deny-reason: host_not_allowed`) — 허용 도메인 목록에 github/pypi/npm 계열만 있고 이 두 호스트는 없음. **IndexNow 쪽 거부가 아니라 이 작업 환경 자체의 제약임.**
- **다음 세션에서 반드시 첫 번째로 시도할 것**: `python3 scripts/submit_indexnow.py` 재실행. 네트워크 허용 도메인이 세션마다 바뀔 수 있으므로 매번 먼저 시도해볼 것 — 이번처럼 403이 나오면 아래 사용자 액션으로 대체.
- ⚠️ **사용자 액션 필요 (Claude가 대신할 수 없음)**:
  1. `https://ecoenergycalc.com/284760dd18f46ec1273996ed32a8e5f4.txt`가 브라우저에서 정상적으로 열리는지(200, 키 문자열만 표시) 직접 확인해줄 것 — GitHub Pages 반영은 됐을 것으로 예상되나 Claude가 직접 검증 못함.
  2. 키 파일이 정상 확인되면, 로컬 환경이나 다른 터미널에서 `python3 scripts/submit_indexnow.py`를 실행해 118개 URL을 제출해줄 것(레포를 pull 받아서 실행하면 됨). 또는 Bing Webmaster Tools 콘솔에서 수동으로 사이트맵을 제출해도 IndexNow와 별개로 크롤링 유도 효과가 있음.
  3. **Bing Webmaster Tools(webmaster.bing.com) 계정 등록 + 도메인 소유확인 + `https://ecoenergycalc.com/sitemap.xml` 제출** — 이건 원래부터 사용자만 할 수 있는 단계.

**이번 세션에서 파일 수정은 handover.md 하나뿐이다. 아래 0-7의 작업 지시는 전부 Sonnet이 다음 세션에 실행할 것.**

### 0-1. ⚠️ 최대 발견: 전기요금 단가가 사이트 전체에서 13¢/kWh로 굳어 있음 (2021~22년 수치)

- `13¢/kWh` 또는 `$0.13` 문자열이 **41개 HTML 파일**에 존재. 그중 **계산기 입력 기본값(`value="13"`)이 20개 tool 파일**에 박혀 있음.
- 예외는 `tools/ac-running-cost.html`(16) 하나뿐. 그 외 `tools/led-vs-incandescent.html` JS 내부 0.15, `compare/train-vs-plane-carbon.html` 0.134 등 산발적 값도 있음.
- **웹서치 재확인(2026-08-10)**: EIA 기준 2026년 미국 주택용 평균 전기요금은 **18.0~18.4¢/kWh**(STEO 2026 연평균 전망 18.02¢, 2026-08 시점 월간 집계 기준 18.44¢로 보도됨. 2025년 17.29¢ → 2026년 상승). 즉 **사이트의 모든 비용 산출값이 실제보다 약 28~38% 낮게 표시되고 있음.**
- 가스류도 같이 낡음: `tools/heating-vs-cooling.html` $1.10/therm, `tools/dryer-energy-cost.html` $1.30/therm. **2026 EIA 주택용 천연가스는 대략 $1.45~1.95/therm 범위**, 프로판 약 $2.67/gal, 난방유 약 $3.50/gal(난방유·프로판 주간 시리즈는 비수기라 10월 재개).
- **왜 이게 1순위인가**: ①이 사이트의 상품 자체가 "비용 계산기"인데 그 핵심 상수가 4년 낡음 — 신뢰성 훼손이 곧 제품 결함 ②사용자 대부분은 기본값을 바꾸지 않으므로 실제 노출되는 숫자가 전부 틀림 ③**수익화 직결**: 요금이 낮게 잡히면 태양광 절감액·페이백이 실제보다 나쁘게 나와서 리드젠 전환을 스스로 깎아먹음(`solar-panel-savings`, `solar-panel-roi`, `solar-panel-count-calculator` 전부 13¢ 기준) ④유일하게 성장 중인 채널이 AI 어시스턴트인데, AI는 "최신·정확한 수치"를 인용 기준으로 삼음.
- v19의 지시 4번("냉장고 클러스터만 요금 갱신")은 **범위 판단이 틀렸다**. 냉장고 클러스터 단독 문제가 아니라 사이트 전역 문제이므로 v20에서 전면 확대함.

### 0-2. ⚠️ 두 번째 발견: 실제 유기 트래픽은 100% Bing 계열이고 Google은 0

GA(2026-07-13~08-09, 28일) 세션 소스:
| 소스 | 세션 |
|---|---|
| (direct)/(none) | 82 |
| duckduckgo/organic | 16 |
| bing/organic | 13 |
| yahoo/organic | 4 |
| ecosia.org/organic | 3 |
| copilot.com (ai-assistant + not set) | 4 |
| 디렉토리 referral(newtool/kittylaunch/foundrlist) | 4 |
| **google/organic** | **0** |

- **Bing 인덱스 계열(bing+duckduckgo+yahoo+ecosia) = 36세션.** DuckDuckGo·Yahoo·Ecosia는 전부 Bing 인덱스를 쓴다. 즉 이 사이트는 **Bing에서는 이미 클릭을 받을 만큼 랭크되어 있고, Google에서만 안 되는 것**이다(SC 노출 393 / 클릭 0, 3개월 누적).
- **3세션 연속 google/organic 0건.** v19에서 "샌드박스 탈출 국면"으로 해석했으나, 이번 데이터로는 그 해석이 성급했다(0-3 참고).
- **전략적 함의**: 지금까지 모든 작업이 Google을 향해 있었는데, 정작 돈이 되는 채널은 Bing 계열이다. 그리고 **Bing 인덱스가 곧 Copilot / ChatGPT Search의 소스**다 — 이 사이트에서 유일하게 살아있는 두 채널(Bing 유기검색 + AI 어시스턴트)이 같은 인덱스를 공유한다. **Bing Webmaster Tools 등록 + IndexNow 도입이 투입 대비 회수가 가장 큰 인프라 작업이다.**
- IndexNow는 정적 사이트에서 그대로 된다: 루트에 `{키}.txt`(8~128자 영숫자, hex 권장) 하나 올리고 `api.indexnow.org`에 URL 목록을 POST하면 끝. GitHub Pages도 루트 정적 파일 서빙되므로 문제 없음. **키 파일은 반드시 200으로 응답해야 하고 리다이렉트되면 검증 실패한다.**
- ⚠️ **사용자 액션 필요**: Bing Webmaster Tools(webmaster.bing.com) 계정 등록 + 도메인 소유 확인 + 사이트맵 제출은 사용자가 직접 해야 함. Sonnet은 키 파일과 제출 스크립트까지만 만들 수 있음.

### 0-3. 순위 추세 재평가 — v19의 "샌드박스 탈출" 판단은 아직 확정 아님

노출 가중평균 순위(SC 3개월, 2026-05-18~08-08):
| 기간 | 노출 | 가중평균 순위 |
|---|---|---|
| 05-18~05-31 | 111 | 69.4 |
| 06-01~06-15 | 41 | 82.5 |
| 06-16~06-30 | 47 | 88.4 |
| 07-01~07-15 | 53 | 73.5 |
| **07-16~07-31** | **117** | **43.2** |
| 07-20~08-01 (v19가 본 구간) | 88 | 39.5 |
| **08-01~08-08** | **24** | **66.5** |

- **8월 첫 주에 되돌아갔다.** 08-02~08-08 7일간 노출 18건·가중평균 70.6위로, 7월 후반(주당 약 55건·43위)에서 크게 후퇴.
- 3개월 총 노출도 375(v19) → 393(v20)으로 **6일간 +18건**에 그침. 7월 후반 속도라면 +50건 이상이어야 했다.
- **결론: v19의 "16일 연속 유지 = 확정 추세" 판단을 철회하지는 않되, "탈출 완료"로 보지 말 것.** 7월 후반은 스파이크였을 가능성이 살아있음. 다음 세션에서 08-09~08-25 구간을 반드시 재확인해서 ①66위대가 유지되면 스파이크 확정 ②다시 40위대로 내려오면 추세 확정, 두 갈래로 판정할 것.
- **어느 쪽이든 행동은 바뀌지 않는다**: Google 클릭은 여전히 0이고, 실제 수익 채널은 Bing+AI다(0-2).

### 0-4. ⚠️ 세 번째 발견: 최대 쿼리 클러스터(태양광 CO2)가 엉뚱한 페이지로 매칭되고 있음

| 쿼리 | 노출 | 순위 |
|---|---|---|
| solar carbon footprint calculator | 16 | 91.4 |
| solar panels carbon footprint calculator | 8 | 87.3 |
| solar carbon offset calculator | 8 | 87.5 |
| co2 emission reduction with solar calculator | 7 | 94.9 |
| solar co2 offset calculator | 7 | 96.1 |
| solar panel carbon offset calculator | 6 | 85.5 |
| co2 saved per kwh solar calculator | 2 | 93 |
| co2 reduction calculator solar pv | 1 | 85 |
| solar pv carbon savings calculator | 1 | 100 |
| **합계** | **56** | **가중평균 90.8** |

- **56노출 = 이 사이트 최대 단일 토픽 클러스터**이고, 하필 수익화 1순위인 태양광 라인이다.
- 그런데 전용 페이지 `tools/solar-co2-offset-calculator.html`은 **노출 4건 / 순위 6위**뿐. 즉 위 56건은 이 페이지가 아니라 다른 페이지(홈 89@73.3이 가장 유력)로 매칭되고 있다.
- **페이지 자체는 문제 없음을 확인함**: title `Solar Carbon Footprint & CO2 Offset Calculator`, 1,424단어, 내부 인바운드 링크 9개, FAQ가 위 쿼리들과 거의 그대로 대응. **온페이지 문제가 아니라 구글의 페이지 선택 문제**다.
- ⚠️ **사용자 액션 필요 (2분)**: GSC UI에서 쿼리 `solar carbon footprint calculator`로 필터 → "페이지" 탭을 열어 **실제로 어떤 URL이 노출되고 있는지** 확인해서 알려줄 것. 홈페이지가 잡히면 처방(홈에서의 앵커 강화 + 홈 내 태양광 섹션 축소)이 달라진다. 이 확인 없이 추측으로 손대지 말 것.
- 앵커 텍스트 현황: 사이트 전체 인바운드 앵커가 전부 `Solar CO2 Offset Calculator` 계열 13건. 쿼리 상위형인 `solar carbon footprint calculator` 앵커가 **0건**임 — 확인 결과와 무관하게 앵커 다양화는 해도 손해 없음.

### 0-5. 구조·정합성 검증 결과 (v19 대비 변화)

- ✅ 구조 스캔(고아 닫힘태그 / div / h2~h4 / JSON-LD) **118파일 0건**.
- ✅ 내부 broken link **0건**(`assets/js/nav.js` 공용 푸터 포함).
- ✅ sitemap 118 URL 전부 실존, canonical 5개 디렉토리 인덱스 전부 정상(트레일링 슬래시 일관).
- ✅ GitHub Pages: 최신 커밋 `32c2a8c`가 `status: built`로 정상 반영됨. **v19에서 걱정한 `d99a019`/`d87bba2` 빌드 지연은 해소됐음 — 예상대로 API 지연이었고 콘텐츠 문제가 아니었다.**
- ⚠️ **FAQ 스키마-본문 불일치 6건** (v19의 7건에서 1건 감소):
  - `tools/water-usage.html` 3건 — 스키마 `How much water does the average household use per day?` vs 본문 `...average U.S. household...` / 스키마 `How much water does a washing machine use per load?` vs 본문 `How much water does a washing machine use?` / 스키마 `How can I reduce my household water usage?` vs 본문 `How can I reduce my water bill?`(**이건 표현 차이가 아니라 의미가 다름**)
  - `tools/washing-machine-water-usage.html` 2건, `tools/ac-running-cost.html` 1건.
  - water-usage는 노출 3위 페이지(56@60.5)라 우선 처리 가치 있음.
- ⚠️ **`tools/index.html`에 카드가 없는 tool 3개 발견**: `electric-bill-spike-calculator.html`(v19에서 이미 지적됨), **`solar-panel-count-calculator.html`(태양광 수익 라인인데 허브에서 링크 없음)**, `washing-machine-water-usage.html`(쿼리 `washing machine water usage calculator` 5노출 35위 — 사이트 내 최상위권 순위인데 허브 미연결). 카드 35개 vs 실제 tool 38개.
- ⚠️ **`tools/water-usage.html` 본문에 실질 중복 섹션 확인**: `Where Does Household Water Go?`(134단어)와 `Where Your Water Actually Goes`(100단어)가 같은 EPA 용도별 비율을 반복, `Highest-Impact Ways to Reduce Water Use`(186단어)와 `High-Impact Water Saving Upgrades`(99단어)가 같은 WaterSense 변기 13,000갤런 근거를 반복. 과거 일괄 확장 작업의 잔재로 보임. **전 사이트 토큰중복 스캔 결과 본문 중복이 확정된 건 이 파일 한 개뿐**(다른 후보들은 FAQ가 본문을 요약하는 정상 패턴이라 오탐).

### 0-5-1. ✅ 위 3건 전부 완료 (2026-08-10, 같은 날 후속 세션, 커밋 `1092985`)

- **카드 3개 추가**: `tools/index.html`에 `electric-bill-spike-calculator`(energy), `solar-panel-count-calculator`(solar), `washing-machine-water-usage`(water) 추가. 카드 38개 = 실제 계산기 38개 전부 일치 확인.
- **FAQ 불일치 6건 전부 해소**: water-usage 3건(2건은 표현 정렬, 1건은 답변 내용을 재확인해 의미가 맞는 스키마 쪽 문구로 정정), washing-machine-water-usage 2건, ac-running-cost 1건. **전체 사이트 FAQ 재스캔 결과 0건.**
- **water-usage.html 중복 병합**: 1쌍은 고유 정보(82갤런 세부 내역, 누수 감지법) 전부 보존하며 통합. 2쌍은 확인해보니 두 번째 목록이 첫 번째보다 정보량이 적은 완전 하위집합이라 고유 콘텐츠가 전혀 없었음 — 삭제 후 단어수 손실(8%대) 방지를 위해 6개 항목 종합한 신규 문단(3개 업그레이드 조합 시 연 19,600~22,400갤런/$118~134 절약) 추가. **H2 10개→8개, 전체 단어수 1902→1821(−4.3%)**, 구조/링크/FAQ 재검증 전부 0건.

### 0-5-2. ✅ P0-B 완료 (2026-08-10, 배치1~8, 최종 커밋 `2a322d8`) — **41개 파일 전수 검토 종료**

원본 41개 파일(`grep -rlE '13¢/kWh|\$0\.13' --include=*.html .`) 전부 검토 완료. **33개 재계산 반영, 8개는 의도적으로 미수정**(사유 아래). **이 목록은 더 이상 재확인할 필요 없음 — P0-B는 닫힌 작업임.**

**재계산 완료 33개** (커밋: `eea9695` 배치1(4) → `9dc387a` 배치2(7) → `4962a5f` 배치3(4) → `4a26492` 배치4(5) → `11a5b1e` 배치5(7) → `9bc5a78`/`b392963`/`96cf1e8`/`f339643` 배치6~7(6) → `2a322d8` 배치8(1, appliance-energy-cost.html)):
- 대부분 역산 검증(같은 파생금액이 kWh×0.13으로 정확히 나오는지 확인 후 ×0.18로 재계산) 통과.
- **결론 자체가 뒤집힌 케이스 2건 — 다음 세션 검수 시 특히 주의**:
  - `compare/induction-vs-gas-vs-electric-stove.html`: "induction이 $20-40 유리" → "거의 동률"
  - `tools/heating-vs-cooling.html`: 파일 자체가 명시한 가스-히트펌프 손익분기점(17¢/kWh)을 새 전국평균(18¢)이 넘어서면서 "히트펌프가 가스 이긴다" → "거의 대등"으로 정정
- **가스요금(1.10~1.30/therm)도 같이 발견해서 1.70으로 동반 수정한 파일**: `dryer-energy-cost.html`, `heating-cost-by-fuel.html`(입력값 P0-A 때 누락됐던 것 재발견), `electric-vs-gas-water-heater.html`(4행 표 전체), `how-much-does-it-cost-to-run-a-dryer.html`, `propane-vs-natural-gas.html`(JS 하드코딩 상수).
- **역산이 정확히 안 맞아 "비율 스케일링(×18/13)"으로 처리한 파일**(원본이 정확히 어떤 kWh 기준인지 특정 불가하지만, cost=kWh×rate가 선형이라 비율 스케일링은 수학적으로 항상 정확함): `tools/appliance-energy-cost.html`의 두 리스트, `blog/how-much-does-it-cost-to-run-ac.html`의 일부 항목 등.
- **작업 중 발견한 사이트 레이아웃 버그**(표 데이터행 border-bottom이 첫 셀에만 적용): 별도로 6개 파일 수정, 커밋 `a938bc9`(0-5-3 참고).

**의도적으로 미수정 8개(전부 사유 있음, 건드리지 말 것)**:
- `compare/central-ac-vs-window-unit.html` — 저가($35) 구간이 어떤 W/일수 조합으로도 역산 안 됨. 원본 결함.
- `compare/central-heat-vs-space-heater.html` — "$0.13–$0.25/kWh"는 계산된 금액이 아니라 저요금~고요금 州 스프레드 인용. 국가평균 갱신과 무관.
- `compare/electric-bike-vs-car.html`, `compare/ev-vs-gas-car.html`, `compare/public-transport-vs-car.html` — 전부 "$0.13/mile"이 휘발유차 마일당 비용이라 kWh 요금과 무관한 오탐. `ev-vs-gas-car.html`은 실제론 16¢(2025) 기준을 쓰고 있어 이것도 별도로 낡았지만 13¢ 프로젝트 범위 밖.
- `compare/electric-vs-gas-dryer.html` — **본문 자체에 자릿수 오류 있음**(5kWh×13¢=$0.65인데 $0.065로 표기, 3곳 모두 동일 오류로 전파됨). 요금 갱신과 무관한 콘텐츠 정확도 이슈, 별도 세션에서 원본부터 다시 계산해야 함.
- `blog/how-much-does-an-ev-save-on-fuel-costs.html` — Florida/Colorado 등 州별 요금 예시는 "국가평균"이 아니라 각 州 고유 수치라 범위 밖(주의: 처음에 실수로 FL을 국가평균으로 잘못 재계산했다가 되돌린 적 있음 — 재작업 시 같은 실수 주의). Colorado 행은 자체 $3.60/gallon과 안 맞고 $3.50 기준의 결과값이 나와 있는 것도 별도 결함으로 발견(미수정).
- `tools/washing-machine-energy-cost.html` — "$95/year 절감" 문구가 같은 파일의 hot/cold 리스트와 2.5배 안 맞고, 세탁기 타입별 비교 4항목도 명시된 W×분×rate로 역산 안 됨. 원본 콘텐츠 정확도 이슈.
- **부수적으로 발견된 별도 이슈(P0-B 범위 밖, 아직 미착수)**: `$1.10/therm` 또는 `value="1.10"/"1.30"` 잔존이 11개 파일 더 있음(`grep -rln '\$1\.10/therm\|value="1\.10"\|value="1\.30"' --include=*.html .`로 재확인). 가스요금 전용 배치가 필요함.
- `tools/appliance-energy-cost.html`의 냉장고 항목 — "150W avg" 라벨인데 실제 $ 범위는 44-70W 기준으로 역산됨(사이트 다른 곳의 확정된 $237/150W와 안 맞음). 라벨-수치 불일치, 미수정.

### 0-5-3. ✅ 표 레이아웃 버그 6건 수정 (2026-08-10, 커밋 `a938bc9`) — 사용자가 스크린샷으로 신고

- **원인**: 데이터 행에서 `padding`/`border-bottom` 인라인 스타일이 **첫 번째 `<td>`에만** 붙어있고 나머지 칸엔 없어서, 구분선이 첫 칸 밑에만 그어지는 버그. `solar-panel-cost-2026.html` 표에서 발견, 전 사이트 스캔해서 5개 더 찾음: `how-much-does-it-cost-to-run-ac.html`, `washing-machine-water-usage.html`, `solar-panel-count-calculator.html`, `appliance-energy-cost.html`, `heating-cost-by-fuel.html`. **전부 수정 완료, 재스캔 결과 0건.**
- colspan 요약행 4개(`heat-pump-dryer`, `heat-pump-water-heater`, `mono-vs-poly-solar`, `solar-panels-vs-battery-storage`)는 확인해보니 애초에 border-bottom이 없는 디자인이라 문제없음(오탐).
- **부수 발견**: `heating-cost-by-fuel.html`의 가스요금 입력 기본값이 P0-A 때 누락되어 `$1.10/therm` 그대로였음 → `$1.70`로 정정.
- ⚠️ **부수 발견 2 (미착수)**: `$1.10/therm` 또는 `value="1.30"` 잔존이 이 파일 말고도 **11개 파일 더** 있음(`grep -rln '\$1\.10/therm\|value="1\.10"\|value="1\.30"' --include=*.html .`로 재확인). 대부분 본문 서술. 전기요금(13→18¢) 프로젝트와 별개로, 가스요금(1.10/1.30→1.70) 전용 배치를 새로 만들어야 함. 아직 목록만 뽑아둔 상태.

### 0-6. 인덱싱 커버리지 — 미색인이 8 → 15로 늘어남 (2026-07-25)

| 사유 | 소스 | 페이지 |
|---|---|---|
| 찾을 수 없음(404) | 웹사이트 | 3 |
| 리디렉션이 포함된 페이지 | 웹사이트 | 3 |
| 적절한 표준 태그가 포함된 대체 페이지 | 웹사이트 | 2 |
| 발견됨 - 현재 색인이 생성되지 않음 | Google | 7 |

- 색인 생성된 페이지는 108(7/11) → **111(7/25 이후 정체)**. 즉 색인 +3인데 미색인 +7.
- 404 3건 / 리디렉션 3건은 이번 export에 **URL 목록이 포함돼 있지 않아 특정 불가**. canonical·sitemap·내부링크는 전부 정상이므로 사이트 내부 원인은 아닌 것으로 보임(리디렉션 3건은 `http://ecoenergycalc.com/` 계열일 가능성이 큼 — SC 페이지 목록에 http 버전이 1노출로 잡혀 있음).
- ⚠️ **사용자 액션 필요**: GSC → 페이지(색인 생성) 리포트에서 "찾을 수 없음(404)"과 "리디렉션이 포함된 페이지" 항목을 열어 **URL 목록을 export해서 다음 세션에 첨부**할 것. 그래야 원인 특정 가능.

### 0-7. 다음 세션(Sonnet) 작업 지시 — 우선순위 순

수익화 관점 우선순위. 1·2번은 반드시 이번 순서대로.

1. **[P0-A] 전기요금 기본값 일괄 갱신 (기계적, 저위험)** — 20개 tool의 요금 입력 `value="13"` → `value="18"`, 라벨/placeholder의 "13¢" 문구 동반 수정. `tools/ac-running-cost.html`(16)도 18로 통일. `tools/led-vs-incandescent.html` JS `0.15`, `compare/train-vs-plane-carbon.html` `0.134`도 0.18로. 가스류는 `heating-vs-cooling.html` $1.10→$1.70/therm, `dryer-energy-cost.html` $1.30→$1.70/therm(EIA 2026 범위 $1.45~1.95의 중앙값). **숫자 재계산이 없는 작업이므로 먼저 끝낼 것.**
2. **[P0-B] 본문 파생 금액 재계산 (고위험, 주의)** — 41개 파일의 본문/표에 13¢ 기준으로 계산된 달러 금액이 박혀 있음(예: `appliance-energy-cost.html`의 "150W 냉장고 1,314kWh/년 → $171/년", 표 전체가 13¢ 기준, "Common Appliance Energy Costs (U.S. Average, 13¢/kWh)" 제목 포함). **단가만 바꾸고 금액을 안 고치면 지금보다 더 나쁜 상태가 된다.** 파일 단위로 ①13¢ 언급 전수 추출 → ②각 금액이 어떤 kWh × 단가로 나온 건지 역산 → ③18¢로 재계산 → ④반올림 자릿수 원본 유지, 순서로 진행. 파일마다 끝나면 그 파일의 모든 금액을 다시 검산할 것. **dateModified 갱신 필수.**
3. **[P1] Bing/IndexNow 인프라** — 루트에 IndexNow 키 파일 생성(32자 hex, 파일명=키, 내용=키), sitemap 118 URL을 `api.indexnow.org/indexnow`에 일괄 제출하는 스크립트 작성 및 실행, robots.txt 확인(현재 정상). **키는 커밋되는 공개 파일이므로 비밀이 아님 — 다만 재생성 시 기존 제출이 무효화되니 한 번 정하면 바꾸지 말 것.** 사용자에게 Bing Webmaster Tools 등록을 안내할 것.
4. **[P2] 저비용 정리 3종** — ①`tools/index.html`에 누락 카드 3개 추가(`data-category` 유효값 사전 확인 필수) ②FAQ 스키마-본문 6건 정렬(water-usage 3, washing-machine-water-usage 2, ac-running-cost 1 — 본문 h3 문구를 스키마 쪽으로 맞추는 게 쿼리 대응상 유리) ③`tools/water-usage.html` 중복 섹션 2쌍 병합(내용 손실 없이 합치고 단어수는 유지).
5. **[P3] 신규 클러스터 후보: Community Solar** — 검증 결과는 0-8 참고. **사용자 승인 후 착수할 것.**
6. **compare/ 신규 페이지 금지 유지** (v19부터 3세션 연속 확인, 44파일에 노출 32건).

### 0-8. 신규 니치 검증: Community Solar (착수 전 사용자 승인 필요)

- **사이트 내 중복 0건 확인**: `grep -ril "community solar"` → **전 사이트 0건**. 태양광 페이지를 10개 넘게 가진 사이트에 커뮤니티 솔라가 통째로 없음.
- **경쟁 구도 검증(웹서치 2026-08-10)**: 검색결과 상위가 전부 **사업자 자체 계산기**(Perch Energy, Clearway, Neighborhood Sun, Nexamp, Finray) + EnergySage. **중립적 제3자 계산기가 없다** — v17 Demand Response, v19 Budget Billing과 정확히 같은 승산 패턴(경쟁자가 애그리게이터가 아니라 판매자 본인).
- **차별화 각도(이게 핵심)**: 사업자 계산기는 전부 "얼마 아끼는지"만 보여주고 **두 장 청구서 구조(유틸리티 청구서 + 사업자 청구서를 따로 낸다)를 숨긴다.** 이게 실사용자 최대 혼란 지점이다. 중립 계산기로 "실제 순지출이 얼마나 줄어드는가 / 두 청구서 합계는 얼마인가"를 보여주면 그 자체가 유일한 포지션이 된다.
- **미서비스 오디언스**: 이 사이트는 지금까지 전부 주택 소유자 대상이다. 커뮤니티 솔라는 **세입자·아파트 거주자·지붕이 안 되는 집** — 완전히 안 건드린 시장이고, 마침 이 사이트의 최다 노출 쿼리들(전기요금 절감)과 의도가 겹친다.
- **수익화**: 태양광 리드젠 라인 안에 그대로 들어감(0-6 v19 방침). 커뮤니티 솔라는 구독 전환 단가가 리드당 지불 구조로 잡히는 카테고리이고, 일반 태양광 리드가 $50~300/건 수준으로 재확인됨(2026-08 웹서치). 로컬 설치가 필요 없어 **전환 마찰이 지붕형보다 낮다**.
- **사실 정확도 주의(필수)**: ①커뮤니티 솔라는 **23개 주 + DC**에서만 운영됨 — "전국 어디서나"로 쓰면 사실오류 ②절감폭은 통상 **5~20%**, 사업자 광고 문구를 그대로 옮기지 말 것 ③크레딧이 청구서에 반영되기까지 **보통 2~3 청구주기** 걸림 ④지붕형 태양광이 가능한 주택 소유자에게는 **지붕형이 재무적으로 더 유리**하다는 점을 명시할 것(이걸 빼면 중립성이 무너지고, 이 사이트의 기존 태양광 자산과도 모순됨).
- **롱테일 타깃**: "is community solar worth it", "community solar vs rooftop solar", "community solar two bills explained", "how much does community solar actually save", "community solar for renters", "can I cancel community solar".
- **제안 구성**: `blog/is-community-solar-worth-it.html`(1,200~1,500단어) + `tools/community-solar-savings-calculator.html`(월 전기요금·할인율·유틸리티 요금인상률 입력 → 두 청구서 합계·순절감·지붕형 대비 비교) + `compare/` 신규는 금지이므로 기존 `blog/solar-panel-guide.html`·`tools/solar-panel-savings.html`·`blog/why-electric-bills-are-rising-ai-data-centers.html`과 상호링크 + 용어집에 "Community Solar", "Bill Credit" 2항목 추가.

### 0-9. GA 상세 (2026-07-13~08-09, 28일) — v19 대비

- 활성 사용자 **106명**(v19 87 → +22%), 신규 110, 이벤트 **750**(v19 904 → **-17%**), 활성사용자당 평균 참여시간 **39.2초**(v19 64초 → **-39%**).
- **사용자는 늘었는데 이벤트와 체류가 동시에 떨어졌다 = 저품질/봇 유입 증가.** 도시 분포가 이를 뒷받침: Singapore 13, **Boardman 5(AWS us-west-2)**, **Council Bluffs 3(Google 데이터센터)**, **The Dalles 1(Google 데이터센터)** — 합계 22명(21%)이 데이터센터 소재지. Busan 4는 사용자 본인.
- **실제 외부 인간 사용자는 대략 80명 선으로 봐야 함.** direct 82세션을 순수 트래픽으로 절대 과대평가하지 말 것(v19에서도 같은 경고).
- **copilot.com 4세션 — v19와 동일, 증가 멈춤.** v19에서 "3세션 연속 증가 확정"이라 썼으나 이번엔 횡보. perplexity는 이번에도 미집계. **AI 채널은 여전히 유일하게 살아있지만 자동 성장하지는 않는다 — llms.txt 유지만으로는 부족하고 Bing 인덱스 강화(0-2)가 실질 레버다.**
- GA 페이지뷰 상위(SC 노출과 다름, 둘 다 볼 것): 홈 83뷰 / water-usage 16 / home-energy-cost 12 / **driving-vs-flying-carbon 11(활성 10명)** / about 10 / **car-vs-ev-carbon 10(활성 9명)** / tools 허브 7 / ev-vs-gas-true-cost 6 / heating-vs-cooling 6.
  - `compare/driving-vs-flying-carbon`은 SC 노출 0인데 GA 방문 11 — **Bing 계열에서만 유입되는 페이지**. 0-2의 근거이자, Bing 최적화가 통할 페이지의 실례.
  - 이탈률 1.0인 페이지: solar-panels-vs-wind-turbine, refrigerator-energy-cost, washing-machine-water-usage, front-load-vs-top-load-washer, heat-pump-water-heater-vs-electric, heat-pump-vs-furnace, how-many-trees-to-offset, how-much-water-does-a-washing-machine-use, is-it-cheaper-to-heat-or-cool. 표본이 1~2명이라 통계적 의미는 없으나 다음 세션에 누적 추적할 것.

### 0-10. 페이지별 돌파 후보 (v19 표 갱신, 3개월 누적)

| 페이지 | 노출 | 순위 | v19 대비 |
|---|---|---|---|
| blog/solar-panel-guide | 13 | **7.5** | 유지 — 사이트 최고 자산 |
| blog/how-much-does-it-cost-to-run-a-refrigerator | 28 | 27.9 | 노출 25→28, 순위 24.1→27.9 (소폭 악화) |
| blog/solar-panel-cost-2026 | 8 | 13.8 | 유지 |
| tools/car-vs-ev-carbon | 7 | 13.9 | 유지 |
| compare/electric-vs-gas-water-heater | 8 | 22.1 | 순위 18.7→22.1 (악화) |
| compare/wind-vs-solar-energy | 8 | 26.5 | 유지 |
| tools/home-carbon-footprint | 8 | 27.9 | 유지 |
| tools/electric-bill / tools/solar-co2-offset-calculator | 4 / 4 | 6.3 / 6.0 | 순위는 최상위권인데 노출이 안 붙음 |

**노출 많고 순위 깊음(권위 문제로 분류했던 그룹)**: 홈 89@73.3, tree-planting-offset 57@81.3, water-usage 56@60.5, heating-vs-cooling 46@65.9, appliance-energy-cost 24@65.3. **단, water-usage는 이번에 본문 중복이 확인됐으므로(0-5) 순수 권위 문제가 아님 — "권위 문제라 손대지 말 것"을 이 페이지에는 적용하지 말 것.**

**섹션별 노출**: tools 244 / root 108 / blog 88 / compare 45 / glossary 1. compare는 44파일에 45노출로 여전히 최악(v19 32→45로 늘긴 했음).

**v19 신규 클러스터 추적**: `blog/is-budget-billing-worth-it` 노출 1 @88, 쿼리 "what is levelized billing" 1노출 @88. `tools/budget-billing-estimator`는 아직 노출 0. **커밋 5일 만의 첫 색인·첫 노출이므로 정상 궤도**, 다음 세션에 재확인할 것. `disclosure.html`은 아직 노출 0(정상).

### 0-11. 파일 개수 (2026-08-10 재확인)

- tools: **39개**(index.html 포함, 실제 계산기 38개)
- blog: **29개**(index.html 포함)
- compare: **44개**(index.html 포함)
- glossary: 1파일에 용어 **21개**
- 루트 HTML 5개(index, about, contact, privacy, disclosure)
- **총 HTML 118개, sitemap 118 URL** — 정합성 확인 완료.

---

## (아카이브) v19 문서 이하 — 2026-08-03 기준

## 0. v19 세션 핵심 요약 (2026-08-03, Opus 분석 세션) — ⚠️ **순위 대폭 개선 확인(88위→40위)** + 수익화 전략 근본 전환(AdSense 비의존)

### 0-1. ⚠️ 가장 중요: 순위 개선이 노이즈가 아니라 확정된 추세임
v18에서 "07-17/07-18 순위 개선은 표본이 작아 노이즈일 수 있다"고 판단했으나, **이번 데이터로 확정 추세임이 검증됨**. 노출 가중평균 순위 기준:

| 기간 | 노출 | 가중평균 순위 |
|---|---|---|
| 05-18~05-31 | 111 | 69.4 |
| 06-01~06-15 | 41 | 82.5 |
| 06-16~06-30 | 47 | 88.4 |
| 07-01~07-15 | 53 | 73.5 |
| **07-16~07-31** | **117** | **43.2** |
| **07-20~08-01** | **88** | **39.5** |

- 16일 연속 유지 + 동일 길이 구간 대비 노출 2.5배(47→117). 표본 노이즈로 설명 불가.
- 색인 페이지도 73(6월)→89(7/1)→**108(7/11 이후)**, 미색인 8개.
- **해석**: 신생 도메인 샌드박스 탈출 국면으로 판단. 그동안 "권위 문제라 시간이 답"이라고 미뤄둔 판단이 데이터로 확인됨 — 다음 1~2개월이 첫 클릭이 나오는 분기점이 될 가능성이 높음.
- **단, 클릭은 여전히 3개월 누적 0건.** 40위는 구글 4페이지라 CTR이 사실상 0인 게 정상. 첫 클릭을 만들려면 **몇 개 페이지를 10위 안으로 밀어넣는 것**이 유일한 경로 — 사이트 전체 평균을 올리는 게 아니라 상위 후보 소수에 집중할 것.

### 0-2. 페이지별 돌파 후보 (노출 × 순위 조합 기준, 다음 세션에도 이 표를 갱신할 것)
| 페이지 | 노출 | 순위 | 판단 |
|---|---|---|---|
| blog/how-much-does-it-cost-to-run-a-refrigerator | 25 | 24.1 | 노출 최다. 단 레드오션 확정(아래) |
| blog/solar-panel-guide | 13 | **7.5** | **이미 1페이지.** 사이트 최고 자산 |
| blog/solar-panel-cost-2026 | 8 | 13.8 | 2페이지 |
| tools/car-vs-ev-carbon | 7 | 13.9 | v18 보강 효과로 보임 |
| compare/electric-vs-gas-water-heater | 7 | 18.7 | v16 보강 효과 |
| compare/wind-vs-solar-energy | 8 | 26.5 | |
| tools/home-carbon-footprint | 8 | 27.9 | |

**노출은 많은데 깊은 순위(콘텐츠 아니라 권위 문제, 손대지 말 것)**: 홈 86@72.7, water-usage 56@60.5, tree-planting-offset 56@81.3, heating-vs-cooling 46@65.9, appliance-energy-cost 24@65.3.

**섹션별 노출**: tools 244 / root 108 / blog 83 / compare 32 / glossary 1. compare가 44개 파일로 최다인데 노출은 최소 — compare 카테고리는 투자 대비 회수가 가장 나쁜 섹션임이 3세션 연속 확인됨. **compare 신규 페이지는 당분간 만들지 말 것.**

### 0-3. v18 신규/보강 페이지 추적 결과
- `blog/demand-response-programs-...`: 노출 1, **순위 9** — 색인+상위 진입 성공
- `tools/ai-water-footprint-calculator`: 노출 1, **순위 7** — 성공
- `blog/ev-vs-gas-true-cost`: 노출 3, 순위 6 (v18 고마일리지 섹션 추가분) — "electric vehicle delivery fuel savings" 쿼리는 아직 순위 99, 미정착
- `tools/car-vs-ev-carbon`: 노출 7, 순위 13.86 (FAQ 추가 효과로 추정)
- `compare/well-water-vs-city-water`: 노출 1, 순위 90 — 부진
- **`tools/ai-carbon-footprint-calculator`: 노출 0건 (SC 페이지 목록에 아예 없음).** v18에서 추가한 이미지생성 모드는 쿼리 유입을 전혀 만들지 못함. AI 틈새는 v17부터 계속 경고했듯 이미 닫힘 — **AI+에너지 계산기 라인은 더 이상 확장하지 말 것.**

### 0-4. GA 분석 (2026-07-06~08-02, 28일)
- 활성 사용자 87명(v18 72명 대비 +21%), 신규 89, 이벤트 904, 평균 참여 64초.
- 소스: direct 69세션 / duckduckgo 14 / bing 9 / **copilot.com(ai-assistant) 4** / foundrlist(referral) 4 / yahoo 3 / ecosia 2 / Findly.tools 1 / eod.kittylaunch.org 1 / newtool.site 1.
- ⚠️ **google/organic 세션 0건.** SC 노출 375건이 전부 클릭으로 이어지지 않았다는 것과 정확히 일치.
- **copilot.com/ai-assistant: 1(v16) → 3(v18) → 4(v19). 3세션 연속 증가 확정.** perplexity는 이번엔 미집계. **AI 어시스턴트 경유가 이 사이트에서 유일하게 성장 중인 채널** — llms.txt 유지·갱신은 계속 최우선으로 다룰 것.
- direct 69세션은 실제 직접입력이 아니라 디렉토리 등재(foundrlist/kittylaunch/newtool/Findly, 사용자가 직접 등록 중)에서 리퍼러 유실된 것 + 봇 혼재로 추정. 순수 사용자 트래픽으로 과대평가하지 말 것.
- 이상치: heating-vs-cooling 39뷰/활성사용자 4명(1인당 10뷰) — 봇 또는 단일 세션 반복. 이 페이지 지표는 신뢰하지 말 것.

### 0-5. 이번 세션 검증 결과 (전부 통과)
구조버그(고아 닫힘태그/div/h2~h4/JSON-LD) 0건 · 내부 broken link 0건 · sitemap 115 URL 전부 실존 · GitHub Pages 최신 커밋(`3496d23`) `status: built` 정상.
**FAQ 매칭 15건은 v15부터 동일하게 유지 중이나, 이 중 8건이 `blog/solar-panel-guide.html` 하나에 몰려 있음** — 이 파일은 스키마에 FAQ 9개가 있는데 본문 h3는 5개뿐. 사이트 최고 순위 페이지(7.5위)에서 스키마-본문 불일치가 나는 것이므로 **경미 이슈가 아니라 우선 처리 대상으로 격상**(작업 지시는 아래 0-7).

### 0-6. ⚠️ 수익화 방침 전환 — AdSense 비의존 (사용자 지시, 2026-08-03)
**사용자 지시 원문 취지**: "우린 구글 애드센스에 의존하지 않는다. 수익이 되는 제휴 광고면 다 한다. AdSense는 게시 탈락 시 재심사 여부를 Opus가 판단한다. 다른 제휴/광고사도 마찬가지다. **AdSense보다 다른 제휴·광고가 이득일 때는 그 방향을 나에게 추천할 것.**"

**이번 세션 웹서치로 확인한 사실(2026-08 기준, 다음 세션에 재확인할 것):**
- **Ezoic: 2026-02-19부터 월 활성사용자 25만 명 요구로 변경됨.** 기존 "저트래픽도 가능"은 완전히 폐기된 정보. 현 트래픽(월 87명)으로는 논외. Mediavine/Raptive도 당연히 논외.
- 무제한 승인 네트워크(Adsterra, Infolinks, BidVertiser, Sovrn 등)는 가입 가능하지만, 월 87명 기준 수익은 사실상 0이고 스크립트만 추가돼 LCP만 나빠짐 — **현 단계에서 붙이지 말 것.** (Sovrn은 디스플레이+커머스 링크 자동전환을 동시 제공해서 나중에 재검토 가치는 있음)
- **Amazon Associates: 가입 후 180일 내 적격 판매 3건 미달성 시 계정 폐쇄.** 2026-04-14자 약관 개정으로 180일 배송완료 요건 추가, onsite halo 수수료 인하, "original content" 정의 강화까지 겹침. 홈임프루브먼트 3%, 주방 4.5%. **월 87명 트래픽에서 지금 가입하면 3건 미달로 계정을 날릴 확률이 매우 높음 → 지금 가입 금지. 월 1,000 사용자 이상일 때 가입할 것.**
- **태양광 리드젠 제휴가 이 사이트에 압도적으로 유리함**: 적격 리드당 $9.60(EnergySage/FlexOffers 경유, 쿠키 45일)에서 $75~300 수준. 리드 1건 = AdSense 기준 대략 3만~10만 페이지뷰에 해당하는 금액. 업계에서 **"인터랙티브 태양광 계산기"가 최고 전환 자산**으로 꼽히는데, 그게 바로 이 사이트의 기존 자산(`solar-panel-roi`, `solar-panel-savings`, `solar-panel-count-calculator`, 그리고 순위 7.5위의 `blog/solar-panel-guide`)임.

**→ 결론 및 사용자 추천 사항: 디스플레이 광고(AdSense 포함)는 이 사이트의 주 수익원이 될 수 없음. 태양광/홈서비스 리드젠 제휴를 1순위로 전환할 것.** 단계별 트리거는 아래.

| 단계 | 트리거 | 할 일 |
|---|---|---|
| 지금 (월 <1,000) | — | 배관만 깔기: 제휴 고지 페이지, privacy.html 문구 수정, FlexOffers 가입 신청(소규모 퍼블리셔 수용). **Amazon·디스플레이 네트워크 금지** |
| 월 1,000~10,000 | 태양광 클러스터에 유의미 트래픽 | 태양광 리드젠 CTA를 solar 계산기 4종에 삽입, 전환 측정 |
| 월 10,000+ | 세션 기준 | Journey by Mediavine(≈10k 세션), Amazon Associates, Sovrn 재검토 |

**AdSense 관련 현황 및 판단(Opus 판단으로 기록)**:
- 현재 112개 HTML이 `pagead2.googlesyndication.com` 스크립트를 로드하는데 `adslot`은 전부 빈 주석(`<!-- AdSense code here -->`)임. **즉 수익 0인 채로 외부 스크립트 비용만 지불 중.** `ads.txt`도 없음.
- **✅ 심사 상태 확인됨(2026-08-03, 사용자 확인): 아직 신청 중(심사 대기 상태), v14부터 5세션째 미확인이던 항목 이번에 해소.**
- **판단: 심사 대기 중이므로 스크립트 태그는 제거하지 말고 그대로 둘 것** — 심사 진행 중에 코드를 뺐다가 오히려 심사에 영향을 줄 수 있음. 결과가 나오면: (승인 시) 슬롯에 실제 `<ins>` 채울지 vs 리드젠 우선 방침 유지할지 재판단, (거절 시) 재심사 여부는 아래 트리거표대로 판단 — 현 트래픽에서 AdSense 기대수익은 월 $0.1 수준이라 재심사를 서두를 이유 없음. 재심사는 **월 5,000 사용자 이상 + 리드젠 실적이 안 나올 때**만 의미 있음.
- **다음 세션에서 계속 확인할 것**: 승인/거절 결과가 나왔는지가 최우선 확인 사항으로 유지.
- **제휴 링크를 넣기 전 반드시 선행할 것**: `privacy.html` 60행의 "EcoEnergyCalc is not affiliated with, endorsed by, or sponsored by any of the brands mentioned." 문구는 제휴 링크와 정면 충돌함 → FTC 준수 문구로 교체 필요. 제휴 고지(disclosure)는 링크가 있는 모든 페이지에서 접근 가능해야 함.

### 0-7. 다음 세션(Sonnet) 작업 지시 — 우선순위 순
1. ~~`blog/solar-panel-guide.html` FAQ 스키마-본문 불일치 해소~~ **✅ 완료(같은 세션 내 이어서 처리, 2026-08-03, 커밋 `d99a019`)** — 상세는 0-7-1 참고
2. ~~**신규 클러스터: Budget Billing / Levelized Billing**~~ **✅ 완료(2026-08-03, 커밋 `030957a`)** — 상세는 0-8-1 참고
3. ~~**제휴 배관 작업**: 제휴 고지 페이지 신설 + privacy.html 문구 수정~~ **✅ 완료(2026-08-03, 커밋 `d87bba2`)** — 상세는 0-8-2 참고. **실제 제휴 링크는 아직 미삽입**(지시대로 사전 정비만 완료), 사용자 승인 후 진행할 것
4. 냉장고 클러스터는 2026년 전기요금 수치(전국평균 17~18.56¢/kWh)만 갱신하는 선에서 소폭 보강 (레드오션이라 신규 URL 금지)

### 0-7-1. solar-panel-guide.html FAQ 수정 완료 기록 (2026-08-03)
- **원인**: 이 파일에 FAQPage JSON-LD 스키마가 **2개 별도 `<script>` 블록으로 중복 존재**(6문항+5문항, "How much do solar panels cost in 2026?" 1건은 완전 중복). 스키마 문항 중 8개가 본문 h3와 문자열 불일치 — 세액공제/페이백 관련 질문이 서로 다른 표현으로 2벌씩 있었고(예: "What is the solar panel payback period?" vs "How long does it take for solar panels to pay for themselves?"), 홈밸류/CO2offset/buy-or-lease 3개 질문은 아예 본문에 대응 섹션이 없었음.
- **처리**: 두 스크립트를 8문항짜리 스키마 하나로 병합(중복 문항 통합, 표현 불일치 문항은 본문 h3 텍스트에 맞춰 재작성), 본문에 없던 3개 질문(Should I buy or lease / How much CO2 do solar panels offset / Does going solar increase home value)은 기존 본문 섹션(Buying vs Leasing, CO2, Resale Value) 내용을 요약해 h3+답변으로 신규 추가. dateModified 2026-08-03 갱신.
- **세액공제 정보 재검증(웹서치)**: Section 25D 2025-12-31 종료 사실 IRS 공식 FAQ·SEIA·Congress.gov CRS로 재교차확인, 기존 서술 정확함 확인. 추가로 "리스/PPA는 Section 48E 상업용 크레딧을 2027년까지 여전히 활용 가능"이라는 뉘앙스를 buy-or-lease 답변에 보강(기존에 없던 디테일, solar.com 등 다수 소스로 확인).
- **검증**: 파일 단위 재스캔(div/h2~h4/JSON유효성/FAQ매칭) 전부 0건. 전체 사이트 재스캔 결과 이 파일 관련 이슈 0건(타 파일의 기존 경미한 FAQ 불일치 7건은 그대로, 이번 세션 대상 아님).
- **⚠️ GitHub Pages 빌드 확인 필요**: 커밋 `d99a019` push 확인(API `commits/main`으로 반영 확인됨)했으나, push 후 4분 넘게 `pages/builds/latest`가 이전 커밋(`d00796c`)에 머물러 있음 — 콘텐츠 diff는 없고 API 자체 지연으로 추정(handover 섹션 6/v13 선례와 동일 패턴). **다음 세션에서 가장 먼저 `pages/builds/latest`로 `d99a019` 이후 상태가 `built`인지 확인할 것.** 과도한 재트리거는 하지 않음.

### 0-8. ⚠️ 이번 세션 유일한 검증 통과 신규 니치: Budget Billing / Levelized Billing
- **사이트 내 중복 0건 확인**: `grep -ril "budget billing\|levelized billing\|LIHEAP\|bill assistance\|payment plan"` → 전부 0건. 전기요금을 주제로 하는 사이트에 청구·납부 프로그램 콘텐츠가 통째로 비어 있는 최대 토픽 공백.
- **경쟁강도 검증 결과**: 소비자용 "budget billing 계산기/판단 도구"가 **검색결과에 존재하지 않음**. 경쟁은 ①각 유틸리티 자체 안내 페이지(Wake EMC, Berea, AES Indiana 등 — 지역별로 파편화, 전국 단위 경쟁자 아님) ②일반 금융 블로그(WalletHub, PennyHoarder, Albert, electricityrates.com) 뿐. EnergyCAP·utilitycalculator.pro 등은 B2B이거나 다른 의도. **v17 Demand Response 성공 패턴과 정확히 동일한 경쟁 구도**(계산기 애그리게이터가 아니라 유틸리티 공식페이지가 경쟁자).
- **신선한 뉴스 훅**: 인디애나주 HEA 1002(2026, 2026-02-26 서명) — ⚠️ 이 세션에서 처음 정리한 표현("주 단위 표준으로 일괄 전환")이 부정확했음이 실제 콘텐츠 작성 중 재검증(법안 원문 legiscan.com, AES Indiana/NIPSCO 공식 고지, Taft/Mondaq 법무 요약)으로 드러나 바로잡음: **의무 자동가입 대상은 LIHEAP 등 에너지지원 자격/신청 고객뿐**이고(2026-06-30 이후 첫 청구주기부터, 옵트아웃 가능), 그 외 일반 고객은 여전히 선택 가입임. 다만 "Budget Billing"이라는 명칭 자체를 "Levelized Billing"으로 바꾸도록 강제하는 조항(추가 고객보호 조치 없이는 구 명칭 사용 금지)이 있어 유틸리티들이 폭넓게 리브랜딩 중인 것은 사실(AES Indiana 2026-08-01부터, NIPSCO 2026-07-01부터 명칭 변경 확인). **다음에 이 소재로 글을 더 쓸 경우 이 구분을 반드시 유지할 것** — "전 고객 의무화"로 서술하면 사실오류.
- 2026 상반기 미국 유틸리티 요금인상 신청액 $186억(Q2만 $92억, 전년 Q2 대비 +26%), 미국 가구 6곳 중 1곳이 공과금 연체(NEADA) — 시즌성·화제성 모두 충족, 확인 완료.
- **롱테일 타깃**: "is budget billing worth it", "budget billing vs levelized billing", "will I owe money on budget billing", "budget billing true up", "does budget billing save money", "budget billing pros and cons"
- **주의**: budget billing은 요금을 **줄이지 않고 평탄화만 한다**는 게 핵심 팩트임. 절약 상품처럼 서술하면 사실오류가 됨. true-up(정산월) 리스크, 이탈 시 이연잔액 즉시 정산, 가입 요건(12개월 이력·연체 0원)까지 균형있게 다룰 것.

### 0-8-1. Budget Billing 클러스터 완료 기록 (2026-08-03, 커밋 `030957a`)
- **생성**: `blog/is-budget-billing-worth-it.html`(약 1,550단어, FAQ 4개), `tools/budget-billing-estimator.html`(계산기 — 최고월/최저월/현재평균/예상요금인상률 입력 → 평탄화 월납부액·계절별 현금흐름차·true-up 위험범위 출력, FAQ 3개).
- **계산기 로직**: `parseFloat(x)||기본값` 안티패턴 미사용, `isNaN` 체크로 처리(handover 10-8 준수). true-up 범위는 레벨라이즈드(소액·잦은 정산)와 전통적 버짓빌링(연 1회 대규모 정산)의 차이를 반영해 low/high 범위로 제시하고, result-note에 "견적 아님" 고지 명시(v17 DR 계산기와 동일 처리).
- **용어집**: `glossary/index.html`에 "Budget Billing", "True-Up" 2개 항목 추가(스키마+본문 정확 매칭 확인, dateModified 갱신).
- **상호링크**: `tools/electric-bill-spike-calculator.html`, `blog/reduce-electric-bill.html`, `blog/demand-response-programs-get-paid-to-save-energy.html`, `blog/why-electric-bills-are-rising-ai-data-centers.html` 4개 파일 전부 양방향 링크 추가 완료. 자기참조 링크 0건 확인.
- **인프라 갱신**: sitemap.xml(신규 2개 URL, 총 117개 확인), llms.txt(계산기 수 37→38, 신규 항목 2개 추가), tools/index.html(`data-category="energy"` 카드 추가 — 유효 카테고리값 사전 확인함), blog/index.html(`data-date="2026-08-03"` 카드 추가).
- **compare/ 신규 없음** — 지시대로 준수.
- **검증**: 전체 사이트 재스캔 결과 구조 이슈 0건, FAQ 불일치는 기존 7건 그대로(이번 세션 대상 아님, 타 파일), 용어집 불일치는 기존 1건 그대로(Demand Charge/TOU, v17부터 미해결), broken link 0건, sitemap-파일시스템 정합성 확인(117 URL 전부 실존, tools/blog/compare 파일 전부 sitemap에 존재).
- **GitHub Pages 빌드 확인**: 커밋 `030957a` push 후 `pages/builds/latest`가 `built` 상태로 정상 반영됨(약 80초 소요, 이번엔 지연 없었음).
- **참고(이번 세션 발견, 별건)**: `tools/electric-bill-spike-calculator.html`가 애초에 `tools/index.html` 카드 목록에 없었던 것을 발견함(이번 작업 범위 밖이라 손대지 않음). 다음 세션에서 추가 검토 가치 있음.

### 0-8-2. 제휴 수익화 사전 정비 완료 기록 (2026-08-03, 커밋 `d87bba2`)
- **`privacy.html` 60행 수정**: "not affiliated with, endorsed by, or sponsored by any of the brands mentioned" 문구를 FTC 준수형으로 교체 — 브랜드명은 정보제공 목적, 일부 링크는 제휴링크일 수 있고 사용자 추가비용 없음, `disclosure.html`로 링크. "Last updated" 날짜도 2026-08-03으로 갱신.
- **`disclosure.html` 신규 생성**(487단어, about.html 구조 그대로 복제): 수익 구조(광고+제휴), 편집 독립성 선언("리뷰나 순위는 대가로 좌우되지 않는다"), 계산기 결과가 제휴사와 무관하게 공개 데이터·표준 공식으로 산출된다는 명시적 문단, FTC 고지 취지 설명, contact.html 연결.
- **⚠️ 실제 제휴 링크는 이번 세션에 넣지 않음** — 지시대로 사전 정비만 완료. 실제 제휴 프로그램(FlexOffers 등) 가입 및 링크 삽입은 사용자 승인 후 별도 세션에서 진행할 것(섹션 0-6 단계별 트리거 참고).
- **푸터 링크**: `assets/js/nav.js`의 공용 푸터 템플릿(전 페이지 공통 렌더링)에 Disclosure 링크 1곳 추가 — "Site" 링크그룹과 하단 카피라이트 줄 양쪽에 반영해 118개 전 페이지에 한 번에 적용됨. `node --check`로 JS 문법 검증 완료.
- **인프라 갱신**: sitemap.xml(신규 1개 URL, 총 118개 확인), llms.txt(Core Pages 섹션에 disclosure 항목 추가).
- **⚠️ ads.txt는 지시대로 생성하지 않음** — AdSense 심사 상태(현재 "심사 대기 중", 섹션 7-0 참고)가 완전히 확정되기 전까지는 보류. **다음에 만들 때 확인할 것**: 승인이 나오면 AdSense 게시자 ID로 정식 ads.txt를 생성하고, 만약 이후 다른 제휴/광고 네트워크(Sovrn 등)를 추가로 붙이게 되면 그 네트워크의 판매자 ID도 함께 등록해야 함(복수 항목 가능).
- **검증**: 전체 사이트 구조 스캔(div/h2~h4/JSON) 0건, `assets/js/nav.js`를 포함한 전체 broken link 스캔 0건(공용 푸터 템플릿 링크까지 별도로 검증함), sitemap-파일시스템 정합성 확인(118 URL 전부 실존).
- **⚠️ GitHub Pages 빌드 확인 필요**: 커밋 `d87bba2` push 확인(API `commits/main`으로 반영 확인됨)했으나, push 후 4분 넘게 `pages/builds/latest`가 이전 커밋(`c725b2c`)에 머물러 있음 — v13/v19-1(solar-panel-guide) 때와 동일한 API 자체 지연 패턴으로 추정, 콘텐츠 diff 문제 아님. **다음 세션에서 가장 먼저 `pages/builds/latest`로 `d87bba2` 이후 상태가 `built`인지 확인할 것.** 과도한 재트리거는 하지 않음.
- **참고(발견, 별건, 이번 작업 범위 밖이라 손대지 않음)**: `about.html`의 "How We Keep This Free" 섹션이 "Ads are served through Google AdSense; we don't hand-pick advertisers or accept sponsored placements"라고만 서술 중 — 섹션 0-6의 AdSense 비의존·제휴 우선 방침과 어긋나는 낡은 문구임. 실제 제휴 링크를 넣는 다음 단계에서 이 문단도 함께 갱신할 것(제휴는 "판매자를 골라 우대"하는 것이 아니라 계산기 로직과 무관한 순수 링크라는 disclosure.html의 논리를 그대로 가져오면 됨).

---

## 0-9. v18 세션 요약 (2026-07-27) — EV 클러스터 보강 3건 + AI 계산기 이미지생성 모드 추가, 신규 페이지 후보는 전부 레드오션으로 확인되어 보류

- **작업 방식 확인**: 이번 세션에 사용자가 재확인한 지침 — ①신규 콘텐츠는 반드시 기존 파일 중복확인 + 웹서치 경쟁강도 확인(롱테일 전략) ②"AI검색은 도메인 권위보다 콘텐츠 품질(문제해결/비교분석형)이 중요"하다는 방향성 재강조 ③수익화(AdSense) 관점 우선순위 ④대시보드/시각화 없이 텍스트로만 분석 보고 ⑤작업 끝나면 handover.md도 갱신해서 같이 push ⑥완료 후 화면 깨짐 확인 필요한 페이지만 링크 제공.
- **세션 시작 시 재검증 스크립트 전부 실행**: 구조버그(div/h2/JSON-LD) 0건, FAQ-본문 매칭 15건(전부 v15~v17에 이미 확인된 기존 경미한 이슈, 신규 없음), 글로서리 DefinedTermSet 매칭 1건(기존과 동일, "Demand Charge/Time-of-Use Rate"), 내부링크 broken-link 0건, sitemap.xml 115개 URL 전부 실제 파일 존재 확인. **GitHub Pages 마지막 빌드(`11b86cc`, v17 종료 커밋) 상태 `built` 정상 확인** — v17에서 우려했던 빌드 지연은 해소된 상태였음.
- **SC 데이터 분석 (최근 3개월, perf 차트는 07-24까지, Coverage 차트는 07-10까지 — 통상적인 리포트 지연 폭, 파일 자체는 신규였음)**: **클릭 여전히 전 쿼리 0건**, 대부분 쿼리 평균 순위 60~100위대로 기존 패턴과 동일. 다만 EV/냉장고/온수기/공간히터 관련 일부 쿼리는 13~20위권까지 올라와 있음(`car-vs-ev-carbon.html` 관련 쿼리 순위 13.86, "how much does refrigerator cost" 17.87, "gas vs electric water heater monthly cost" 17.5, "is it cheaper to run space heaters or central heat" 15) — 이 페이지들이 상대적으로 성과가 좋은 편. Coverage "심각한 문제"에 리디렉션 3건/404 2건/크롤링됨-미색인 6건 여전히 URL 특정 불가(CSV 내보내기 한계, 반복 확인된 사항) — 이번에도 GSC UI에서 직접 확인 필요.
- **GA 데이터 분석 (6/29~7/26, 28일)**: 활성사용자 72명, Direct/(none) 트래픽 압도적(49~69/72). **copilot.com/ai-assistant 유입이 1건→3건으로 증가** (v17 대비) — AI 어시스턴트 경유 트래픽이 서서히 늘어나는 추세로 판단되나 표본이 작아 확정 신호는 아님, 다음 세션에서도 계속 추적할 것. 도시별 데이터에 Boardman(OR)·Council Bluffs(IA) 등 데이터센터 밀집 지역이 잡혀 일부는 봇/크롤러 트래픽일 가능성 있음(참고만, 조치 불필요). 페이지별로는 appliance-energy-cost(55뷰)·heating-vs-cooling(45)·water-usage(34)·car-vs-ev-carbon(33)·electric-bill-spike-calculator(29)·solar-panel-count-calculator(26) 등이 상위 — 이번 세션 신규 데모 없이도 v17 신규 페이지 `demand-response-programs` 블로그가 벌써 GA 4뷰 기록(빠른 반응).
- **⚠️ 신규 콘텐츠 후보 검토 결과 — 웹서치로 확인한 4개 후보 전부 레드오션으로 확인, 신규 페이지 보류**:
  1. "배달/라이드셰어 드라이버 EV 절약 계산기" (SC 쿼리 "electric vehicle delivery fuel savings" 1회 노출에서 착안) — Coltura(대형 비영리, EVQ 파워드), Mystro(라이드셰어/배달 전용 cost-per-mile 계산기), Healvanna 등 경쟁 존재. 완전 무경쟁은 아니라고 판단.
  2. "AI 이미지생성 탄소발자국 계산기" — aiimpactcalculator.com(LLM Impact Tracker, 이미 이미지생성 옵션 포함), CalcWolf 등 전용 계산기 이미 존재 — v17에서 우려한 "AI 에너지 틈새 폐쇄 속도가 매우 빠르다"가 이번에도 확인됨.
  3. "수영장 히터 가스 vs 전기 vs 히트펌프 계산기" — Trouble Free Pool, poolchemicalcalculator.com 등 전용 계산기 다수 + 블로그 다수. 레드오션.
  4. "전기 vs 가스 잔디깎이 운영비 계산기" — RunWatts(기존에도 확인된 애그리게이터), lawncalcpro.com 전용 계산기 존재. 레드오션.
  - **결론/패턴 재확인**: v15~v17에 이어 이번에도 "특정 가전/장비 단일 운영비 계산기" 유형 신규 후보는 검토할 때마다 이미 전용 계산기 사이트가 존재함 — 이 유형의 완전 신규 페이지 발굴은 계속 어려워지는 추세. **대신 이번 세션은 신규 URL을 만드는 대신, ①실트래픽 있는데 FAQ가 아예 없거나 얇은 기존 페이지 보강 ②이미 순위가 붙어있는 페이지의 키워드 갭(고마일리지 운전자 등)을 신규 섹션으로 흡수 ③경쟁사가 이미 갖춘 기능(이미지생성 모드)을 기존 계산기에 추가해 기능 격차 해소 — 세 가지 방식으로 전환.** 이 판단은 v14 세션(사실오류 수정 우선, 신규 0건) 선례와 같은 맥락 — 무리하게 레드오션에 신규 페이지를 밀어넣기보다 기존 자산 강화가 이번 세션엔 더 합리적이라고 판단.
- **보강 작업 4건 (신규 페이지 0건)**:
  1. `blog/ev-vs-gas-true-cost.html` (SC 순위 6위로 사이트 내 최상위권인데 FAQ가 아예 없었음) — "고마일리지 드라이버(배달/라이드셰어)" 신규 섹션 추가: 마일당 절약이 마일리지에 비례해 커진다는 점, 12,000mi/yr 평균 운전자 대비 35,000mi/yr 기준 손익분기 18~30개월로 단축되는 계산, 자택충전 접근성이 핵심 변수라는 점, **2026년 7월 IRS 표준 마일리지율이 72.5¢→76¢로 연중 인상된 최신 사실**(가스값 상승 반영, 웹서치로 확인한 매우 신선한 뉴스 — EV/가스차 무관하게 동일 정액 공제라 EV의 실제 원가 우위를 못 반영한다는 포인트로 연결) 반영. FAQ 3개 신규(스키마 매칭 확인). SC 쿼리 갭("electric vehicle delivery fuel savings")도 자연스럽게 커버.
  2. `tools/car-vs-ev-carbon.html` (SC 순위 13.86위, GA 33뷰로 실트래픽 있는데 FAQ 0건) — FAQ 3개 신규 추가(제조배출/그리드별 비교/배터리 크기별 배출 질문).
  3. `compare/ev-vs-gas-car.html` (588단어로 얇고 FAQ 0건) — 고마일리지 드라이버 섹션(짧게, 위 블로그로 링크 유도해 콘텐츠 중복 방지) + FAQ 3개 신규.
  4. `tools/ai-carbon-footprint-calculator.html` — 이미지생성 모드 옵션 2종(diffusion ~6Wh, 고품질/멀티스텝 ~15Wh) 추가. Scientific Reports(2024) 동료검토 연구의 DALL-E2 ~2.2g CO2e/image 수치와 CalcWolf의 "텍스트 대비 2~30배" 추정치를 근거로 명시, 비디오생성은 더 높다는 점도 언급. 본문 신규 섹션 + FAQ 1개 추가(기존 3개 FAQ에 이어 4번째). 메타설명/JSON-LD description/llms.txt 전부 이미지생성 반영해서 갱신.
  - **작업 중 자체 발견 실수**: FAQ 스키마에 4번째 질문("이미지생성이 챗봇보다 에너지 많이 쓰나?")을 추가하면서 본문에 대응하는 h3+답변을 넣는 걸 깜빡함 — 재검증 스크립트(FAQ 매칭)로 즉시 발견해서 수정함. **교훈 재확인**: FAQ 스키마와 본문은 반드시 스크립트로 검증할 것(섹션 4-3 규칙 그대로 적용됨, 신규 세션에서도 한 번 더 안전하게 걸러짐).
- **전체 재검증 후 커밋**: 구조/FAQ매칭/글로서리/broken-link 스캔 전부 통과(신규 이슈 0건) 확인 후 커밋 1건으로 push 완료. 커밋 메시지에 스킵한 4개 레드오션 후보와 사유 기록.
- **파일 개수 변동 없음(2026-07-27 세션 종료, v17과 동일)**: tools 38개, blog 28개, compare 44개, glossary 1개 파일에 용어 19개 — 이번 세션은 신규 URL 추가 없이 기존 4개 파일만 수정했기 때문.
- **다음 세션 우선순위**:
  1. 새 SC 데이터로 이번 세션 보강 페이지(특히 `blog/ev-vs-gas-true-cost.html`, `compare/ev-vs-gas-car.html`)의 "electric vehicle delivery" 관련 쿼리 노출 여부 확인, `tools/ai-carbon-footprint-calculator.html`의 이미지생성 관련 신규 쿼리 유입 확인.
  2. copilot.com/ai-assistant 유입이 3세션 연속 증가 추세인지 다음 GA 데이터로 재확인.
  3. AdSense 심사 결과 — 이번 세션도 사용자가 언급 안 해서 확인 못함, 여전히 최대 수익화 레버이므로 다음 세션에서 먼저 물어볼 것.
  4. 레드오션으로 확인한 4개 후보(배달 EV/AI이미지생성/수영장히터/전기잔디깎이)는 재검토 불필요 — 확정.
  5. Coverage의 404/리디렉션/미색인 URL 특정을 위해 사용자에게 GSC UI 직접 확인 요청 계속 필요(반복 확인된 한계).
  6. `blog/ev-vs-gas-true-cost.html`의 "article-meta" 읽기 시간 텍스트("9 min read")가 이번 보강으로 실제 분량이 늘었으니 다음에 손볼 여유 있으면 "10 min read"로 미세 조정 가능(우선순위 낮음, 사용자가 신경 안 쓸 수준).

---



- **이번 세션은 SC/GA 신규 데이터 없이 진행** (사용자가 파일 첨부 안 하고 "오늘은 신규를 폭넓게 찾아보자"로 시작) — 순수 키워드 리서치 + 경쟁강도 체크 세션.
- **외부 변경 확인**: 세션 시작 시 pull하니 사용자가 직접 GitHub 웹에서 index.html에 커밋 2건(`8408ae1`, `31a0a47`) 추가한 상태였음 — KittyLaunch/Sell With Boost 배지 링크 추가(사용자가 채팅에서 직접 진행한다고 했던 것). 내 작업과 충돌 없음, 확인만 하고 넘어감.
- **⚠️ 매우 중요한 발견: 2026년 7월 중순 현재, "가전/에너지 running-cost 계산기" 유형은 거의 모든 카테고리가 이미 레드오션임.** 이번 세션에 폭넓게 조사한 14개+ 키워드 후보 전부 아래처럼 확인됨:
  - 전기벽난로 운영비, 크리스마스 조명 전기료, TOU(시간대별 요금) 절약 계산기, 커뮤니티솔라 vs 지붕솔라, EV 충전비용(마일당), VPP/홈배터리 페이백, 뱀파이어파워/팬텀로드, EV 배터리 열화, EV 겨울 히터 vs 시트히터 항속거리, 잔디 급수 스케줄, 패스트패션 탄소발자국, 그로우라이트 전기료, 웰워터 vs 상수도 — **전부 8개 이상의 전용 계산기 애그리게이터 사이트가 이미 존재**(SlashPlan, EnergyBot, GridHacker, calculator.academy, tooliro, ecocostsavings, learnmetrics, greenenergycalc.com(우리 기존 경쟁사!), evcalcs, agentcalc, localaimaster 등).
  - **특히 주목**: 지난 세션(v16) 성공 패턴이었던 "AI+에너지" 틈새(로컬 AI GPU 전기료 계산기)조차 이미 4~5개 전용 사이트가 생겨서 빠르게 닫히고 있음 — 이 패턴(경쟁자 없는 신흥 틈새 발굴)의 유효기간이 매우 짧다는 걸 확인. 앞으로 신규 콘텐츠 발굴 시 "지금 이 순간 경쟁자가 없다"는 것에 안심하지 말고, 매 세션 새로 검색해서 재확인할 것.
- **결국 찾은 상대적으로 나은 후보: Demand Response(수요반응) 프로그램** — 여름철 피크타임에 에어컨 사이클링을 유틸리티에 맡기면 연 $25~160+ 받는 프로그램. 경쟁강도 확인 결과 이 주제는 계산기 애그리게이터가 아니라 **각 유틸리티 자체 공식페이지(SCE/PG&E/ConEd/National Grid)와 콘텐츠형 가이드 1곳(energy-solutions.co) 정도**만 있어 상대적으로 경쟁 낮음. 범용 계산기는 유틸리티마다 금액이 천차만별이라 오히려 부정확해질 위험 있다고 판단해 **계산기가 아니라 문제해결형 정보 가이드**로 작성(사용자가 강조한 "AI검색은 문제해결/비교분석형 콘텐츠가 유리하다" 원칙 반영). 7월 폭염 시즌 타이밍도 적절.
  - `blog/demand-response-programs-get-paid-to-save-energy.html` 신규 추가. 내용: DR 작동원리(central AC 컴프레서 15~20분/시간 사이클링), 실제 수익 범위($25~100 기본, SCE 최대 $160, 배터리/EV차저 연동 시 더 높음), Direct Load Control vs BYOT(스마트서모스탯) 프로그램 비교, 쾌적성 트레이드오프에 대한 균형잡힌 분석(무리하게 좋다고만 안 하고 override 남용 시 탈락 위험 등 단점도 명시), 가입 방법 안내. FAQ 3개(스키마 포함).
  - 기존 `tools/electric-bill-spike-calculator.html`, `tools/ac-running-cost.html`, `compare/smart-thermostat-vs-programmable.html`과 전부 상호링크, blog/index.html/sitemap.xml/llms.txt 반영 완료.
- **보강 1건**: `compare/portable-ac-vs-window-ac.html` — FAQ 3개(스키마 포함) 추가. 세 번째 FAQ는 신규 DR 블로그와 자연스럽게 연결되는 질문("포터블/윈도우 에어컨도 DR 프로그램에 등록 가능한가?" → 보통 불가, DR은 중앙집중식 에어컨 위주라는 실질적 답변)으로 설계해서 두 글이 서로를 강화하도록 함.
- **재스캔+검증**: 신규/수정 파일(demand-response 블로그, portable-ac-vs-window-ac, electric-bill-spike-calculator, ac-running-cost, smart-thermostat-vs-programmable) 대상 구조버그+FAQ매칭+JSON중복키+div균형 전부 개별 확인 + 전체 사이트 재스캔 — 신규 이슈 0건.
- **GitHub Pages 빌드 확인**: 커밋 후 `pages/builds/latest`로 상태 확인 — `status: building` → 약 40초 후 `status: built`, commit sha 일치 확인 완료.
- **다음 세션 우선순위**: (1) 이번에 확인한 "가전 계산기 레드오션" 현황을 감안해, 신규 콘텐츠 발굴 시 계산기보다 "문제해결형 정보 가이드" 포맷을 우선 고려할 것(오늘 demand-response 사례처럼), (2) 이번 세션에 확정적으로 스킵한 14개 키워드는 다시 검토할 필요 없음(전부 레드오션 확정), (3) 새 SC/GA 데이터 오면 이번 세션 신규 페이지들(demand-response 클러스터 4개) 노출 여부 확인 — 7/24 게시라 최소 1~2주는 지나야 반영될 것, (4) 우물물 vs 상수도 비교는 오늘 유일하게 "계산기보다 판매업체 리드젠 콘텐츠"가 지배적인 니치였지만 우리 사이트에 관련 클러스터가 전혀 없어서 보류함 — 사용자가 원하면 다음에 새 필러(용어집 용어 추가 포함)로 제대로 붙여볼 것, (5) AdSense 심사 결과 여전히 미확인(사용자가 언급 안 하면 먼저 꺼내지 말 것 원칙 유지).

### v17 세션 후반 — 사용자 지적으로 "제대로 된 클러스터"로 확장 (tool + compare + glossary 추가)
- 사용자가 "블로그 1건은 클러스터가 아니지 않냐"고 지적 → Demand Response 주제를 진짜 클러스터로 확장.
- 확장 전 재확인 웹서치: "demand response 계산기"로 검색해보니 Enel X, Sympower, Energy Toolbase, LoadViz Pro, David Energy 등 계산기가 다수 나오지만 **전부 B2B/상업시설용(kW/MW 단위, 산업 고객 대상)**이었고, **가정용(residential) 대상 계산기는 실제로 하나도 없었음** — 이 갭을 확인하고 진행 결정.
- `tools/demand-response-savings-estimator.html` 신규: 프로그램 유형 4종(기본 AC사이클링/BYOT/프리미엄/배터리·EV연동) + 등록기기 수 입력 → 연간 예상 수익 범위 출력. 유틸리티마다 실제 금액이 크게 다르다는 점을 결과문구+FAQ에서 명확히 고지해서 과신 방지(정확한 견적 아님을 반복 강조).
- `compare/demand-response-vs-time-of-use-vs-solar-battery.html` 신규: DR/TOU/솔라+배터리 3가지를 초기비용·연간가치·트레이드오프 기준 비교표+분석. 세 가지 동시 병행 가능하다는 점도 FAQ에 명시.
- `glossary/index.html`: "Demand Response (DR)", "BYOT (Bring Your Own Thermostat)" 용어 2개 신규(스키마+본문 매칭 확인).
- 결과적으로 blog(v17 초반)+tool+compare+glossary 4개 페이지가 전부 상호링크된 완결 클러스터 완성. tools/index.html/compare/index.html 카테고리 필터 확인 후 정확한 data-category 값(heating/energy) 사용해서 카드 추가(처음에 "energy"를 compare 쪽에 잘못 넣었다가 compare 페이지의 유효 필터 목록에 "energy"가 없는 걸 발견하고 "heating"으로 수정함 — **교훈: 새 카드 추가 시 반드시 해당 index.html의 setFilter 버튼 목록에서 유효한 카테고리 값을 확인할 것, tools와 compare가 서로 다른 카테고리 셋을 씀**).
- compare 페이지 본문 작성 중 자기참조 링크 실수(같은 페이지를 링크로 걸어놓음) 발견 즉시 수정 — 새 페이지 작성 후 자기 URL이 본문 링크에 들어가 있는지도 체크리스트에 추가할 만함.
- 전체 재스캔(구조+FAQ매칭+JSON유효성+div균형) + **신규: 내부링크 broken-link 체크(href가 실제 파일로 존재하는지)**도 추가로 실행 — 전부 통과.
- **파일 개수 최종(2026-07-24 세션 종료)**: tools 37개, blog 28개, compare 43개, glossary 1개 파일에 용어 17개.

### v17 세션 마지막 — 두 번째 신규 클러스터: 우물물 vs 상수도 (compare + glossary 확장)
- 사용자가 "지금 할 수 있는 건 바로 하는 게 맞다"고 해서, 앞서 백로그로 남겨뒀던 "우물물 vs 상수도" 니치를 바로 진행함.
- `compare/well-water-vs-city-water.html` 신규: 우물 굴착비 + 상수도 요금 + 우물 펌프 전기료 + 연간 테스트/유지비를 입력받아 실제 손익분기 연수를 계산하는 페이지. 경쟁강도는 중간(welldrillingcosts.com 등 전용 계산기 존재)이었지만, 계산기가 아니라 판매업체 리드젠 콘텐츠가 더 지배적인 니치였고 우리 사이트의 water 클러스터(water-usage, rain-barrel-vs-municipal-water 등)에 자연스럽게 연결 가능해서 진행 결정.
  - **정합성 체크**: 본문에 "상수도 요금은 매년 3-5% 오른다"는 서술이 있는데 계산기의 10/20년 비교는 단순화를 위해 고정요금을 가정 — 서로 모순처럼 안 보이게 result-note에 "이 가정 때문에 실제 우물의 이득은 여기 표시된 것보다 클 가능성이 높다"고 명시해서 사전에 방지함(v16의 온수기 페이지 교훈 재적용).
- `glossary/index.html`: "Aquifer", "Water Softener" 용어 2개 신규(스키마+본문 매칭 확인).
- **⚠️ 부수 발견 및 수정**: `compare/index.html`의 필터 버튼 목록에 애초에 "water" 카테고리가 없었는데, 기존 `rain-barrel-vs-municipal-water.html`/`low-flow-vs-standard-showerhead.html` 2개 파일이 이미 `data-category="water"`로 등록되어 있어서 **필터 버튼을 눌러도 이 두 페이지는 절대 안 보이는 잠재 버그**가 있었음(전체 노출에선 보이지만 카테고리 필터링 시 사라짐). "Water & Environment" 필터 버튼을 새로 추가해서 기존 2개 + 신규 1개 카드 전부 정상 노출되도록 수정. **교훈 재확인**: tools/index.html과 compare/index.html은 서로 다른 카테고리 셋을 쓴다(tools: energy/solar/carbon/water, compare: solar/transport/heating/appliances/efficiency/carbon/water(이번에 추가)) — 새 카드 넣을 때마다 반드시 해당 index.html의 `setFilter` 버튼 목록부터 확인할 것.
- **글로서리 스키마 검증 스크립트 신규 추가**(FAQ 매칭 스크립트와 같은 패턴을 DefinedTermSet에도 적용): 이번에 처음 실행해보니 기존 "Demand Charge / Time-of-Use Rate" 스키마 항목이 본문과 정확히 문자열 매칭이 안 되는 경미한 기존 이슈를 발견 — Demand Charge에 대한 별도 설명 문단을 Time-of-Use 블록에 추가해서 실질적으로 보완함(정확한 문자열 매칭까진 안 되지만 콘텐츠는 이제 존재). **다음 세션부터는 FAQ 매칭 스크립트뿐 아니라 glossary DefinedTermSet 매칭도 새 세션 시작 시 같이 돌릴 것.**
- **⚠️ GitHub Pages 빌드 지연 발생**: 마지막 커밋(`11b86cc`) 푸시 후 약 3분간 빌드가 트리거되지 않음(API로 `commits/main` 확인 결과 push 자체는 정상 반영됨, `pages/builds`만 안 잡힘). 과도한 재시도 안 하고 handover.md 커밋을 이어서 진행 — 다음 세션에서 최종 커밋의 빌드 상태 재확인 필요.
- **파일 개수 최최종(2026-07-24 세션 완전 종료)**: tools 37개, blog 28개, compare 44개, glossary 1개 파일에 용어 19개.
- **다음 세션 최우선**: (1) 이번 세션 마지막 커밋(`11b86cc`, well-water 클러스터)의 GitHub Pages 빌드 상태 확인 — 새 세션 시작하면 가장 먼저 `pages/builds/latest`로 확인할 것, 안 됐으면 섹션 6 절차대로 대응, (2) 새 세션 시작 시 FAQ 매칭 스크립트 + glossary DefinedTermSet 매칭 스크립트 둘 다 실행.

---



- **세션 시작 시 재검증 스크립트부터 실행**(v15 지침대로): 구조 버그 스캔(고아 닫힘태그/div불균형/헤더불균형/JSON파싱) 0건, FAQ-본문 매칭 스캔 15건 발견 — 전부 v15에서 이미 확인된 것과 동일한 경미한 표현 차이(관사 유무 등, 실질 콘텐츠는 존재)로, 이번 세션에 건드린 파일에서 새로 발생한 건 아님을 확인. 우선순위 낮아서 이번에도 그대로 둠(다음에 한가할 때 문구 통일).
- **SC 데이터 (5/18~7/18, 총 노출 249→273으로 갱신)**: 클릭 여전히 0, 대부분 쿼리 평균 순위 60~100위대로 전과 동일한 패턴. **다만 07-17(순위 47.2)·07-18(순위 52.1) 이틀 순위가 눈에 띄게 개선** — 표본이 작아(노출 6~10건/일) 아직 노이즈일 가능성이 높다고 판단, 확정적 신호로 취급하지 않고 다음 세션에서 추세 지속 여부만 확인할 것. 기존 쿼리 클러스터는 v12~v15와 동일하게 기존 페이지들이 이미 잘 커버 중 — 새로운 뚜렷한 갭 없음.
- **Coverage 데이터에서 신규 확인 사항**: 색인 트렌드 차트는 07-10까지만 반영(2주 지연 재확인), 89/100 정체 그대로— 새 정보 없음. **다만 "심각한 문제" 카테고리에 리디렉션 포함 페이지 3건, 404(찾을 수 없음) 2건, "크롤링됨-현재 미색인" 6건이 잡혀 있음** — 이 CSV 내보내기 형식엔 구체적 URL이 없어 어떤 페이지인지 이번 세션에서는 특정 불가. 사용자에게 GSC 웹 UI에서 직접 확인 요청 필요(다음 세션 우선순위 참고).
- **GA 데이터**: 4주간(6/22~7/19) 활성 사용자 62명, Direct/(none) 트래픽이 압도적(48/62). Organic은 bing·duckduckgo·ecosia 소량, **perplexity.ai(ai-assistant)·copilot.com(ai-assistant) 유입도 각 1건씩 처음 잡힘** — AI 어시스턴트 경유 트래픽이 발생하기 시작한 신호(아직 극소량). 총수익 항목은 이번 CSV엔 포함 안 됨(AdSense 심사 상태는 사용자가 이번 세션에 언급 안 해서 확인 안 함 — 다음 세션에서 먼저 물어볼 것).
- **신규 콘텐츠 1건**: `tools/ai-water-footprint-calculator.html` — "AI 챗봇이 물을 얼마나 쓰는가" 계산기. **경쟁강도 웹서치 결과 인터랙티브 계산기 경쟁자 전무**(전부 저널리즘/블로그: Axis Intelligence, DataCenterDynamics, The Conversation, Medium 등) — v15의 ai-carbon-footprint-calculator.html과 정확히 같은 패턴(계산기+비교분석 콤보가 사이트 강점과 부합). 방법론: OpenAI(Sam Altman, 2025-06 공개, 평균 쿼리당 0.32mL=0.000085갤런)과 Google(공식 Gemini 기술보고서, 2025-08 공개, 중간값 프롬프트 0.26mL) — 두 회사가 공개한 유일한 두 수치(직접 냉각수만 집계)를 기준으로 하고, 전력 생산에 드는 간접 수자원까지 포함하는 독립 연구 추정치(~10mL, UC Riverside/Ren et al. 계열)를 별도 옵션으로 제공. "5방울 vs 물 한 병"이라는 실제로 언론에서 혼재되는 두 수치의 차이(직접냉각 vs 전체 라이프사이클)를 설명하는 문제해결형 구조로 작성 — 사용자가 이번 세션에 재확인한 "AI검색엔 문제해결/비교분석형 콘텐츠가 유리하다" 원칙에 정확히 부합. 기존 water-usage.html(사이트 기존 강점 계산기)과 자연스럽게 연결됨. sitemap.xml/llms.txt(계산기 총 개수 35→36 갱신)/tools/index.html/ai-carbon-footprint-calculator.html/water-usage.html/blog/why-electric-bills-are-rising-ai-data-centers.html 상호링크 전부 반영, 각 수정 파일 dateModified 갱신 완료.
- **보강 1건**: `compare/electric-vs-gas-water-heater.html` — 섹션 10 백로그의 얇은 compare 페이지 중, **실제 SC 노출 신호가 있는 유일한 페이지**(1회 노출, "gas vs electric water heater monthly cost" 쿼리, 순위 17)라 우선순위로 선정(수익화 관점: 다른 백로그 페이지는 SC/GA 어디에도 트래픽 신호가 없어 이번엔 후순위로 미룸). 계산기 기본값(50gal/day, 국평균 요금) 기준 4개 옵션 빠른 비교표 신규 추가 + FAQ 3개(스키마 포함) 추가. **비교표 작성 중 발견**: 기존 본문 서술("The Breakeven Electricity Rate" 문단, 4,000kWh/250therm 기준 가스 $350/전기 $547)과 계산기 JS의 실제 계산 로직(기본값 50gal/day 기준 가스탱크 $177/전기 $366)이 서로 다른 온수 사용량 가정(전자는 ~79gal/day 상당, 후자는 50gal/day)을 쓰고 있어 숫자가 다름을 검산으로 확인 — 둘 다 틀린 건 아니고 참조하는 통계 출처가 다른 것(전자는 EIA류 전국 평균 가정 통계, 후자는 계산기 자체 기본 입력값)이라, 신규 비교표는 반드시 "이 계산기 기본값 기준"이라고 명시해서 기존 문단과 모순처럼 안 보이게 처리함. **패턴 기록**: 계산기 페이지에 보조 비교표/quick-reference 표를 추가할 때는 반드시 실제 JS 함수로 직접 검산해서 숫자를 뽑아 넣을 것 — 본문 프로즈에 있는 다른 통계를 그대로 재사용하면 계산기 실제 출력과 안 맞을 수 있음(이번에 발견해서 사전에 방지함, 실제 오류로 배포되진 않음).
- **재스캔+검증**: 신규/수정 파일(ai-water-footprint-calculator.html, electric-vs-gas-water-heater.html) 대상 구조 버그 스캔 + FAQ매칭 스캔 + JSON-LD 중복키 검사(object_pairs_hook) + div/table-scroll 균형 전부 개별 확인, 전체 사이트 재스캔도 함께 실행 — 신규 이슈 0건.
- **GitHub Pages 빌드 확인**: 커밋 후 `pages/builds/latest`로 상태 확인 — `status: building` → 약 40초 후 `status: built`, commit sha 일치 확인 완료(섹션 6 절차대로 정상 처리, 문제 없었음).
- **다음 세션 우선순위**: (1) Coverage의 404/리디렉션/미색인 페이지 구체 URL을 사용자에게 GSC UI에서 직접 확인 요청, (2) AdSense 심사 결과 먼저 물어볼 것(이번 세션엔 사용자가 언급 안 해서 확인 못 함, 여전히 가장 큰 수익화 레버), (3) 새 SC 데이터로 07-17/07-18 순위 개선 추세가 지속되는지 + ai-water-footprint-calculator.html/이전 세션 신규 페이지들 노출 여부 확인, (4) perplexity.ai/copilot.com 같은 AI 어시스턴트 경유 트래픽이 이번에 처음 소량 잡혔으니 다음 GA 데이터에서도 늘어나는지 추이 관찰, (5) 섹션 10 백로그의 나머지 얇은 compare 페이지(public-transport-vs-car, driving-vs-flying-carbon, electric-bike-vs-car, electric-heat-vs-gas-heat, portable-ac-vs-window-ac, heat-pump-dryer-vs-electric, low-flow-vs-standard-showerhead, dishwasher-vs-hand-washing)는 이번 세션엔 SC/GA 신호가 전혀 없어 후순위로 미뤘음 — 신호 없는 상태가 계속되면 "신규 콘텐츠로 롱테일 선점" 전략에 맞춰 완전히 새로운 주제 발굴에 시간을 더 쓰는 것도 고려.

---



- **작업 방식**: 사용자가 이번 세션에 "신규/보강은 반드시 ①기존 파일 중복확인 ②웹서치로 키워드 경쟁강도 확인(롱테일 전략 활용) ③수익화(AdSense) 관점 우선순위"를 명시적으로 재확인함. 추가로 "요즘 AI검색은 도메인 권위보다 콘텐츠 품질/문제해결·비교분석 구조가 중요하다"는 방향성을 줌 — 앞으로 신규/보강 콘텐츠는 이 원칙(문제해결형 + 비교분석형 구조)을 우선 적용할 것.
- **SC 데이터 분석 (5/18~7/16, 직전 대비 07-15·07-16 이틀치 신규 반영, 총 노출 249→257)**:
  - 클릭수는 여전히 전 쿼리 0. 대부분 쿼리 평균 게재순위 60~100위(구글 6~10페이지)로, 이는 온페이지 콘텐츠 부재보다 **신생 사이트 권위(백링크) 문제**로 판단됨. 상위 노출 클러스터(tree planting offset 계열, solar carbon offset calculator 계열, water usage 계열, heating vs cooling)를 직접 열어 확인한 결과 **이미 타이틀/메타/FAQ가 해당 쿼리 변형들과 거의 완벽하게 매칭돼 있었음** → 이 클러스터들은 추가 콘텐츠보다 시간이 답인 상태로 판단, 무리한 추가 작업 안 함.
  - v12~v14에 추가한 신규 페이지(dehumidifier, pool-pump, humidifier, freezer, hot-tub-running-cost, are-carbon-offsets-worth-it, is-a-heat-pump-worth-it-without-tax-credit)는 이번 데이터에도 아직 노출 자체가 안 잡힘 — 너무 최근이라 정상, 다음 세션에 재확인.
  - **진짜 갭 하나 발견**: `compare/wind-vs-solar-energy.html`이 전부 "유틸리티(발전소) 규모" 비교로만 작성돼 있었는데, 실제 노출 쿼리 "solar vs wind cost per watt"는 주거용(가정용 설치) 의도의 쿼리 — $/watt는 주거용 설치 견적에서 쓰는 단위. 웹서치로 경쟁 강도 확인(대형 블로그/설치업체 다수 있지만 특화 계산기 사이트는 없음, 진입 여지 있다고 판단) 후, 주거용 cost-per-watt 비교표 + "어떤 걸 선택해야 하나" 의사결정 프레임 섹션 + FAQ 3개(스키마 포함) 신규 추가.
  - `compare/electric-vs-gas-dryer.html`: 건조기 쿼리 클러스터("clothes dryer energy cost calculator" 등) 대응 FAQ 3개 추가(스키마 포함).
- **⚠️ 팩트 오류 3건 발견 및 수정 (세액공제 관련, v14 세액공제 대전수정에서 놓친 부분)**: 히트펌프 건조기 관련 페이지들에 "$840은 IRA 30% 세액공제(Section 25C)이며 2025-12-31부로 종료됐다"는 서술이 있었는데, 웹서치로 교차검증한 결과 **이건 애초에 사실이 아니었음** — 세탁건조기는 Section 25C 적용 대상 자체가 아니었음(25C는 HVAC 히트펌프/히트펌프 온수기/단열재/창문/도어만 해당, "표준 가전(냉장고·건조기·식기세척기)은 ENERGY STAR 인증 여부와 무관하게 25C 대상 아님"이 IRS 규정상 명확함). 실제 "$840" 수치는 **HEEHRA/HEAR(고효율 전기가전 리베이트)**라는 별도 프로그램에서 나온 것 — 이건 세액공제가 아니라 소득기준(AMI 150% 이하) 리베이트이고, 연방 자금이지만 주별로 시행 시기가 다름(2026년 현재도 주별로 순차 시행/일부는 이미 소진). 즉 "2025-12-31 종료"라는 서술도 틀림(그건 25C/25D 얘기지 HEEHRA 얘기가 아님). 다음 3개 파일 수정 완료:
  - `compare/heat-pump-dryer-vs-electric.html` (본문 문단 + 계산기 result-note + 사이드바 Quick Facts)
  - `compare/gas-dryer-vs-heat-pump-dryer.html` (인트로 문단 + 계산기 result-note + "IRA 세액공제" 섹션 전체를 "세액공제 vs 리베이트 구분" 섹션으로 재작성 + 비교표 행)
  - `blog/how-much-does-it-cost-to-run-a-dryer.html` (본문 문단)
  - 참고: `blog/how-to-save-on-laundry-energy-costs.html`은 확인해보니 이미 정확하게 "HEEHRA 리베이트"로 서술돼 있었음(오류 없음) — 대조군으로 확인해서 안심할 수 있었음.
  - **교훈**: v14에서 세액공제 관련 28개 파일을 전수 수정했지만, 그 스캔은 "25C/25D/EV 세액공제가 아직 유효하다는 서술"만 찾는 정규식/키워드 기반이었고, "적용 대상이 아닌 항목에 세액공제를 잘못 갖다붙인" 유형의 오류(이번 건조기 케이스처럼 25C 대상이 아닌 가전에 25C 세액공제를 서술)는 안 걸러졌음. **세액공제/리베이트 관련 서술을 다룰 때는 매번 "이 항목이 애초에 이 프로그램의 적용 대상이 맞는가?"부터 웹서치로 확인하는 습관이 필요함** — 다음 세션에서 다른 가전(식기세척기, 냉장고 등) 페이지에도 유사한 오류가 있는지 `grep -rn "tax credit\|25C\|IRA" tools/ blog/ compare/`로 훑어보고 각 항목이 실제 25C/25D 적용 대상인지 재검증할 것.
- **전체 사이트 재스캔(article-body/div/h2/JSON-LD)**: 작업 전후 모두 0건, 안전 확인.
- **⚠️ 이번 세션에는 신규 페이지 추가 안 함** — SC 데이터상 뚜렷한 신규 콘텐츠 갭이 없었고(기존 페이지들이 쿼리 클러스터를 이미 잘 커버 중), 오히려 팩트 오류 발견에 세션 상당 시간을 씀. 사용자가 준 "AI검색은 콘텐츠 품질이 권위보다 중요" 원칙에 따르면 이번 팩트 정정이 신규 페이지보다 우선순위가 높다고 판단함 — 부정확한 세액공제 정보는 AI 검색엔진이 인용 시 그대로 오답을 퍼뜨릴 위험이 있고, 사용자 신뢰에도 직접 영향.
- **다음 세션 우선순위**: (1) 위에서 언급한 "적용 대상 아닌 항목에 세액공제 오적용" 패턴을 다른 가전/항목에도 있는지 전수 재검사, (2) 새 SC 데이터로 v12~v14 신규 페이지 노출 여부 재확인, (3) 섹션 10의 compare 백로그(얇은 페이지) 계속 보강, (4) AdSense 심사 결과 재확인(이번 세션엔 사용자가 언급 안 해서 안 건드림).

### v15 세션 후반 — 사용자 지침 변경: "지금은 공격적으로 확장할 때" (신규 콘텐츠 1건 추가)
- 사용자가 "Google 순위가 0이어도 Bing 등 다른 검색엔진에선 다를 수 있다, 지금은 신규 콘텐츠로 롱테일을 먼저 점거해야 나중에 경쟁 붙어도 유리하다"는 방향으로 전략 수정 지시 → 신규 콘텐츠 발굴에 집중.
- **경쟁강도 조사 결과**: 가전 running-cost 계열 후보(게이밍 PC 전력비용, 전기벽난로 운영비, 필풀히터 운영비, 섬프펌프 전기료) 전부 웹서치로 확인해보니 **8개 이상의 전용 "appliance running ccost calculator" 애그리게이터 사이트가 이미 존재**(learnmetrics, ecocostsavings, runwatts, slashplan, sumppumpgurus/sumppumpcentral, poolheatpumps.com 등 — 특히 runwatts.com은 자체적으로 "141개 가전, 50개 주" 커버한다고 명시할 정도로 이 틈새를 이미 장악 중) → 전부 스킵. **결론: appliance running-cost 단일 계산기 카테고리는 이제 사실상 레드오션으로 판단, 이 유형의 신규 콘텐츠는 당분간 지양할 것.**
- **신규 발견/진행**: `tools/ai-carbon-footprint-calculator.html` (AI 챗봇 사용 탄소발자국 계산기) 신규 추가.
  - 선정 이유: 2026년 7월 현재 매우 뜨거운 화제(ChatGPT/Gemini 쿼리당 CO2 배출량 관련 기사 다수, 추정치가 0.03g~68g로 편차가 극심함)인데, 웹서치 결과 **인터랙티브 계산기 형태의 경쟁자가 전무함**(전부 정보성 블로그/기사: Piktochart, Earth911, Seedling, Kanoppi, Arbor.eco 등) — 계산기+비교분석 콤보가 우리 사이트의 강점과 정확히 맞아떨어짐.
  - 방법론: OpenAI(Sam Altman, 2025-06 공개, 평균 쿼리당 0.34Wh)과 Google(2025-08 공개, Gemini 중간값 프롬프트 0.24Wh) — 현재 업계에서 유일하게 공식 공개된 두 수치를 기반으로 하고, 나머지(추론형 태스크 3.4Wh 등)는 별도 명시. CO2 환산은 사이트 기존 표준(EPA eGRID, 미국 평균 0.386kg/kWh — solar-co2-offset-calculator.html과 동일)을 재사용해 방법론 일관성 유지. "AI 사용은 개인 탄소발자국에서 미미한 비중(연간 몇 kg 수준 vs 미국인 평균 16톤/년)"이라는 균형잡힌 문제해결형 분석도 포함 — 사용자가 요청한 "AI검색엔 문제해결/비교분석형 콘텐츠가 유리하다"는 방향에 정확히 부합.
  - sitemap.xml/llms.txt(계산기 총 개수 34→35 갱신)/tools/index.html/관련 계산기 3개(carbon-footprint, tree-planting-offset) 상호링크 전부 반영 완료. 전체 재스캔 결과 이상 없음.
  - **다음 세션 확인할 것**: 새 SC 데이터로 이 페이지 노출 여부 확인 (7/19 게시라 최소 1~2주는 지나야 반영될 것으로 예상).
- **다음 세션 방향 메모**: 사용자가 "공격적 확장 + 롱테일 선점" 노선으로 전환을 지시했으므로, 다음 세션에서도 신규 콘텐츠 발굴을 우선순위 상단에 둘 것. 단, appliance running-cost 카테고리는 레드오션이니 피하고, ①경쟁자가 "전용 계산기 애그리게이터"가 아니라 "일반 블로그/미디어"인 틈새(이번 AI 탄소발자국 사례처럼) ②최근 화제성 있는 데이터/뉴스에서 파생되는 틈새(v14의 heat-pump-worth-it 사례처럼) 이 두 패턴을 우선 탐색할 것.

### v15 세션 마지막 — FAQ 스키마 정밀검증 스크립트 신설 + 신규 블로그 1건 추가
- **새 버그 탐지 스크립트 작성 (섹션 10 반영)**: 기존 재스캔 스크립트는 구조(div/h2/JSON 유효성)만 검사했는데, "FAQPage 스키마의 질문이 본문에 실제로 존재하는가"를 검사하는 스크립트를 새로 만들어 전체 사이트 스캔함. 21건 발견 — 대부분(19건)은 `tools/water-usage.html`, `blog/solar-panel-guide.html` 등에서 스키마 질문과 본문 h3 문구가 약간만 다른 경미한 케이스(예: "per load" 유무, "the" 유무)였고 실질적 콘텐츠는 존재해서 우선순위 낮음(다음에 한가할 때 문구 통일 정도로 정리 가능). **하지만 2건은 진짜 갭**이었음 — v14에서 신규 작성한 `blog/are-carbon-offsets-worth-it.html`과 `blog/is-a-heat-pump-worth-it-without-tax-credit.html`에 FAQPage 스키마는 있는데 본문에 **매칭되는 FAQ 섹션 자체가 아예 없었음**(섹션 4-3 규칙을 v14에서 위반한 것을 이번에 발견). 둘 다 본문에 실제 FAQ 섹션 추가해서 수정 완료, 재검증 0건.
  - **교훈**: 기존 재스캔 스크립트(구조 버그용)와 이 신규 스크립트(FAQ 매칭용)는 서로 다른 버그 계열을 잡는다 — **앞으로 새 세션 시작 시 또는 새 파일 작성 후에는 두 스크립트를 모두 돌릴 것.** 아래 코드 추가:
```python
mismatches=[]
for f in files:
    c = open(f, encoding='utf-8').read()
    scripts = re.findall(r'<script type="application/ld\+json">(.*?)</script>', c, re.S)
    body_wo_scripts = re.sub(r'<script type="application/ld\+json">.*?</script>', '', c, flags=re.S)
    for s in scripts:
        try: data = json.loads(s)
        except Exception: continue
        if isinstance(data, dict) and data.get('@type') == 'FAQPage':
            for q in data.get('mainEntity', []):
                name = q.get('name','')
                if name and name not in body_wo_scripts:
                    mismatches.append((f, name))
```
- **신규 콘텐츠 1건 추가**: `blog/why-electric-bills-are-rising-ai-data-centers.html` — "AI 데이터센터가 가정용 전기료를 얼마나 올리는가"라는, 2026년 7월 현재 CNBC/Consumer Reports/Bloomberg/techxplore가 다루는 매우 화제성 높은 주제. 계산기 애그리게이터가 아니라 저널리즘/정책 콘텐츠 영역이라 경쟁 성격이 다르다고 판단해 진행. 논쟁적 지점(데이터센터가 원인이라는 쪽 vs 시장설계·예측오류가 원인이라는 SemiAnalysis 반론)은 한쪽으로 단정하지 않고 균형있게 서술함(Claude 균형서술 원칙 적용). 기존 `tools/electric-bill-spike-calculator.html`, `blog/reduce-electric-bill.html`, 이번 세션 신규 `tools/ai-carbon-footprint-calculator.html`과 전부 상호링크해서 "전기료/AI 인프라" 클러스터 형성. sitemap/llms.txt/blog index 반영, 구조+FAQ스키마 재검증 통과.
- **파일 개수 (2026-07-19 세션 종료 기준)**: tools 35개, blog 26개, compare 41개.
- **다음 세션 최우선**: 새 세션 시작하면 반드시 위의 FAQ 매칭 스크립트 + 기존 구조 스캔 스크립트를 함께 돌려서 재확인할 것. 그 다음 새 SC 데이터로 이번 세션 신규 페이지 2개(ai-carbon-footprint-calculator, why-electric-bills-are-rising-ai-data-centers) 노출 여부 확인.

### v15 세션 마지막 — 사용자 스크린샷 제보로 발견한 신규 버그 패턴 (스타일 깨짐)
- `blog/why-electric-bills-are-rising-ai-data-centers.html`의 FAQ 섹션이 `article-body` 래퍼 밖에 인라인 스타일(`<h2 style="max-width:800px...">`, `<div style="max-width:800px;margin:0 auto;">`)만으로 배치돼 있어서, 사이트 전역 CSS(카드 타이포그래피, h2 스타일링)가 적용 안 되고 **h2가 파란 배경 박스로 깨져 보이는 버그** 발생 — 사용자가 스크린샷으로 제보해서 발견.
- **원인**: 이 파일 작성 시 "Related Calculators" 블록까지만 표준 `<section class="article-page"><div class="container"><div class="article-body">...</div></div></section>` 구조를 닫고, 그 뒤에 FAQ를 별도 섹션으로 다시 열지 않고 그냥 인라인 스타일 div로 이어붙인 것이 원인. `blog/how-much-does-it-cost-to-run-ac.html` 같은 기존 정상 파일은 FAQ를 위해 `<section class="article-page" style="padding-top:0;"><div class="container"><div class="article-body"><h2>Frequently Asked Questions</h2>...` 패턴으로 **완전히 새 섹션을 다시 연다** — 이 표준 패턴을 참고해서 재구성함.
- **교훈/패턴 추가**: 본문 뒤에 "Related Calculators" 링크 박스 + FAQ를 붙이는 blog 페이지 구조를 새로 만들 때는, FAQ 앞에서 `</div></div></section>`로 완전히 섹션을 닫고 `<section class="article-page" style="padding-top:0;"><div class="container"><div class="article-body">`로 새로 열 것 — 절대 article-body 밖에서 인라인 스타일만으로 FAQ를 얹지 말 것. 기존 구조 스캔 스크립트(div/h2/JSON 균형)는 이런 "스타일 클래스 누락"까지는 못 잡으므로, **완료 보고 전 실제 렌더링을 스크린샷이나 URL로 확인하는 습관이 특히 중요**(섹션 5 체크리스트 7번과 동일한 원칙, 재강조).




---

## 0. v14 세션 핵심 요약 (2026-07-17) — ⚠️ 사이트 전체 세액공제 정보 대규모 수정
- **가장 중요한 발견**: 사용자가 블로그 콘텐츠 보강을 요청해서 신규 블로그 주제(EV 세제혜택 가이드)를 리서치하던 중, **연방 정부의 주요 청정에너지 세액공제가 전부 종료됐다는 사실을 발견함**:
  - **Section 25D (주택용 태양광/배터리/지열/태양열온수기 30% 세액공제)**: 2025-12-31부로 종료 (One Big Beautiful Bill Act, 2025-07-04 서명)
  - **Section 25C (히트펌프/단열재/창문/HPWH 30% 세액공제, 연간 최대 $3,200)**: 2025-12-31부로 종료 (동일 법안)
  - **연방 EV 구매 세액공제 (신차 최대 $7,500, 중고차 최대 $4,000)**: 2025-09-30부로 종료 (계약 예외 조항 있음)
  - **살아남은 것**: HOMES/HEEHRA 리베이트 프로그램(별도 예산 편성돼서 OBBBA 영향 안 받음, 소득기준 있음, 주별로 순차 시행 중), 주/지방/유틸리티 인센티브(dsireusa.org에서 확인 가능)
  - 출처: IRS 공식 FAQ, SEIA, Congress.gov CRS 등 다수 소스로 교차 확인 완료.
- **사이트 전체에서 "30% 세액공제 아직 유효/2032년까지"라고 잘못 서술한 파일을 전수 조사해서 수정함 — 총 28개 파일**:
  - tools: solar-panel-roi, solar-panel-savings, solar-panel-count-calculator, battery-storage, wind-turbine, green-home-upgrade-roi, home-energy-cost, insulation-savings (8개)
  - blog: solar-panel-guide, solar-panel-cost-2026, solar-incentives-by-state, renewable-energy-subsidies, heat-pump-vs-furnace, how-much-does-it-cost-to-run-a-dryer, how-to-lower-your-heating-bill, reduce-carbon-footprint, reduce-electric-bill, ev-vs-gas-true-cost, how-much-does-an-ev-save-on-fuel-costs, index(요약카드) (12개)
  - compare: central-ac-vs-window-unit, electric-heat-vs-gas-heat, electric-vs-gas-water-heater, gas-dryer-vs-heat-pump-dryer, heat-pump-vs-furnace-vs-boiler, heat-pump-water-heater-vs-electric, monocrystalline-vs-polycrystalline-solar, solar-lease-vs-buy-vs-loan, solar-shingles-vs-solar-panels, solar-water-heater-vs-electric, tankless-vs-tank-water-heater, on-grid-vs-off-grid-solar, solar-panels-vs-wind-turbine, solar-vs-generator, ev-vs-hybrid-vs-gas, ev-vs-gas-car, heat-pump-dryer-vs-electric, propane-vs-natural-gas, index(요약카드) (19개)
  - about.html (1개)
- **수정 유형**: (1) 계산기 JS 로직에서 `* 0.70` 또는 `- 7500` 같은 자동 세액공제 적용 코드 제거 (10개+ 파일에서 실제 계산 결과가 틀리게 나오고 있었음 — 단순 텍스트 오류가 아니라 **계산기 결과값 자체가 잘못 계산되고 있던 심각한 버그**), (2) FAQ 스키마 답변 수정("Yes, available through 2032" → "No, expired"), (3) 본문 서술 수정, (4) 사이드바 Quick Facts 수정, (5) `tools/solar-panel-roi.html`/`compare/ev-vs-gas-car.html`의 사용자 토글 입력 기본값을 "세액공제 적용 안 함"으로 변경.
- **버그 하나 더 발견 수정**: `compare/ev-vs-gas-car.html`에서 세액공제 입력 기본값을 0으로 바꾸면서 `parseFloat(value)||7500` 형태의 JS fallback이 있었는데, **0은 JS에서 falsy라 입력값 0이 무시되고 7500으로 대체되는 버그**를 같이 발견해서 수정함(`isNaN` 체크로 교체). 이런 `||기본값` 패턴은 값 0이 유효한 입력인 필드에서는 항상 버그 위험 있음 — 다음 세션에서 유사 패턴 발견하면 점검할 것.
- **구조적 버그 하나 더 발견 수정**: `blog/solar-incentives-by-state.html`에 짝 안 맞는 `<h2>` 태그(빈 `<h2>` + 나중에 닫는 태그만 있는 조각)가 있었음. article-body 조기종료 버그와는 다른 패턴이지만 같은 계열(HTML 구조 깨짐) — 발견 즉시 수정.
- **전체 사이트 최종 재검증**: "after ITC/before ITC/after credit/30% federal/through 2032/$7,500" 등 세액공제 관련 활성형(현재도 유효하다는 뉘앙스) 서술 전수 재스캔 결과 0건. article-body 버그/div 불균형/JSON-LD 오류/broken link도 전부 0건.
- 이번 세션엔 신규 페이지 추가 안 함 — 발견된 사실 오류 수정에 세션 시간 대부분 사용. 다음 세션에서 블로그 신규 콘텐츠(EV 세제혜택 가이드 등) 이어서 진행할 것.
- **세액공제 수정 이후 신규 블로그 1개 추가**: `blog/are-carbon-offsets-worth-it.html` ("탄소 상쇄가 사기인가/합법인가" 주제). 경쟁 리서치 결과 home energy audit(Angi/HomeAdvisor 등 대형 사이트 다수)는 스킵, 이 주제는 경쟁자가 니치 계산기 사이트가 아니라 일반 매체/NGO(NRDC, CBC 등)라 경쟁 구도가 다르고 기존 계산기(tree-planting-offset, solar-co2-offset-calculator)와 자연스럽게 연결돼서 선정. 논쟁적 주제라 찬반 균형 유지하며 작성(한쪽 입장 강요 안 함). sitemap/llms.txt/blog 인덱스/관련 계산기 3개 상호링크 전부 반영.
- **신규 블로그 2개째**: `blog/is-a-heat-pump-worth-it-without-tax-credit.html` — UC버클리 경제학자(Lucas Davis)가 7/13에 발행한 최신 분석 인용: 세액공제 종료됐는데도 히트펌프 출하량(AHRI 데이터)이 안 줄었다는 반전 스토리, 태양광(세액공제 종료 후 설치 급감)과 대비. 리서치 중 net metering/중고 EV 배터리 체크/수영장 히터/뱀파이어전력/홈에너지오딧 등 여러 후보가 전부 대형 전문 경쟁사 다수라 스킵했고, 이 주제는 3일 전 나온 신선한 데이터라 경쟁 콘텐츠가 아직 없어서 선정. **부수 발견**: `blog/heat-pump-vs-furnace.html`에도 solar-incentives-by-state.html과 동일한 "빈 `<h2>` 태그" 구조 버그가 있어서 같이 수정 — **이 패턴(빈 헤더 태그)이 article-body 조기종료 버그와는 별개로 존재하는 걸 확인**, 전체 사이트를 속성 포함 정확한 정규식(`<h2[ >]`)으로 재스캔해서 추가 문제 없음 확인함.
- **세션 마지막에 한 번 더 정밀 재스캔(줄 단위 "고아 닫힘태그" 패턴 검사 추가)한 결과 `blog/reduce-electric-bill.html`에서 세 번째 변형 버그 발견**: article-body가 콜아웃 박스 직후 일찍 닫히고, 실제 본문 섹션 2개("How to Read Your Electric Bill", "How Much Can You Realistically Save?")가 "Related Calculators" 스타일 박스 안에 통째로 잘못 삽입되어 스타일 없이 렌더링되고 있었음 — 구조 재정렬해서 수정. **이 반복 버그 계열(article-body 조기종료 + 빈/고아 헤더 태그)이 여러 파일에서 계속 발견되고 있음 — 과거 특정 시점 콘텐츠 일괄 작업에서 반복 발생한 것으로 추정.** 다음 세션에서도 새 파일 다룰 때마다 아래 검증 스크립트로 재스캔 습관화할 것 (섹션 10 참고).
- **마지막으로 compare 백로그 보강 2건**: smart-thermostat-vs-programmable.html(618→1096단어), induction-vs-gas-vs-electric-stove.html(653→1125단어) — 둘 다 FAQ 스키마+본문 추가. 남은 얇은 compare 페이지 순위는 섹션 10 참고.
- 서치콘솔 07-17 데이터는 이미 확인함 (변화 미미, 07-15 이후 신규 페이지 반영 전이라 정상) — 상세는 아래 섹션 참고.
- **⚠️ 이번 세션에 첨부된 Search Console zip 파일은 v12 세션 때와 완전히 동일한 파일이었음** (날짜 07-12까지, 파일명도 동일). 새 데이터 아님 — 다음 세션에서 서치콘솔 자료 받으면 날짜 범위부터 확인할 것.
- **GitHub Pages 빌드 트러블슈팅 (이번 세션 대부분 시간 소요)**: 사용자가 이전에 "Claude" GitHub App(Claude Code의 PR/이슈 자동연동 기능)을 설치해서 별도로 `claude/search-console-content-v1w0g1` 브랜치에서 v13 작업(제습기/냉동고 계산기 추가)을 진행했었음. 그런데 GitHub Pages 빌드가 계속 "Page build failed"로 실패해서 사용자가 해당 PR들을 전부 revert함. 확인 결과:
  - **revert 이후 콘텐츠는 마지막 정상 빌드(a79b20d, v12 종료 시점)와 완전히 동일**(diff 0줄) — 즉 콘텐츠 버그가 원인이 아니었음.
  - 그런데도 revert commit 자체와 이후 재시도들까지 5연속 "Page build failed" — GitHub Pages 빌드 큐/서비스 자체의 일시적 문제로 판단 (rapid rebuild 트리거를 너무 여러 번 해서 그럴 수도 있음).
  - **사용자가 직접 사이트(`ecoenergycalc.com`)를 브라우저로 열어서 정상 작동 확인함** — GitHub Pages는 빌드 실패해도 마지막 성공 버전을 계속 서빙하므로 사이트가 다운된 적은 없었음.
  - 사용자가 "Claude" GitHub App은 제거함. **앞으로 이 프로젝트는 계속 채팅에서 주는 개인 PAT로 직접 git clone/push하는 방식만 사용** (GitHub App/Claude Code 브랜치 워크플로우는 더 이상 없음).
  - 교훈: 빌드 실패 X 표시가 떠도 당황하지 말고 ①콘텐츠가 마지막 정상 상태와 diff 있는지부터 확인 ②없으면 사용자에게 실제 사이트 열어봐서 살아있는지 확인 요청 — 재빌드를 무한정 반복 트리거하지 말 것 (오히려 GitHub 쪽 빌드 큐를 더 막을 수 있음). robots.txt에 트리거용 주석을 넣었다가 지우는 방식을 썼는데, 최종적으로는 사용자가 GitHub 웹에서 직접 robots.txt를 깨끗한 버전으로 정리함 — 현재 robots.txt는 트리거 주석 없는 순수한 버전 유지 중.
- **v13 Claude Code 브랜치의 제습기/냉동고 계산기 콘텐츠 자체는 검증 결과 문제 없었음** (단어수 1400+, div 균형, JSON-LD 정상, Jekyll 충돌 요소 없음) → cherry-pick으로 복원함: `tools/humidifier-running-cost.html`, `tools/freezer-running-cost.html`.
- **신규 tool 페이지 1개 추가**: `tools/hot-tub-running-cost.html` — 인플레이터블(간이) vs 빌트인(고정식) 핫텁 운영비를 한 페이지에서 비교하는 계산기. 롱테일 키워드 여러 개("hot tub running cost calculator", "inflatable hot tub running cost", "built-in vs inflatable hot tub cost") 동시 커버 목적으로 설계.
- **경쟁강도 리서치 결과 (백로그 갱신)**: 이번 세션에 확인한 electric water heater / dishwasher / generator running cost 계산기는 전부 **8개 이상의 전용 경쟁 사이트**가 이미 존재(perchenergy, homeguide, ecocostsavings, learnmetrics, calculory, appliancerunningcost.com 등) → 전부 스킵 결정. Hot tub은 경쟁자 다수가 핫텁 판매업체(제품 판매 목적 계산기)라 순수 정보성 콘텐츠로는 상대적으로 승산 있다고 판단해 진행.
- 사이트맵/llms.txt/tools 인덱스/관련 페이지 사이드바 상호링크 전부 반영 완료 (humidifier↔dehumidifier, freezer↔refrigerator, hot-tub↔pool-pump/appliance-energy-cost).
- 전체 사이트 재스캔: article-body 버그/div 불균형/JSON-LD 오류/broken link/sitemap 불일치 전부 0건.
- 파일 개수 (2026-07-16 기준): tools 34개, blog 23개, compare 41개.
- **추가: 07-17에 사용자가 진짜 새 SC 데이터(07-14까지)를 다시 줌** — 총 노출 237→249, 클릭 여전히 0, 색인 89/미색인 11 그대로(변화 없음, 7/1부터 정체). v12/v13 신규 페이지는 데이터 기간이 07-14까지라 아직 반영 안 됨(너무 이른 시점, 정상). about.html이 처음으로 노출 데이터에 잡힘(2회, 순위5) — E-E-A-T 보강 이후 크롤링은 되고 있다는 신호. 다음 세션에서 07-15 이후 데이터 오면 신규/보강 페이지 효과 확인할 것.
- **⚠️ GitHub 쪽 인프라 이슈 발생 및 대응 기록**: v13 작업 커밋 이후 Pages 빌드가 7연속 "Page build failed"로 실패. 콘텐츠는 매번 diff 0으로 확인됐고, GitHub API 자체가 500 Unicorn 에러를 반환하는 것까지 확인 → **GitHub 인프라 자체의 일시적 장애로 최종 판단**(콘텐츠/저장소 문제 아님). 사용자가 직접 반복 새로고침/robots.txt 커밋으로 재시도하면서 자연 해소됨. 교훈: 이런 패턴(콘텐츠 diff 없는데 빌드만 연속 실패)이 보이면 GitHub 상태 문제일 가능성을 먼저 의심하고, 무리한 재빌드 트리거보다 시간을 두고 기다리는 게 맞음.
- **버그 발견 및 수정**: `tools/hot-tub-running-cost.html`의 인플레이터블 vs 빌트인 비교표(3열)가 `table-scroll` 랩퍼 없이 만들어져서 모바일에서 잘림 — 사용자가 스크린샷으로 제보. 수정 완료, 전체 사이트 정밀 재스캔(JS 결과표 제외, 정적 3열 이상 비교표만 필터) 결과 이 페이지 외 동일 문제 없음 확인.

---

## 1. 사이트 기본 정보
- 도메인: `ecoenergycalc.com`
- GitHub 저장소: `canghun13/ecoenergycalc` (main 브랜치, GitHub Pages 배포, custom domain 연결)
- 콘텐츠: 무료 에너지/기후 계산기 모음 (tools) + 블로그 (blog) + 비교글 (compare) + 용어집 (glossary)
- 수익모델: **AdSense 비의존 방침(v19 확정)**. AdSense 계정은 존재하나(client: `ca-pub-5592663499707350`) 슬롯은 빈 껍데기이고 주 수익원으로 보지 않음. **태양광/홈서비스 리드젠 제휴 1순위**, 그 외 수익이 되는 제휴/광고사는 전부 검토 대상. 상세 판단 기준과 단계별 트리거는 섹션 0-6 참조.
- **이 저장소에 `handover.md`를 직접 두고 매 세션 갱신+커밋하는 방식으로 전환함 (v10부터). 채팅에 파일 업로드하는 대신 저장소에서 바로 읽고 쓸 것.**

## 2. 작업 방식
- 세션 시작 시 사용자가 신규 GitHub PAT를 채팅으로 줌 → API로 직접 커밋. 끝나면 사용자가 revoke.
- Search Console(Performance + Coverage) zip, 최근부터는 **Google Analytics 개요 CSV("보고서_개요.csv")**도 같이 줌 — GA에는 트래픽 소스, 참여시간, **총수익(AdSense)**, 리텐션 등이 들어있음. 새 세션에서 GA 파일이 오면 꼭 열어볼 것.
- 대시보드나 시각화 자료 만들지 말고 분석은 텍스트로만 보고할 것 (2026-07-13 세션에 명시적으로 지시받음).
- 신규 콘텐츠는 반드시: ① 기존 파일과 중복 확인 → ② 웹서치로 키워드 경쟁강도 확인 → ③ 수익화(AdSense 트래픽/클릭) 관점에서 우선순위 판단 후 결정. 경쟁 심한 주제(대형 브랜드가 이미 장악)는 스킵.
- 완료 보고 전 반드시 실제 URL로 확인 요청 — 스크린샷에서 실제 렌더링/로직 버그가 자주 나옴.

## 3. 현재 파일 개수 (2026-07-27 기준 v18에서 재확인, 새 세션에서 재확인 필수)
- tools: 38개 (v17 handover에 37개로 잘못 기재돼 있었음 — v18에서 실제 개수 재확인해서 수정)
- blog: 28개
- compare: 44개 (v17에서 demand-response-vs-time-of-use-vs-solar-battery, well-water-vs-city-water 신규 추가)
- glossary: 1개 파일에 용어 19개 (v17에서 Demand Response, BYOT, Aquifer, Water Softener 추가)
- v18은 신규 URL 추가 없이 기존 파일 4개만 수정한 세션이라 개수 변동 없음.
- 새 세션에서는 `git/trees/main?recursive=1`로 재확인. llms.txt 숫자도 항상 대조.

## 4. HTML/CSS 구조 규칙
### 4-1. 페이지 타입별 기본 구조
- tool 페이지: `<section class="tool-layout">` 2-column grid. FAQ 등 추가 섹션은 tool-layout 밖, `</main>` 직전 독립 섹션으로.
- blog 페이지: `<section class="article-page"><div class="container"><div class="article-body">...</div></div></section>`.
- glossary: 단일 `glossary/index.html`, `<div class="glossary-term" data-term="...">` 블록 반복, `<h2 id="슬러그">`로 앵커.

### 4-2. ⚠️ CSS/구조 함정 (누적)
- 전역 CSS 리셋 `* { margin:0; padding:0; }` — 텍스트 블록은 반드시 `class="article-body"`로 감쌀 것. 안 그러면 문단 간격 없이 벽처럼 붙어 보임.
- `.form-group input[type="checkbox"]`, `.form-group label:has(input[type="checkbox"])` — 체크박스 CSS 버그 v10에서 전역 수정 완료. 새로 체크박스 추가해도 자동 정상 렌더링됨.
- `.form-group select`에 화살표 아이콘 CSS 추가함 (v11, `background-image` SVG). `appearance:none`이 select 화살표도 지워버렸던 것 수정.
- `.table-scroll` wrapper 필수, `<table>` 자체에 `display:block` 금지.
- **`<div class="table-scroll">`를 열고 안 닫는 실수가 반복적으로 나옴** — 이번 세션(v11)에도 `washing-machine-water-usage.html`, `solar-panel-cost-2026.html`, `how-much-does-it-cost-to-run-ac.html` 3개에서 추가로 발견/수정함 (v10에서 `solar-panel-count-calculator.html`도 같은 버그였음). **표 있는 페이지 만들거나 수정할 때마다 div open/close 카운트를 스크립트로 검증하는 습관 필수.**
- **`article-body`가 본문 중간에서 너무 일찍 닫히고 그 뒤 콘텐츠가 스타일 없이 벗겨진 채 렌더링되는 버그가 매우 광범위하게 퍼져있음.** v10에서 `tree-planting-offset.html`, v11에서 `battery-storage.html`/`insulation-savings.html`/`flight-carbon.html`/`green-home-upgrade-roi.html`에서 전부 같은 패턴으로 발견됨 — 아마 과거 특정 시점에 콘텐츠를 일괄로 확장하면서 반복된 실수로 보임. **탐지 스크립트**: `class="article-body"` 있는 tool 페이지에서 `re.findall(r'</p>\s*\n\s*</div>\s*\n\s*\n\s{10,}<h[23]>', content)` 패턴으로 스캔하면 잡힘 (v11에서 이 정규식으로 4개 추가 발견함). **새 세션 시작하면 이 정규식으로 tools/blog/compare 전체 재스캔부터 하는 게 좋음 — 아직 다 못 잡았을 가능성 있음.**
- 물결표(~) 등 특수문자는 폰트에서 다르게 보일 수 있어 평문 권장.
- **전체 사이트에 `<input type="radio">`는 없음** (v11에 확인함, 체크박스만 존재).

### 4-3. JSON-LD 스키마 규칙
- 최상위/객체별 키 중복 금지 — 검증은 반드시 `object_pairs_hook` 방식으로 (단순 grep은 FAQ 질문들의 정상적인 `name` 중첩을 중복으로 오탐함).
- **FAQPage 스키마 추가하면 본문에도 반드시 동일한 질문/답변이 보이는 텍스트로 있어야 함.** v10에서 새로 만든 `blog/how-many-trees-to-offset-carbon-footprint.html`조차 이 실수를 했다가 v11에서 발견/수정함 — **새 파일 만들 때도 예외 없이 체크할 것.**
- blog Article은 `datePublished`+`dateModified` 둘 다 필수. 페이지 수정 시마다 `dateModified` 그날 날짜로 갱신.

## 5. 신규 페이지 체크리스트
1. HTML 작성 (900+ 단어)
2. `sitemap.xml`에 URL 추가
3. `llms.txt`에 링크+설명 추가 (요약문 숫자도 갱신)
4. JSON-LD 스키마, 본문과 반드시 매칭 (4-3 참고)
5. Companion pair 상호링크 (tool ↔ blog)
6. Glossary 연결 (관련 용어 없으면 새로 만들어도 됨 — 스킵하지 말 것)
7. 커밋 후 Pages 빌드 상태 확인 + URL로 사용자 확인 요청

## 6. GitHub Pages 빌드 이슈 대응 순서
1. `robots.txt` 사소한 변경 커밋으로 강제 재트리거 (안 먹힐 때 많음)
2. GitHub 웹 UI → Settings → Pages → 폴더 드롭다운 다른 값으로 바꿨다가 `/(root)`로 복귀 + Save 두 번
3. 그래도 안 되면 **사용자가 브라우저에서 직접 파일 열어 스페이스 추가 후 커밋** — 제일 확실함
4. 강제 빌드 API는 PAT 권한 부족으로 403, 사용 불가
5. "Last deployed N분 전"은 최신 커밋 기준이 아닐 수 있음 — 커밋 sha 대조 필수
6. 완료 보고 전 `pages/builds/latest`로 `status: built` 확인 + API `contents` 엔드포인트로 실제 반영 확인 (raw.githubusercontent는 CDN 캐시로 지연될 수 있음)

## 7. 수익화 현황
### 7-0. ⚠️ v19(2026-08-03) 방침 — 아래 v12 내용보다 이것이 우선함
- **AdSense에 의존하지 않는다.** 수익이 되는 제휴 광고면 종류를 가리지 않고 검토한다. AdSense 심사 탈락 시 재심사 여부는 Opus가 판단하고, 다른 제휴사/광고사도 동일 기준으로 판단한다. **AdSense보다 다른 제휴·광고가 이득이라고 판단되면 그 방향을 사용자에게 추천할 것.**
- 현 시점 Opus 판단: **디스플레이 광고 < 태양광 리드젠 제휴** (근거·수치·단계별 트리거는 섹션 0-6에 전부 정리). Ezoic 25만 MAU 요구로 사실상 봉쇄, Amazon은 180일 3판매 룰 때문에 지금 가입하면 계정 손실 위험. 제휴 링크 삽입 전 privacy.html 문구 수정 필수.
- 매 세션 재확인할 것: 제휴 프로그램 조건과 애드네트워크 가입 기준은 자주 바뀜(Ezoic이 2026-02에 바뀐 것처럼). **기억에 의존하지 말고 매번 웹서치로 현재 조건을 확인할 것.**

### 7-1. (구) v12 기준 기록: 2026-07-15 확인
- **AdSense는 당시 "심사 중"** (v12에서 사용자가 확인해줌). 심사 통과 전까지 광고가 어떤 방식이든 노출되지 않는 게 정상이므로, 광고 슬롯이 빈 껍데기(`<div class="adslot"><!-- AdSense --></div>`, 실제 `<ins class="adsbygoogle">` 태그 없음)인 것과 Auto Ads 여부는 심사 완료 후에 재점검할 것. **다음 세션에서 가장 먼저 확인: 심사 통과했는지, 통과했으면 광고 슬롯에 실제 `<ins>` 태그를 넣어야 하는지 Auto Ads만으로 충분한지.**
- GA(v11, 6/15~7/12, 28일 기준— v12에서는 GA 파일 받지 못함): 총 페이지뷰 941, Organic Search 세션 13개 vs Direct 113개 — 트래픽 대부분이 검색 유입이 아니었음. 총수익 28일 내내 $0. 국가 분포는 US 38 > India 19 > China 7 > UK/Korea 5 등으로 분산. 리텐션 매우 낮음.
- v12 SC 데이터(최근 ~2개월 누적): 총 노출 237, 클릭 0, 평균 게재순위 60~100대. 심사 중이라 광고 수익화는 아직 손댈 수 없는 단계이므로 이번 세션은 트래픽 기반(콘텐츠 확장)에 집중함.

## 8. 인덱싱/경쟁 현황 (참고만, 사용자가 먼저 언급 안 하면 우선순위로 잡지 말 것)
- Coverage: 색인 73/100 정체 지속 (리포트 자체가 2주가량 지연 반영이라 최신 아닐 수 있음)
- 경쟁사: `greenenergycalc.com`, `cleanenergycalc.com` 등 훨씬 큰 규모
- **사용자 지침 유지: 사용자가 먼저 꺼내기 전까지 먼저 걱정하거나 우선순위로 잡지 말 것.**

## 9. 이번 세션(v10→v11)에 한 작업 전체 목록
### 진단 (신규)
- **AdSense adslot이 빈 껍데기(주석)임을 발견, 사용자에게 대시보드 확인 요청함 — 다음 세션에서 답변 확인할 것**
- GA 데이터 첫 분석: Direct 트래픽 압도적, 수익 $0, 리텐션 낮음

### 보강
- `tools/dryer-energy-cost.html`: "clothes dryer energy cost calculator" 키워드 클러스터 대응 — 타이틀/메타에 "clothes" 추가, FAQ 3개 신규
- **추가로: GA 페이지뷰 데이터 기준(SC 노출이 아니라 실제 방문자 있는 페이지) FAQ 4개 페이지 보강함 — `compare/ceiling-fan-vs-ac.html`(21뷰), `tools/battery-storage.html`(13뷰), `tools/home-energy-cost.html`(11뷰), `tools/heating-cost-by-fuel.html`(10뷰). 전부 FAQ 아예 없던 페이지였음. SC 노출만 보고 "할 거 없다"고 판단했다가 사용자 지적으로 GA 관점 추가해서 찾은 것 — 다음에도 SC와 GA 둘 다 볼 것.**

### 버그 수정 (전체 사이트 스캔으로 발견)
- `assets/css/style.css`: select 드롭다운 화살표 아이콘 누락 수정 (전역)
- `tools/washing-machine-water-usage.html`, `blog/solar-panel-cost-2026.html`, `blog/how-much-does-it-cost-to-run-ac.html`: `.table-scroll` 닫는 div 누락 (기존 버그, 반복 패턴)
- `blog/how-many-trees-to-offset-carbon-footprint.html`: FAQPage 스키마만 있고 본문에 FAQ 없던 버그 (v10에서 신규 작성 시 실수한 것을 v11에서 발견/수정)

### 스킵
- "mono vs poly efficiency" 신규 콘텐츠: 이미 `compare/monocrystalline-vs-polycrystalline-solar.html`로 커버 중 + 웹서치 결과 EnergySage/EcoWatch 등 대형 사이트가 이미 장악 + 노출 1회뿐이라 우선순위 낮음, 스킵

## 10. 다음 세션 우선순위 제안
0. **⚠️ 최우선: 세액공제 정보 재확인 습관화.** v14에서 연방 세액공제(25C/25D/EV) 전부 종료된 걸 발견하고 28개 파일 수정함(섹션 0 참고). 이런 대형 정책 변화는 또 있을 수 있음 — 새 세션 시작 시, 특히 새로 콘텐츠 만들거나 금액/세제 관련 서술 다룰 때 "이게 지금도 유효한 정책인가?" 웹서치로 재확인하는 습관을 들일 것. 특히 HOMES/HEEHRA 리베이트는 "주별 순차 시행 중"이라고 썼는데 진행 상황이 바뀔 수 있으니 다음에 이 주제 다시 다루면 최신 상태 확인.
1. **AdSense 심사 결과 확인 — 통과했으면 광고 슬롯(`adslot`)이 빈 껍데기인 상태 그대로인지, Auto Ads가 켜져 있는지 반드시 확인. 이게 수익화의 가장 큰 레버.**
2. **블로그 신규 콘텐츠 이어서 진행할 것.** v14 세션은 사용자가 "블로그도 좀 해라"고 요청해서 시작했는데, 리서치 중 세액공제 오류 발견해서 그거 고치느라 세션 대부분을 씀. SC 데이터 기준 블로그가 tools보다 훨씬 순위가 잘 나옴(solar-panel-guide 순위 7, ev-vs-gas-true-cost 순위 6 — tools 최고는 65위)는 사실은 여전히 유효하니, 다음 세션에서 신규 블로그 주제(예: 원래 검토하다 만 "EV 세제혜택 가이드" — 이제는 "세액공제가 없어진 상황 가이드"로 방향 전환 필요) 마저 진행할 것.
3. **새 SC 데이터 받으면 먼저 날짜 범위부터 확인할 것** — v13 세션에 첨부된 파일이 v12 때와 완전 동일한 파일이었음. 최근 며칠 데이터가 안 보이면 재요청.
4. 새 SC 데이터로 v12/v13 신규 페이지(dehumidifier, pool-pump, humidifier, freezer, hot-tub-running-cost) 노출/색인 여부 확인.
5. **백로그: compare 카테고리 전체(41개 중 상당수)가 600~900단어대로 얇음.** v12에서 얇음+고아 교집합 4개, v14에서 최상위 얇은 2개(smart-thermostat-vs-programmable, induction-vs-gas-vs-electric-stove) 추가 보강 완료(FAQ로 900+ 단어). **남은 얇은 페이지(900단어 미만) 순위**: public-transport-vs-car(636), driving-vs-flying-carbon(650), electric-bike-vs-car(659), electric-heat-vs-gas-heat(689, 이미 v14에서 세액공제 문구는 수정했으나 여전히 얇음), portable-ac-vs-window-ac(690), wind-vs-solar-energy(693), heat-pump-dryer-vs-electric(696, 세액공제 로직도 이미 v14에서 손봄), electric-vs-gas-water-heater(701, 세액공제 문구 수정했으나 얇음), low-flow-vs-standard-showerhead(706), dishwasher-vs-hand-washing(718), electric-vs-gas-dryer(722) 등 — 색인률 계속 정체되면 이 순서로 이어서 보강.
6. **백로그(경쟁 심함, 스킵 확정)**: EV 충전비용, electric water heater running cost, dishwasher running cost, generator running cost — 전부 전용 경쟁 계산기 사이트 8개 이상 존재. Heat pump running cost는 중간 경쟁으로 보류 상태, 권위 오르면 재검토.
7. GA 데이터 오면 항상 열어볼 것 — SC 노출만으로 우선순위 잡지 말고 실제 방문 있는 페이지도 같이 볼 것.
8. **버그 재발 패턴 정리 — 새 세션 시작하면 항상 아래 스크립트로 전체 사이트 재스캔부터 할 것 (v14에서 최종 검증된 버전):**
```python
import re, glob, json
files = list(set(glob.glob('tools/*.html')+glob.glob('blog/*.html')+glob.glob('compare/*.html')+glob.glob('glossary/*.html')+['about.html','index.html']))
for f in files:
    c = open(f, encoding='utf-8').read()
    for i, line in enumerate(c.split('\n')):
        s = line.strip()
        if re.search(r'</h[234]>$', s) and not re.search(r'<h[234][ >]', s):
            print("ORPHAN CLOSE TAG:", f, i+1, s[:80])  # article-body 조기종료 계열 버그 전부 이걸로 잡힘
    if c.count('<div') != c.count('</div>'):
        print("DIV MISMATCH:", f)
    for tag in ['h2','h3','h4']:
        if len(re.findall(rf'<{tag}[ >]', c)) != c.count(f'</{tag}>'):
            print(f"{tag.upper()} MISMATCH:", f)  # 속성 있는 태그(<h2 style="...">) 포함해서 정확히 셀 것
    for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>', c, re.S):
        try: json.loads(m)
        except Exception as e: print("JSON ERROR:", f, e)
```
이 정규식(줄 단위 "고아 닫힘태그" 탐지)이 기존 `</p>\s*</div>\s*<h[23]>` 정규식보다 훨씬 정밀함 — v14에서 이걸로 3번째 변형 버그(reduce-electric-bill.html)까지 잡아냄. **지금까지 발견된 반복 버그 총 정리**: article-body/헤더 관련 구조 버그가 v10~v14에 걸쳐 최소 6개 파일에서 나왔음(tree-planting-offset, green-home-upgrade-roi 계열, wind-turbine, solar-incentives-by-state, heat-pump-vs-furnace, reduce-electric-bill) — 과거 특정 시점 콘텐츠 일괄 생성 작업에서 반복된 패턴으로 추정, 아직 다 못 찾았을 가능성 있으니 위 스크립트를 매 세션 첫 단계로 습관화할 것. 정적 3열 이상 비교표에 `table-scroll` 랩퍼 누락되는 패턴도 발견됨(hot-tub-running-cost.html) — 새 비교표 만들 때마다 `<div class="table-scroll"><table>...</table></div>`로 감싸는 걸 습관화할 것. **JS 계산기에서 `parseFloat(x)||기본값` 패턴도 위험 — 사용자가 유효하게 0을 입력해도 기본값으로 대체되는 버그 가능(ev-vs-gas-car.html에서 발견) — `isNaN()` 체크로 대체할 것.**
9. **GitHub Pages 빌드 대응 원칙 (v13에서 확립, 실전 검증 완료)**: 빌드 실패(X) 표시가 보이면 ①먼저 현재 콘텐츠가 마지막 성공 빌드와 diff 있는지 확인 ②없으면 콘텐츠 문제 아님 — GitHub Pages/API 자체 이슈일 가능성 높음(실제로 GitHub API가 500 Unicorn 에러를 반환하는 것까지 확인한 사례 있음) ③재빌드 트리거는 최소한으로만(과도하게 반복 트리거하면 오히려 빌드 큐가 막힐 수 있음) ④사용자에게 실제 사이트가 브라우저에서 열리는지 확인 요청 — GH Pages는 빌드 실패해도 마지막 성공 버전을 계속 서빙하므로 사이트가 다운되는 일은 없음 ⑤이런 경우 30분~1시간 정도 그냥 기다리면 자연 해소되는 경우가 많음(v13에서 실제로 그렇게 해소됨).
10. **워크플로우 확정**: "Claude" GitHub App은 사용자가 제거함 — 앞으로도 채팅에서 주는 PAT로 직접 git clone/push하는 방식만 사용.
11. 사용자가 결과 화면 스크린샷 주면 숫자 재검산하는 습관 유지
