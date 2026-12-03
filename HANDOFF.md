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
