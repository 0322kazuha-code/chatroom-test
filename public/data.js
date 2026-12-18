// 단톡방 캐릭터 테스트 - 내용 파일
// 글자를 고치고 싶으면 이 파일만 고치면 된다.

// ===== 캐릭터 16종 =====
// color: 캐릭터 몸 색, face: 얼굴 그림 설정 (app.js의 avatarSvg가 그림)
//   shape: mochi | bean | drop | box | ghost
//   eyes : dot | side | happy | sparkle | dreamy | glasses | zombie | wide | wink | brow
//   mouth: smile | flat | grin | o | wavy | cat | small
//   extra: 소품 (phone, heart, moon, clipboard, flame, link, bandage, bolt,
//           camera, bulb, mic, gift, pencil, magnifier, gamepad, question)
// reactions: 이 캐릭터 쪽 답을 골랐을 때 친구들이 하는 말
// best: 꿀조합 캐릭터, worst: 상극 캐릭터
const TYPES = {
  lurker: {
    name: "읽씹 장인",
    color: "#9fb4ff",
    face: { shape: "mochi", eyes: "side", mouth: "flat", extra: "phone" },
    tagline: "다 읽었어. 답장을 안 했을 뿐.",
    traits: [
      "단톡방의 모든 흐름을 알고 있지만 흔적은 남기지 않는다",
      "숫자 '1'이 사라지는 걸 보고 친구들이 너의 생존을 확인한다",
      "정작 중요한 순간엔 개인톡으로 조용히 챙겨 주는 의리파",
    ],
    quote: "(읽음)",
    reactions: ["1 사라진 거 다 봤다 ㅋㅋ", "역시 조용히 다 보고 있었구나", "말 좀 해 ㅋㅋㅋ"],
    best: "notice",
    worst: "reactor",
  },
  emoji: {
    name: "이모티콘 폭격기",
    color: "#ff9ec7",
    face: { shape: "bean", eyes: "sparkle", mouth: "cat", extra: "heart" },
    tagline: "할 말은 이모티콘이 대신한다.",
    traits: [
      "대화의 70%를 이모티콘으로 처리한다",
      "이모티콘 구매 내역이 꽤 화려하다",
      "분위기가 싸해지면 귀여운 이모티콘으로 수습하는 평화주의자",
    ],
    quote: "(춤추는 곰 이모티콘 ×3)",
    reactions: ["이모티콘 또 샀지", "ㅋㅋㅋ 말로 해 말로", "그 곰 이모티콘 너지"],
    best: "reactor",
    worst: "poet",
  },
  poet: {
    name: "새벽 감성 시인",
    color: "#c3a6ff",
    face: { shape: "drop", eyes: "dreamy", mouth: "small", extra: "moon" },
    tagline: "새벽 2시, 단톡방이 갑자기 진지해진다.",
    traits: [
      "밤만 되면 문장이 길어지고 말줄임표가 늘어난다",
      "친구 고민에 진심 어린 장문으로 답하는 따뜻한 사람",
      "아침에 일어나 어젯밤 메시지를 보고 이불킥한 적이 있다",
    ],
    quote: "다들... 요즘 행복해...?",
    reactions: ["갑자기 분위기 진지 ㅋㅋ", "너 시 써도 되겠다", "새벽 감성 무엇..."],
    best: "lurker",
    worst: "speedy",
  },
  notice: {
    name: "공지 요정",
    color: "#7ee0a8",
    face: { shape: "box", eyes: "glasses", mouth: "smile", extra: "clipboard" },
    tagline: "약속 날짜, 장소, 회비. 내가 정리한다.",
    traits: [
      "투표 기능을 가장 잘 쓰는 사람",
      "공지에 '필독'을 붙여도 아무도 안 읽어서 서운하다",
      "이 사람이 없으면 모임이 열리지 않는다",
    ],
    quote: "공지: 토요일 6시 11번 출구. 회비 2만 원. 필독!!",
    reactions: ["공지 요정 등장 ㅋㅋ", "역시 믿고 맡긴다", "회비 얼마라고?"],
    best: "speedy",
    worst: "zombie",
  },
  reactor: {
    name: "리액션 머신",
    color: "#ffa45c",
    face: { shape: "mochi", eyes: "happy", mouth: "grin", extra: "flame" },
    tagline: "ㅋㅋㅋ는 기본 여덟 개부터.",
    traits: [
      "어떤 말이든 살려 내는 단톡방의 산소 같은 존재",
      "'미쳤다', '대박', '레전드'를 하루에 스무 번 쓴다",
      "이 사람이 조용하면 다들 무슨 일 있냐고 물어본다",
    ],
    quote: "ㅋㅋㅋㅋㅋㅋㅋㅋ 아 미쳤다 진짜",
    reactions: ["ㅋㅋㅋㅋ 리액션 장인", "너 없으면 단톡 망함", "ㅋ 몇 개 친 거야 ㅋㅋ"],
    best: "linker",
    worst: "lurker",
  },
  linker: {
    name: "링크 배달부",
    color: "#7fd3f7",
    face: { shape: "box", eyes: "dot", mouth: "o", extra: "link" },
    tagline: "이거 봤어? (링크)",
    traits: [
      "영상, 뉴스, 짤, 맛집... 세상의 모든 링크를 배달한다",
      "보낸 링크의 절반은 아무도 안 눌렀다는 걸 알지만 멈추지 않는다",
      "덕분에 친구들은 유행에 뒤처지지 않는다",
    ],
    quote: "ㅋㅋㅋ 이거 봐봐 너 생각남 (링크)",
    reactions: ["또 링크 ㅋㅋㅋ", "그거 나 아직 안 눌러 봄", "어디서 그런 걸 찾아와"],
    best: "reactor",
    worst: "notice",
  },
  zombie: {
    name: "갑툭튀 부활러",
    color: "#b9da7e",
    face: { shape: "ghost", eyes: "zombie", mouth: "wavy", extra: "bandage" },
    tagline: "3주 만에 등장해서 '다들 뭐 함?'",
    traits: [
      "단톡방에선 실종 상태지만 만나면 제일 반갑다",
      "대화 흐름과 상관없는 말로 갑자기 부활한다",
      "약속 공지는 항상 마지막에 확인한다",
    ],
    quote: "헐 오랜만 ㅋㅋ 다들 뭐 함?",
    reactions: ["살아 있었네?", "와 오랜만 ㅋㅋㅋ", "실종 신고할 뻔"],
    best: "poet",
    worst: "notice",
  },
  speedy: {
    name: "칼답 스피드러너",
    color: "#ffd84a",
    face: { shape: "bean", eyes: "wide", mouth: "smile", extra: "bolt" },
    tagline: "알림이 뜨기 전에 답장한다.",
    traits: [
      "메시지 옆 '1'이 사라지는 속도가 세계 최고 수준",
      "'ㅇㅇ', 'ㄱㄱ', 'ㅇㅋ'로 모든 대화를 끝낸다",
      "빠르긴 한데 가끔 잘못 읽고 답해서 대화가 꼬인다",
    ],
    quote: "ㅇㅇ ㄱㄱ",
    reactions: ["답장 왜 이렇게 빨라", "알림 뜨기도 전에 답함 ㅋㅋ", "손가락 무슨 일이야"],
    best: "notice",
    worst: "zombie",
  },
  photo: {
    name: "사진 폭탄러",
    color: "#ff8a7a",
    face: { shape: "mochi", eyes: "wink", mouth: "smile", extra: "camera" },
    tagline: "말보다 사진이 먼저 올라간다.",
    traits: [
      "모임이 끝나면 사진 100장이 단톡방에 쏟아진다",
      "음식이 나오면 아무도 먹지 못한다. 일단 찍어야 하니까",
      "덕분에 친구들의 추억은 전부 이 사람 사진첩에 있다",
    ],
    quote: "(사진 37장)",
    reactions: ["사진 몇 장째야 ㅋㅋ", "데이터 다 쓰겠다", "근데 사진은 진짜 잘 찍음"],
    best: "reactor",
    worst: "lurker",
  },
  debater: {
    name: "장문 논리왕",
    color: "#5fcfc4",
    face: { shape: "bean", eyes: "brow", mouth: "flat", extra: "bulb" },
    tagline: "근거는 세 가지가 있어.",
    traits: [
      "가벼운 질문에도 서론, 본론, 결론으로 답한다",
      "논쟁이 붙으면 기사와 통계를 들고 등장한다",
      "읽기는 길지만 틀린 말이 없어서 아무도 반박을 못 한다",
    ],
    quote: "일단 내 생각은 이래. 첫째, ...",
    reactions: ["또 논문 쓰네 ㅋㅋ", "세 줄 요약 좀", "맞는 말이라 할 말 없음"],
    best: "notice",
    worst: "emoji",
  },
  tmi: {
    name: "TMI 방송국",
    color: "#f3a6ff",
    face: { shape: "bean", eyes: "dot", mouth: "grin", extra: "mic" },
    tagline: "지금 내 상황, 실시간으로 전해 드립니다.",
    traits: [
      "출근길, 점심 메뉴, 방금 본 고양이까지 전부 생중계한다",
      "아무도 안 물어봤지만 일단 말한다",
      "이 사람 덕분에 단톡방이 조용할 틈이 없다",
    ],
    quote: "나 지금 버스 탔는데 기사님이 노래 부르셔",
    reactions: ["안 궁금했는데 궁금해졌어", "오늘도 방송 시작했네 ㅋㅋ", "TMI 감사합니다"],
    best: "reactor",
    worst: "lurker",
  },
  gift: {
    name: "기프티콘 산타",
    color: "#d9a877",
    face: { shape: "box", eyes: "happy", mouth: "smile", extra: "gift" },
    tagline: "축하는 말보다 커피 쿠폰으로.",
    traits: [
      "생일 알림이 뜨면 1초 만에 선물하기를 누른다",
      "분위기가 처지면 기프티콘으로 살려 낸다",
      "이 사람 생일엔 모두가 은혜를 갚느라 바쁘다",
    ],
    quote: "(커피 기프티콘을 보냈습니다)",
    reactions: ["산타 오셨다 ㅋㅋ", "잘 마실게 ㅠㅠ", "통장 괜찮아?"],
    best: "poet",
    worst: "zombie",
  },
  typo: {
    name: "오타 장인",
    color: "#c3ccd9",
    face: { shape: "drop", eyes: "dot", mouth: "wavy", extra: "pencil" },
    tagline: "*수정: 오타 장인",
    traits: [
      "메시지를 보내면 바로 다음 줄에 '*'로 정정한다",
      "급하게 칠수록 오타가 화려해진다",
      "가끔 오타가 더 웃겨서 단톡방 명언이 된다",
    ],
    quote: "낼 몇시에 만나? *몇 시",
    reactions: ["오타 또 났다 ㅋㅋ", "정정 안 해도 알아들음", "그 오타 명작이다"],
    best: "capture",
    worst: "debater",
  },
  capture: {
    name: "캡처 수집가",
    color: "#7fa7c9",
    face: { shape: "bean", eyes: "side", mouth: "cat", extra: "magnifier" },
    tagline: "그 대화, 내가 다 저장해 뒀어.",
    traits: [
      "웃긴 대화는 놓치지 않고 캡처해 둔다",
      "사진첩에 친구들의 흑역사가 폴더별로 정리돼 있다",
      "논쟁이 붙으면 증거 자료를 내미는 단톡방 기록 담당",
    ],
    quote: "잠깐, 이거 3년 전 캡처인데 ㅋㅋ",
    reactions: ["그걸 아직도 갖고 있어?", "제발 지워 줘 ㅋㅋ", "증거 앞에선 할 말 없음"],
    best: "typo",
    worst: "poet",
  },
  gamer: {
    name: "게임 모집책",
    color: "#62b6ff",
    face: { shape: "box", eyes: "wide", mouth: "grin", extra: "gamepad" },
    tagline: "오늘 밤 한 판 ㄱ?",
    traits: [
      "밤 10시만 되면 '한 판 할 사람?'을 외친다",
      "인원이 모자라면 단톡방 전원을 한 명씩 소환한다",
      "덕분에 멀어진 친구들도 게임으로 다시 모인다",
    ],
    quote: "두 명만 더 구함 ㄱㄱ",
    reactions: ["또 모집 시작 ㅋㅋ", "오늘은 진짜 한 판만이다", "나 끼워 줘"],
    best: "speedy",
    worst: "poet",
  },
  asker: {
    name: "되묻기 장인",
    color: "#ffe08a",
    face: { shape: "mochi", eyes: "dot", mouth: "o", extra: "question" },
    tagline: "그래서 몇 시라고?",
    traits: [
      "공지 바로 아래에 '몇 시라고?'를 남긴다",
      "대화가 끝날 때쯤 등장해 처음부터 다시 물어본다",
      "덕분에 공지 요정은 같은 말을 세 번 한다",
    ],
    quote: "아 그래서 어디서 보기로 했어?",
    reactions: ["위에 다 있잖아 ㅋㅋ", "스크롤 좀 올려 봐", "세 번째 설명한다..."],
    best: "notice",
    worst: "debater",
  },
};

