/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start 는 중앙로 정문을 막 들어선 자리, yaw 는 대학본부 쪽(서쪽)을 본다. 좌표는 tools/site.json origin 기준 미터. */
window.SCHOOL = {
 "id": "sunchon",
 "short": [
  "순천대",
  "SCNU"
 ],
 "full": [
  "국립순천대학교",
  "Sunchon National University"
 ],
 "campus": [
  "순천캠퍼스",
  "Suncheon campus"
 ],
 "start": [
  338,
  12
 ],
 "yaw": -1.571,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "연못 벤치 단골",
   "Pond Bench Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "순천대 전설",
   "SCNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "history",
   "t": [
    "학교 역사 찾아가기(박물관, 70주년기념관)",
    "Find the school's history (Museum, 70th Anniversary Hall)"
   ],
   "rx": "박물관|70주년기념관",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "eng",
   "t": [
    "공과대학 세 동 둘러보기",
    "Tour the three engineering buildings"
   ],
   "rx": "공과대학",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "edu",
   "t": [
    "사범대학 세 동 둘러보기",
    "Tour the three College of Education buildings"
   ],
   "rx": "사범대학",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "bio",
   "t": [
    "생명산업과학대학과 온실 들르기",
    "Visit the Life and Industry Science buildings and greenhouse"
   ],
   "rx": "생명산업과학대학|친환경농업센터",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "lab",
   "t": [
    "연구동 세 곳 둘러보기",
    "Visit three research buildings"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "club",
   "t": [
    "학생회관 들르기",
    "Drop by the Student Center"
   ],
   "kind": "club",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "dorm",
   "t": [
    "생활관 네 곳 둘러보기",
    "Tour four dorm halls"
   ],
   "kind": "dorm",
   "goal": 4,
   "xp": 80
  },
  {
   "id": "pharm",
   "t": [
    "약학대학 들르기",
    "Visit the College of Pharmacy"
   ],
   "rx": "약학대학",
   "goal": 1,
   "xp": 40
  },
  {
   "id": "halls",
   "t": [
    "향림관, 청운관, 진리관 찾아가기",
    "Find Hyangnim, Cheongun and Jilli halls"
   ],
   "rx": "향림관|청운관|진리관",
   "goal": 3,
   "xp": 60
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#00539b");
document.documentElement.style.setProperty("--c2", "#4caf50");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#006a4e",
  "accent": "#3966af"
 },
 "mascot": {
  "kind": "eagle",
  "name": [
   "독수리",
   "Eagle"
  ],
  "about": [
   "순천대의 상징 동물은 독수리예요. 교목은 낙우송, 교화는 매화예요.",
   "Sunchon's symbol animal is the eagle. Its school tree is the bald cypress and its flower is the plum blossom."
  ],
  "source": "https://www.scnu.ac.kr/SCNU/cm/cntnts/cntntsView.do?mi=1141&cntntsId=1141",
  "emoji": "🦅"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [338, 12], "name": ["순천대학교 정문", "SCNU Main Gate"], "plate": ["국립순천대학교", "SUNCHON NATIONAL UNIVERSITY"], "about": ["회색 돌덩이를 층층이 쌓은 큰 기둥 네 개가 길과 보도를 나눠 서 있는 정문이에요. 가운데 두 기둥이 더 높고, 오른쪽 기둥에는 녹색 세로 이름판이 붙어 있어요. 문 너머로는 곧은 진입로 끝에 산자락이 보여요.", "Four big pillars of stacked grey stone blocks split the road from the sidewalks. The middle two are taller, and the right one carries a green vertical name plate. Through the gate a straight avenue runs toward the hills."], "w": 18, "parts": [{"t": "box", "s": [3.2, 5.6, 2.4], "p": [-10.5, 2.8, 0], "c": "#bcb9b1"}, {"t": "box", "s": [3.24, 0.07, 2.44], "p": [-10.5, 1.1199999999999999, 0], "c": "#8f8c84", "rep": [4, 0, 1.1199999999999999, 0]}, {"t": "box", "s": [0.07, 5.6, 2.44], "p": [-10.5, 2.8, 0], "c": "#8f8c84"}, {"t": "box", "s": [3.5, 0.3, 2.6999999999999997], "p": [-10.5, 0.15, 0], "c": "#a6a39b"}, {"t": "box", "s": [3.2, 5.6, 2.4], "p": [10.5, 2.8, 0], "c": "#bcb9b1"}, {"t": "box", "s": [3.24, 0.07, 2.44], "p": [10.5, 1.1199999999999999, 0], "c": "#8f8c84", "rep": [4, 0, 1.1199999999999999, 0]}, {"t": "box", "s": [0.07, 5.6, 2.44], "p": [10.5, 2.8, 0], "c": "#8f8c84"}, {"t": "box", "s": [3.5, 0.3, 2.6999999999999997], "p": [10.5, 0.15, 0], "c": "#a6a39b"}, {"t": "box", "s": [2.8, 4.4, 2.2], "p": [-20.5, 2.2, 0], "c": "#bcb9b1"}, {"t": "box", "s": [2.84, 0.07, 2.24], "p": [-20.5, 0.8800000000000001, 0], "c": "#8f8c84", "rep": [4, 0, 0.8800000000000001, 0]}, {"t": "box", "s": [0.07, 4.4, 2.24], "p": [-20.5, 2.2, 0], "c": "#8f8c84"}, {"t": "box", "s": [3.0999999999999996, 0.3, 2.5], "p": [-20.5, 0.15, 0], "c": "#a6a39b"}, {"t": "box", "s": [2.8, 4.4, 2.2], "p": [20.5, 2.2, 0], "c": "#bcb9b1"}, {"t": "box", "s": [2.84, 0.07, 2.24], "p": [20.5, 0.8800000000000001, 0], "c": "#8f8c84", "rep": [4, 0, 0.8800000000000001, 0]}, {"t": "box", "s": [0.07, 4.4, 2.24], "p": [20.5, 2.2, 0], "c": "#8f8c84"}, {"t": "box", "s": [3.0999999999999996, 0.3, 2.5], "p": [20.5, 0.15, 0], "c": "#a6a39b"}, {"t": "plate", "s": [2.6, 0.7], "p": [10.5, 3.4, 1.23], "vert": true, "text": ["국립순천대학교", "SCNU"], "bg": "#2f7d4a", "fg": "#f4f4ee"}, {"t": "box", "s": [2.2, 2.1, 0.12], "p": [13.3, 1.05, 0.6], "c": "#9aa0a6", "m": 1}, {"t": "box", "s": [0.05, 2.1, 0.16], "p": [12.4, 1.05, 0.6], "c": "#6f757b", "m": 1, "rep": [7, 0.3, 0, 0]}, {"t": "box", "s": [2.2, 2.1, 0.12], "p": [17.7, 1.05, 0.6], "c": "#9aa0a6", "m": 1}, {"t": "ball", "s": [0.8, 1], "p": [15.5, 0.45, -1.5], "c": "#b04d6b", "k": [1.6, 0.5, 1], "m": 1}]},
 {"id": "mascot", "kind": "animal", "at": [80, 40]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "east", stops: [
    ["gate", "정문", "Main Gate", null, [338, 12], 3.5],
    ["hq", "대학본부", "University HQ", "대학본부", null, 3.5],
    ["union", "학생회관", "Student Center", "학생회관", null, 3.5],
    ["edu", "사범대학", "College of Education", "사범대학 1호관", null, 3.5],
    ["eng", "공과대학", "College of Engineering", "공과대학 1호관", null, 3.5],
    ["lab", "공동실험실습관", "Joint Research Lab", "공동실험실습관", null, 3.5],
    ["bio", "생명산업과학대학", "Life and Industry Science", "생명산업과학대학 1호관", null, 3.5],
    ["museum", "70주년기념관", "70th Anniversary Hall", "70주년기념관", null, 3.5],
    ["arts", "인문예술대학", "Humanities and Arts", "인문예술대학", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["꼬막비빔밥", "Cockle bibimbap", "🥗", 1.15, 160], ["짱뚱어탕", "Mudskipper soup", "🍲", 1.12, 190]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 위키백과(국립순천대학교)의 준공 연도(도서관 1989, 70주년기념관, 국제문화컨벤션관 2015 설계공모, BTL 생활관 2008)를 근거로 옛 건물은 콘크리트와 벽돌, 새 기념관과 컨벤션관은 유리로 둠. 외벽 재료를 직접 적은 자료는 찾지 못함 로드뷰(2026-12-04): 공과대학 1호관은 연회색 석재판에 회색 금속 격자, 깊게 들어간 네모 창.
window.SCHOOL.facades = { mix: {stone:.4, ribbon:.3, brick:.2, glass:.1}, names: [["대학본부","stone"], ["70주년기념관|컨벤션관","glass"], ["미래창조관|산학협력관|약학대학","glass"], ["박물관","stone"], ["학생회관|제1중앙공급실","ribbon"], ["체육관","ribbon"], ["온실","glass"]], tint: {stone:"#e2e2e0"} };
