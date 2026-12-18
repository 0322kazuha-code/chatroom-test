// 단톡방 캐릭터 테스트 - 내용 파일
// 글자를 고치고 싶으면 이 파일만 고치면 된다.

// ===== 캐릭터 8종 =====
// color: 캐릭터 몸 색, face: 얼굴 그림 설정 (app.js의 avatarSvg가 그림)
//   shape: mochi | bean | drop | box | ghost
//   eyes : dot | side | happy | sparkle | dreamy | glasses | zombie | wide
//   mouth: smile | flat | grin | o | wavy | cat | small
//   extra: 소품 (phone, heart, moon, clipboard, flame, link, bandage, bolt)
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
};

// ===== 테스트방 친구들 (질문하고 반응해 주는 역할) =====
const FRIENDS = [
  { name: "하람", color: "#ffc9a8", face: { shape: "mochi", eyes: "dot", mouth: "smile" } },
  { name: "도윤", color: "#bfe3ff", face: { shape: "box", eyes: "dot", mouth: "small" } },
  { name: "서아", color: "#f2d0ff", face: { shape: "bean", eyes: "happy", mouth: "smile" } },
];

// ===== 질문 16개 (2개씩 한 쌍) =====
// 한 쌍의 질문 2개가 8개 캐릭터를 한 번씩 모두 담고 있다.
// 그래서 8개, 12개, 16개 중 몇 개를 고르든 모든 캐릭터가 공평하게 나올 수 있다.
// 질문을 추가할 때도 이 규칙을 지킬 것.
const QUESTION_PAIRS = [
  [
    { q: "단톡방 알림이 300개 쌓여 있다. 나는?", a: [
      ["쭉 훑어보고 조용히 나간다", "lurker"],
      ["일단 이모티콘 하나 던지고 본다", "emoji"],
      ["맨 위로 올라가 하나하나 정독하며 감상에 젖는다", "poet"],
      ["중요한 것만 골라 '요약:' 해서 올린다", "notice"],
    ] },
    { q: "친구가 웃긴 짤을 올렸다.", a: [
      ["ㅋㅋㅋㅋㅋㅋㅋㅋ 미쳤다", "reactor"],
      ["'이거 원본 있음' 하고 링크를 올린다", "linker"],
      ["사흘 뒤에 보고 'ㅋㅋㅋ' 단다", "zombie"],
      ["올라오자마자 1초 만에 반응한다", "speedy"],
    ] },
  ],
  [
    { q: "모임 날짜를 정해야 한다.", a: [
      ["투표부터 만든다", "notice"],
      ["'난 다 괜찮아~' 하고 결과를 기다린다", "lurker"],
      ["'ㄱㄱ' 칼같이 1등으로 투표한다", "speedy"],
      ["투표가 끝난 다음 날 '나 그날 안 됨'", "zombie"],
    ] },
    { q: "단톡방에 어색한 정적이 흐른다.", a: [
      ["귀여운 이모티콘으로 분위기를 깬다", "emoji"],
      ["'다들 잘 지내...?' 감성 한 줄을 남긴다", "poet"],
      ["재밌는 기사나 영상을 투척한다", "linker"],
      ["누가 뭐라도 하면 바로 리액션할 준비 중", "reactor"],
    ] },
  ],
  [
    { q: "새벽 2시, 잠이 안 온다.", a: [
      ["단톡방에 '다들 자...?'", "poet"],
      ["보던 웃긴 영상을 단톡방에 공유한다", "linker"],
      ["단톡방을 읽기만 하고 폰을 끈다", "lurker"],
      ["누가 말하면 바로 답해 줄 수 있게 대기한다", "speedy"],
    ] },
    { q: "오늘은 친구 생일이다.", a: [
      ["축하 이모티콘을 연속으로 다섯 개", "emoji"],
      ["'축하해!!!!! ㅋㅋㅋ 🎉🎉🎉' 리액션 폭발", "reactor"],
      ["선물 같이 사자고 금액과 계좌를 정리한다", "notice"],
      ["다음 주에 '헐 생일 지났었네 ㅊㅋ'", "zombie"],
    ] },
  ],
  [
    { q: "친구가 단톡방에서 고민 상담을 시작했다.", a: [
      ["진심 어린 장문으로 위로한다", "poet"],
      ["'헐 진짜?? 대박 어떡해' 맞장구친다", "reactor"],
      ["도움 될 만한 글을 찾아 링크를 보낸다", "linker"],
      ["다 읽고 개인톡으로 따로 연락한다", "lurker"],
    ] },
    { q: "단톡방 이름을 바꾼다면?", a: [
      ["이모티콘으로만 된 이름", "emoji"],
      ["'여행 준비방 (공지 필독)'", "notice"],
      ["이름이 바뀐 걸 한 달 뒤에 안다", "zombie"],
      ["바뀌자마자 '오 좋다' 제일 먼저 반응한다", "speedy"],
    ] },
  ],
  [
    { q: "다들 모임 사진을 올리고 있다.", a: [
      ["사진만 저장하고 말은 없다", "lurker"],
      ["사진마다 이모티콘으로 반응한다", "emoji"],
      ["모든 사진에 'ㅋㅋㅋ 이거 뭐야'", "reactor"],
      ["사진을 앨범으로 정리해서 공유한다", "notice"],
    ] },
    { q: "내가 제일 자주 보내는 메시지는?", a: [
      ["'이거 봐봐' + 링크", "linker"],
      ["'ㅇㅇ' 'ㄱㄱ' 'ㅇㅋ'", "speedy"],
      ["'오랜만~ 다들 뭐 해?'", "zombie"],
      ["'오늘 하늘 예쁘다...'", "poet"],
    ] },
  ],
  [
    { q: "내 단톡방 알림 설정은?", a: [
      ["전부 꺼 둠. 생각나면 가끔 들어간다", "zombie"],
      ["켜 둠. 진동이 오면 바로 확인한다", "speedy"],
      ["켜 두지만 바로 안 보고 몰아서 읽는다", "lurker"],
      ["알림이 올 때마다 보낼 이모티콘을 고른다", "emoji"],
    ] },
    { q: "약속 당일, 누가 늦는다고 한다.", a: [
      ["'ㅋㅋㅋㅋ 역시 너답다'", "reactor"],
      ["'지금 어디야? 위치 링크 보내 봐'", "linker"],
      ["'괜찮아, 기다리는 시간도 좋아...'", "poet"],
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
      ["'미쳤다 ㅋㅋㅋㅋ 대박 대박'", "reactor"],
      ["'네가 얼마나 노력했는지 알아...' 장문", "poet"],
      ["일주일 뒤 '헐 합격했다며? 축하해'", "zombie"],
    ] },
  ],
  [
    { q: "단톡방에서의 나를 한 단어로 표현하면?", a: [
      ["관객", "lurker"],
      ["비서", "notice"],
      ["시인", "poet"],
      ["기자", "linker"],
    ] },
    { q: "오랜만에 단톡방을 열었더니 내 이름이 나오고 있다.", a: [
      ["'??? 나 왜' 하고 바로 등장한다", "speedy"],
      ["일단 이모티콘으로 상황을 넘긴다", "emoji"],
      ["'ㅋㅋㅋㅋ 뭐야 뭔데'", "reactor"],
      ["'나 살아 있음' 하고 부활한다", "zombie"],
    ] },
  ],
];

// 고를 수 있는 질문 수 (짝수여야 한다)
const QUESTION_COUNTS = [
  { n: 8, label: "가볍게", time: "1분" },
  { n: 12, label: "기본", time: "2분" },
  { n: 16, label: "정밀하게", time: "3분" },
];