// ===== 테스트방 친구들 (질문하고 반응해 주는 역할) =====
const FRIENDS = [
  { name: "하람", color: "#ffc9a8", face: { shape: "mochi", eyes: "dot", mouth: "smile" } },
  { name: "도윤", color: "#bfe3ff", face: { shape: "box", eyes: "dot", mouth: "small" } },
  { name: "서아", color: "#f2d0ff", face: { shape: "bean", eyes: "happy", mouth: "smile" } },
];

// ===== 질문 16개 (4개씩 한 묶음) =====
// 한 묶음의 질문 4개(보기 16개)에 16명의 캐릭터가 정확히 한 번씩 들어 있다.
// 그래서 8개, 12개, 16개 중 몇 개를 고르든 모든 캐릭터가 공평하게 나올 수 있다.
// 질문을 고치거나 추가할 때도 이 규칙을 꼭 지킬 것.
const QUESTION_SETS = [
  [
    { q: "단톡방 알림이 300개 쌓여 있다. 나는?", a: [
      ["쭉 훑어보고 조용히 나간다", "lurker"],
      ["일단 이모티콘 하나 던지고 본다", "emoji"],
      ["웃긴 부분만 골라서 캡처해 둔다", "capture"],
      ["'그래서 무슨 얘기였어?' 하고 물어본다", "asker"],
    ] },
    { q: "친구가 웃긴 짤을 올렸다.", a: [
      ["ㅋㅋㅋㅋㅋㅋㅋㅋ 미쳤다", "reactor"],
      ["'이거 원본 있음' 하고 링크를 올린다", "linker"],
      ["사흘 뒤에 보고 'ㅋㅋㅋ' 단다", "zombie"],
      ["사진첩에서 비슷한 짤 10장을 꺼내 온다", "photo"],
    ] },
    { q: "모임 날짜를 정해야 한다.", a: [
      ["투표부터 만든다", "notice"],
      ["날짜별 장단점을 장문으로 정리해서 설득한다", "debater"],
      ["'ㄱㄱ' 칼같이 1등으로 투표한다", "speedy"],
      ["'나 토요일 됨' 보내고 바로 '*안 됨' 정정한다", "typo"],
    ] },
    { q: "단톡방에 어색한 정적이 흐른다.", a: [
      ["분위기 살리려고 커피 기프티콘을 뿌린다", "gift"],
      ["'다들 잘 지내...?' 감성 한 줄을 남긴다", "poet"],
      ["'심심한데 게임 한 판 할 사람?' 모집한다", "gamer"],
      ["'나 오늘 점심 뭐 먹었는지 알아?' 썰을 푼다", "tmi"],
    ] },
  ],
  [
    { q: "새벽 2시, 잠이 안 온다.", a: [
      ["단톡방에 '다들 자...?'", "poet"],
      ["'깨어 있는 사람 한 판 ㄱ?' 모집한다", "gamer"],
      ["예전 단톡 캡처를 보면서 혼자 웃는다", "capture"],
      ["'나 방금 라면 끓임' 실시간 중계를 시작한다", "tmi"],
    ] },
    { q: "오늘은 친구 생일이다.", a: [
      ["'축하해!!!!! ㅋㅋㅋ 🎉🎉🎉' 리액션 폭발", "reactor"],
      ["다음 주에 '헐 생일 지났었네 ㅊㅋ'", "zombie"],
      ["생일 기프티콘을 제일 먼저 보낸다", "gift"],
      ["친구랑 같이 찍은 사진을 잔뜩 올린다", "photo"],
    ] },
    { q: "친구가 단톡방에서 고민 상담을 시작했다.", a: [
      ["원인과 해결책을 번호 매겨 장문으로 분석한다", "debater"],
      ["'잠깐, 그래서 걔가 뭐라고 했다고?' 다시 묻는다", "asker"],
      ["도움 될 만한 글을 찾아 링크를 보낸다", "linker"],
      ["다 읽고 개인톡으로 따로 연락한다", "lurker"],
    ] },
    { q: "단톡방 이름을 바꾼다면?", a: [
      ["이모티콘으로만 된 이름", "emoji"],
      ["'여행 준비방 (공지 필독)'", "notice"],
      ["새 이름에 오타를 내서 한 번 더 바꾼다", "typo"],
      ["바뀌자마자 '오 좋다' 제일 먼저 반응한다", "speedy"],
    ] },
  ],
  [
    { q: "다들 모임 사진을 올리고 있다.", a: [
      ["사진만 저장하고 말은 없다", "lurker"],
      ["내가 찍은 사진 50장을 추가로 올린다", "photo"],
      ["모든 사진에 'ㅋㅋㅋ 이거 뭐야'", "reactor"],
      ["웃긴 표정만 확대 캡처해서 박제한다", "capture"],
    ] },
    { q: "내가 제일 자주 보내는 메시지는?", a: [
      ["'이거 봐봐' + 링크", "linker"],
      ["'*' (방금 보낸 말 오타 정정)", "typo"],
      ["'근데 그거 언제라고?'", "asker"],
      ["'오늘 하늘 예쁘다...'", "poet"],
    ] },
    { q: "내 단톡방 알림 설정은?", a: [
      ["전부 꺼 둠. 생각나면 가끔 들어간다", "zombie"],
      ["켜 둠. 진동이 오면 바로 확인한다", "speedy"],
      ["알림이 오든 말든 내 하루 일과부터 올린다", "tmi"],
      ["알림이 올 때마다 보낼 이모티콘을 고른다", "emoji"],
    ] },
    { q: "약속 당일, 누가 늦는다고 한다.", a: [
      ["'기다리는 동안 게임 한 판 하고 있을게'", "gamer"],
      ["'지각이 반복되는 이유'를 장문으로 분석한다", "debater"],
      ["'늦은 벌금은 기프티콘으로' 딜을 건다", "gift"],
      ["바뀐 시간과 장소를 다시 공지한다", "notice"],
    ] },
  ],
  [
    { q: "단톡방에서 부먹 vs 찍먹 논쟁이 붙었다.", a: [
      ["관련 기사와 설문 결과 링크로 참전한다", "linker"],
      ["양쪽 의견을 정리해서 투표를 올린다", "notice"],
      ["팝콘 들고 구경만 한다", "lurker"],
      ["이모티콘으로 한쪽 편을 든다", "emoji"],
    ] },
    { q: "친구가 '나 합격했어!!'라고 올렸다.", a: [
      ["0.5초 만에 '축하해!!!'", "speedy"],
      ["'축하 기념 오늘 밤 한 판 쏜다'", "gamer"],
      ["'네가 얼마나 노력했는지 알아...' 장문", "poet"],
      ["'측하해!!' 보내고 '*축하해' 정정한다", "typo"],
    ] },
    { q: "단톡방에서의 나를 한 단어로 표현하면?", a: [
      ["사진사", "photo"],
      ["토론 대표", "debater"],
      ["라디오 DJ", "tmi"],
      ["산타", "gift"],
    ] },
    { q: "오랜만에 단톡방을 열었더니 내 이름이 나오고 있다.", a: [
      ["'잠깐, 그 대화 캡처해 둠' 증거부터 꺼낸다", "capture"],
      ["'무슨 얘기였는데? 처음부터 다시 말해 줘'", "asker"],
      ["'ㅋㅋㅋㅋ 뭐야 뭔데'", "reactor"],
      ["'나 살아 있음' 하고 부활한다", "zombie"],
    ] },
  ],
];

// 고를 수 있는 질문 수 (4의 배수, 16 이하)
const QUESTION_COUNTS = [
  { n: 8, label: "가볍게", time: "1분" },
  { n: 12, label: "기본", time: "2분" },
  { n: 16, label: "정밀하게", time: "3분" },
];
