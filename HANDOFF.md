# HANDOFF: 순천대 RPG

국립순천대학교(Sunchon National University) 순천캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(지역중심 국립대)으로 만들었다. 공용 엔진(kyungpook-rpg)에서 출발해 같은 날 실제 지도와 KAIST RPG의 GTA식 놀이를 넣었다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/sunchon-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 지도: OSM 순천캠퍼스(캠퍼스 경계 way 366373736), 원점 127.4803E 34.9683N, 범위 127.4725~127.4880E, 34.9625~34.9740N. 건물 117(캠퍼스 안 38), 길 292.
- 시작: 중앙로 정문(OSM barrier=gate, 게임 좌표 약 371,20) 안쪽 [338,12]에서 서쪽 대학본부를 본다(`school.js`).
- 2026-12-03 2차: KAIST RPG(main cdaf06f)의 GTA식 놀이를 시립대 RPG(UOS-rpg 59a6cd9)가 옮긴 판에서 그대로 가져왔다. 사람 캐릭터 모델, 걷기/점프/주먹(F), 차 타기와 차 뺏기(E), 운전, 차종 넷(경차, 세단, SUV, 셔틀)과 로드스터, 경찰차와 수배 별, 보행자 싸움, 셔틀 운전 알바. 예전 공용 `gta.js`는 뺐다.

