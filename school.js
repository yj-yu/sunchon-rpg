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
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#00539b");
document.documentElement.style.setProperty("--c2", "#4caf50");