## 파일
| 파일 | 내용 |
| --- | --- |
| `index.html` | 스크립트 순서: three, config, school, i18n, world, sunchon-gta, sunchon-traffic, player, combat, fleet-specs, fleet-roadster, fleet-details, fleet-police-model, fleet-models, fleet-adapter, campus-olev-model, vehicles, wanted, shuttle-job, rpg, ui, roles, main |
| `sunchon-gta.js` | KAIST 모듈이 기대하는 고리를 순천대 지도로 채움: `K.walkHeightAt`, `K.roadAt`(20m 격자), 물 관련 빈 값, `K.createShuttleRoute`(east 고리 위 정류장: 대학본부, 학생회관, 사범대, 공대, 공동실험실습관, 생명산업과학대학, 70주년기념관, 인문예술대학. 60m 안에 붙은 것은 하나만) |
| `sunchon-traffic.js` | `window.CampusTraffic`(east/west 캠퍼스 큰 순환 1.7km, north 공대 쪽 고리, forecourt 학생회관 옆 작은 고리, research/clinic/southwest 캠퍼스 밖 골목, 교차점, 택시 자리, 세워 둔 차)와 `window.CampusPeople`(보행자 모이는 건물 이름). 고리는 `python3 tools/traffic_loops.py`(짧은 고리)와 같은 그래프에서 긴 단순 고리를 DFS로 찾아 대학본부, 공대, 사범대 등에 가까운 것을 골랐다. 이웃 두 점은 같은 길 다각선 위 꼭짓점이어야 한다 |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css` | KAIST RPG에서 온 파일(시립대 판 그대로 복사). 바꾼 곳은 시작 위치와 저장 키(`window.SCHOOL`), 셔틀과 버스 표기(`SCHOOL.short`), CSS 색 변수(`--c1`, `--c2`)뿐. KAIST 쪽이 고쳐지면 같은 파일을 다시 복사하고 이 차이만 다시 넣는다 |
| `rpg.js`, `roles.js`, `i18n.js`, `world.js`, `main.js` | 공용 엔진(kyungpook-rpg와 같음) |
| `school.js` | 이름, 색, 칭호, 시작 자리, 퀘스트(학교 역사, 공대, 사범대, 생명산업과학대학, 연구동, 학생회관, 생활관) |
| `content/roles.json` | 명소(정문, 향지연, 대운동장, 학생회관 앞)와 역할 네 개의 이야기 길 |
| `content/facts.json` | 학교 이야기(출처는 `docs/CONTENT.md`) |
| `tools/site.json` | 원점, 범위, 캠퍼스 경계, 건물 종류 정규식, `overrides`(영어 이름, 생활관 여섯 동을 dorm으로) |
| `tools/build_campus.py` | OSM 이름 앞의 건물 번호("A1 대학본부")를 `d`로 떼어 낸다(LEAD 정규식) |
| `tests/boot.js`, `tests/gta.js` | 부팅 스모크(데스크톱, 휴대폰 영어판), 차종 넷과 차 뺏기, 운전 |

## 지도 메모
- OSM 이름에 건물 번호(A1~A12, B3~B6, C2~C3, D1~D4, E1~E8)가 붙어 있어 `d`로 쓴다. 저장과 퀘스트 키도 번호.
- 중앙도서관, 학생식당 건물은 OSM에 이름이 없다(학생식당은 POI만). 도서관 퀘스트를 빼고 학교 역사 퀘스트로 바꿨다. OSM에 이름이 붙으면 `python3 tools/fetch_osm.py && python3 tools/build_campus.py`.
- 층수는 OSM에 없어 대부분 기본 4층.
- 정문으로 들어오는 길은 고리가 없는 막다른 길이라 차는 캠퍼스 안쪽 고리에서 돈다.

## 다음 할 일
1. 중앙도서관 위치 확인 후 `overrides`(OSM id 기준으로 이름 붙이기 기능 필요)
2. 학교 특색: 순천만 습지, 정원 도시, 생명산업과학대학 온실 놀이
3. 관악/시립대 RPG의 학식, 길손 NPC, 함께 걷기(net.js, server/) 옮기기

## 생활 기능

| 파일 | 학교마다? | 내용 |
| --- | --- | --- |
| `campus-audio.js`, `campus-food.js`, `campus-critters.js`, `campus-daily.js`, `campus-photo.js`, `campus-lamps.js` | 같음 | 생활 기능. 파일 없는 Web Audio 소리(🔊), 식당 카드의 학식 버프(K.speedMul, 체력 회복, 하루 세 끼), 고양이와 비둘기(InstancedMesh, E로 쓰다듬기), 오늘의 도전 3개(🎯, K.clock.day마다), 사진(P, 사진첩 Shift+P, 📷), 큰길 가로등(InstancedMesh 2개, 밤에 발광). ui.js가 카드를 열 때 `K.emit("card", {B, res, row})`를 내서 카드에 단추를 단다. 저장 키는 `SCHOOL.id + ".food"` 처럼 학교별. 테스트 `tests/featurestest.js`, 다른 저장소에는 `gen/add_features.py` |
| `campus-talk.js`, `campus-encounters.js` | 같음 | 걷는 사람(K.combat.pedestrians)에게 E로 말 걸기, 가끔 심부름 부탁(K.errand: 목적지 빛기둥, 남은 거리와 시간). 돌발 사건(K.encounters.spawn: 잃어버린 지갑, 버스킹, 소나기)이 몇 분마다, 자동 테스트에서는 꺼짐. 걷는 사람이 붙을 건물은 school-routes.js가 `window.CampusPeople`로 정한다(학교 파일에 있으면 그것). 테스트 `tests/talktest.js` |
| `campus-travel.js` | 같음 | 캠퍼스 여권과 여행. 허브(yj-yu/univ-rpg)의 passport.js(localStorage `univ.passport.v1`, 같은 출처라 모든 게임이 공유)를 불러 쓰고, 못 불러오면 같은 형식의 대체판. 시작 때 stamp(SCHOOL.id), 학교 XP를 Passport.xp로. 🧭 창은 허브 games.json의 캠퍼스를 가나다 순으로 보여 주고 Passport.travel로 이동(멀티 방에 있으면 ?room=&autojoin=1). ?from=으로 오면 환영과 첫 방문 30 XP. 멀티 이름과 여권 이름을 서로 채운다. SCHOOL.id는 games.json id와 같아야 한다. 테스트 `tests/traveltest.js` |
| `campus-chat.js`, `server/chat.js` | 같음 | 쉬운 온라인과 전체 채팅. 시작 2.5초 뒤 이 학교 광장 방(plaza)에 여권 이름으로 자동 접속(localStorage `univ.online`=off면 안 함, 자동 테스트에서도 안 함). 같은 서버 `/ws?chat=1`(Cloudflare ChatHub DO 하나, 로컬은 index.js)로 모든 캠퍼스 한 채널, 최근 80개 기록, 200자, 1.5초에 한 번. 탭: 전체, 우리 학교, 우리 방. T 키, 💬. 테스트 `node tests/chattest.js`, `node --test server/chat.test.js` |

- `campus-clock.js`: 게임 시계(K.clock: hour, day, night, setTime)와 아침 저녁 하늘빛. 키 `SCHOOL.id + ".worldclock.v1"`. HUD에 시각과 빠르기 단추. 오늘의 도전, 가로등이 이 시계를 읽는다.
## 상징물과 로딩 화면
- `mascot.js`: `SCHOOL.mascot`(kind, name, about, 색, cast)을 읽어 상징물을 낮은 폴리곤 도형으로 만들어 캠퍼스에 풀어 놓는다(캐릭터마다 InstancedMesh 하나). 다가가면 인사하고 처음 만날 때 경험치, 모두 만나면 보너스.
- `loading.js`: 학교 색(`SCHOOL.colors`), 이름, 상징물 3D 미리 보기, `content/facts.json` 상식과 꿀팁. API `window.KaistLoading`.
- 학교별 값은 `school.js` 끝의 `school-mascot` 블록. kind 목록은 mascot.js 머리말. 공식 마스코트가 없는 학교는 이름에 "(게임 창작)"을 붙인다.

## 휴대폰 성능과 살아 있는 사람(2026-12-03)
- `campus-perf.js`: 휴대폰이나 `?gfx=low`면 도는 차를 220m 안에서만 그린다(`K.trafficRange`, vehicles.js `displayTraffic`가 읽음). 차와 사람 수는 줄이지 않는다. 멀티플레이(campus-session.js)가 번호로 맞추므로 모든 기기에서 같아야 한다. 걷는 사람은 InstancedMesh라 그리기 호출이 거의 늘지 않는다. 노는 동안 3초마다 rAF로 fps를 재서 목표(휴대폰 30, 그 밖 45)보다 낮으면 해상도, 그림자, 차 범위 순으로 한 단계씩 내리고 넉넉하면 되돌린다. `?perf=off` 끄기, `?perf=full` 휴대폰도 처음 범위 그대로, 자동 테스트에서는 런타임 조절을 쉰다(`?perf=auto`로 강제). `K.perf.calls()`로 그리기 호출 수.
- `campus-mind.js`: 관악 RPG `npc-mind.js`를 학교 공용으로 줄여 옮긴 것. 걷는 사람(번호와 SCHOOL.id로 이름, 말투, 취미, 고민 고정)이 호감 4단계, 기분, 기억, 대화 기록을 갖는다. 날마다 학교 건물 이름으로 소문 3개(+레벨 5 이상이면 플레이어 소문). 카드 단추: 요즘 어때요, 들은 소문, 직접 말하기, ⚙️ AI 대화 설정. campus-talk.js의 `K.emit("talk", {offer, person})`에 붙는다(부탁 카드는 그대로).
- Claude 대화는 선택: 플레이어가 자기 API 키를 넣는다(localStorage `campus.claudeKey`, 같은 github.io라 다른 학교 판과 공유, 관악판 `gwanak.claudeKey`도 읽음). SDK `vendor/anthropic-sdk.js`(관악판과 같은 번들)는 키가 있을 때 처음 말할 때만 받는다. 기본 모델 claude-opus-5-5, effort low, JSON 스키마 출력, Opus는 `fallbacks:"default"`. 키가 없거나 실패하면 미리 쓴 대답. 저장소 어디에도 키를 넣지 않는다.
- 테스트 `tests/mindtest.js`.

## 건물 이름 덧붙이기 (2026-12-03)
- OSM에 이름이 없는 건물은 카카오맵 건물 표기와 대조해 `tools/site.json`의 `overrides_osm`(OSM way id → {n, en, k, d})에 적었다. `tools/apply_names.py`가 campus.json에 바로 적용하고 build_campus.py도 끝에서 부른다(건물 순서는 그대로).
- 대조 방법: 카카오맵 JS 지도(map.kakao.com 페이지의 kakao.maps)에 campus.json 건물 중심을 번호로 찍고 지도 위 건물 이름과 맞춘다. 표기가 없거나 애매한 건물은 비워 둔다. 층수는 공개 지도에 없어 기본값 그대로다.

## 캠퍼스 랜드마크
- `campus-landmarks.js` + `SCHOOL.landmarks`: 정문, 시계탑, 석탑, 조형물 등 대표 랜드마크를 실제 OSM 자리에. 자세한 것은 `docs/LANDMARKS.md`.
