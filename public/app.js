// 단톡방 캐릭터 테스트 - 동작 파일
// 내용(질문, 캐릭터, 친구)은 data.js 에 있다.

(function () {
  const $ = (id) => document.getElementById(id);
  const screens = ["intro", "quiz", "result", "all"];
  const TYPE_KEYS = Object.keys(TYPES);
  const INK = "#1d1b2f";

  // ===== 캐릭터 그리기 (SVG) =====
  // 말랑한 찹쌀떡 몸 + 발 + 입체 그림자 + 반짝이는 눈 + 캐릭터별 소품
  let avatarSeq = 0;
  function avatarSvg(face, color, size, extraClass) {
    const id = "av" + (++avatarSeq);
    const S = ' stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
    const S2 = ' stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
    const bodies = {
      mochi: "M60 32c26 0 40 18 40 40 0 20-14 32-40 32S20 92 20 72c0-22 14-40 40-40z",
      bean: "M60 26c22 0 34 18 34 42 0 22-12 36-34 36S26 90 26 68c0-24 12-42 34-42z",
      drop: "M60 20c12 16 38 32 38 52 0 20-16 32-38 32S22 92 22 72c0-20 26-36 38-52z",
      box: "M38 32h44q18 0 18 18v34q0 18-18 18H38q-18 0-18-18V50q0-18 18-18z",
      ghost: "M22 70C22 46 38 30 60 30S98 46 98 70V102L90.4 96 82.8 102 75.2 96 67.6 102 60 96 52.4 102 44.8 96 37.2 102 29.6 96 22 102Z",
    };
    const body = bodies[face.shape] || bodies.mochi;
    const hand = (cx, cy) => '<circle cx="' + cx + '" cy="' + cy + '" r="5.5" fill="' + color + '"' + S + "/>";
    const star = (x, y, r, fill) =>
      '<path d="M' + x + " " + (y - r) + "l" + r * 0.35 + " " + r * 0.65 + " " + r * 0.65 + " " + r * 0.35 + "-" + r * 0.65 + " " + r * 0.35 +
      "-" + r * 0.35 + " " + r * 0.65 + "-" + r * 0.35 + "-" + r * 0.65 + "-" + r * 0.65 + "-" + r * 0.35 + " " + r * 0.65 + "-" + r * 0.35 + 'z" fill="' + fill + '"' + S2 + "/>";

    // 눈 (왼쪽 48, 오른쪽 72, 높이 68)
    const eyeDot = (cx) => '<ellipse cx="' + cx + '" cy="68" rx="4.6" ry="5.6" fill="' + INK + '"/>' +
      '<circle cx="' + (cx + 1.6) + '" cy="65.8" r="1.7" fill="#fff"/>';
    const eyes = {
      dot: eyeDot(48) + eyeDot(72),
      side: '<ellipse cx="50" cy="69" rx="4.6" ry="5.6" fill="' + INK + '"/><ellipse cx="74" cy="69" rx="4.6" ry="5.6" fill="' + INK + '"/>' +
            '<path d="M42 68V60h14v8zM66 68V60h14v8z" fill="' + color + '"/>' +
            '<path d="M42.5 67.5h12M66.5 67.5h12"' + S + "/>",
      happy: '<path d="M42 70q6-8 12 0M66 70q6-8 12 0" fill="none"' + S + "/>",
      sparkle: '<ellipse cx="48" cy="68" rx="4.8" ry="5.8" fill="' + INK + '"/><ellipse cx="72" cy="68" rx="4.8" ry="5.8" fill="' + INK + '"/>' +
               '<path d="M49.5 63l.9 1.8 1.8.9-1.8.9-.9 1.8-.9-1.8-1.8-.9 1.8-.9zM73.5 63l.9 1.8 1.8.9-1.8.9-.9 1.8-.9-1.8-1.8-.9 1.8-.9z" fill="#fff"/>' +
               '<circle cx="46.3" cy="70.5" r="1" fill="#fff"/><circle cx="70.3" cy="70.5" r="1" fill="#fff"/>',
      dreamy: '<path d="M42 66q6 6 12 0M66 66q6 6 12 0" fill="none"' + S + '/><path d="M42 66l-3.5-2.5M78 66l3.5-2.5"' + S2 + "/>",
      glasses: eyeDot(48) + eyeDot(72) +
               '<circle cx="48" cy="68" r="9.5" fill="#fff" fill-opacity=".3"' + S2 + '/><circle cx="72" cy="68" r="9.5" fill="#fff" fill-opacity=".3"' + S2 + "/>" +
               '<path d="M57.5 68h5M38.5 66l-6-3M81.5 66l6-3" fill="none"' + S2 + "/>",
      zombie: '<path d="M43.5 63.5l9 9M52.5 63.5l-9 9"' + S + "/>" +
              '<circle cx="72" cy="68" r="6.5" fill="#fff"' + S2 + '/><circle cx="73.5" cy="69.5" r="2.3" fill="' + INK + '"/>',
      wide: '<circle cx="48" cy="67" r="7.5" fill="#fff"' + S2 + '/><circle cx="72" cy="67" r="7.5" fill="#fff"' + S2 + "/>" +
            '<circle cx="49" cy="67.5" r="3.9" fill="' + INK + '"/><circle cx="73" cy="67.5" r="3.9" fill="' + INK + '"/>' +
            '<circle cx="50.4" cy="66" r="1.3" fill="#fff"/><circle cx="74.4" cy="66" r="1.3" fill="#fff"/>' +
            '<path d="M90 46q4.5 6.5 0 10q-4.5-3.5 0-10z" fill="#9fd8ff"' + S2 + "/>",
      wink: '<path d="M42 70q6-8 12 0" fill="none"' + S + "/>" + eyeDot(72),
      brow: eyeDot(48) + eyeDot(72) + '<path d="M41 57.5l12 3.5M79 57.5l-12 3.5" fill="none"' + S + "/>",
    };
    const mouths = {
      smile: '<path d="M55 79q5 5 10 0" fill="none"' + S + "/>",
      flat: '<path d="M55 81h10" fill="none"' + S + "/>",
      grin: '<path d="M52 77h16q0 11-8 11t-8-11z" fill="#ff6b6b"' + S2 + "/>",
      o: '<ellipse cx="60" cy="81" rx="3" ry="3.6" fill="' + INK + '"/>',
      wavy: '<path d="M52 81q2-3 4 0t4 0 4 0 4 0" fill="none"' + S2 + "/>",
      cat: '<path d="M54 79q3 4 6 0q3 4 6 0" fill="none"' + S + "/>",
      small: '<path d="M57 80q3 2.5 6 0" fill="none"' + S + "/>",
    };

    // 소품: [몸 뒤에 그릴 것, 몸 앞에 그릴 것]
    const extras = {
      phone: ["", '<rect x="50" y="85" width="20" height="25" rx="4" fill="' + INK + '"/>' +
        '<rect x="53" y="89" width="14" height="15" rx="2" fill="#bfe7ff"/>' + hand(49, 99) + hand(71, 99)],
      heart: ["", '<path d="M89 31l-5 8 10-6" fill="#fff"' + S2 + "/>" +
        '<rect x="82" y="10" width="28" height="22" rx="9" fill="#fff"' + S2 + "/>" +
        '<path d="M96 27c-6-4-8-7-8-10a4 4 0 0 1 8-1a4 4 0 0 1 8 1c0 3-2 6-8 10z" fill="#ff5a7a"/>' +
        star(18, 30, 6, "#ffd84a")],
      moon: ["", '<path d="M92 6a14 14 0 1 0 12 22a11 11 0 1 1-12-22z" fill="#ffe28a"' + S2 + "/>" +
        star(22, 26, 5, "#ffe28a") + star(106, 50, 4, "#ffe28a")],
      clipboard: ['<path d="M60 31v-6"' + S2 + "/>", '<circle cx="60" cy="22" r="5.5" fill="#ff5a36"' + S2 + "/>" +
        '<rect x="45" y="84" width="30" height="24" rx="3" fill="#fff"' + S2 + "/>" +
        '<rect x="54" y="81" width="12" height="6" rx="2" fill="' + INK + '"/>' +
        '<path d="M50 94h20M50 100h13" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
        hand(45, 97) + hand(75, 97)],
      flame: ['<path d="M60 8c8 6 12 12 8 19 4-1 6-4 6-7 5 6 3 14-14 15-14-1-16-10-9-16 0 3 2 6 4 7-2-7 2-12 5-18z" fill="#ff5a36"' + S2 + "/>",
        '<path d="M26 40l4 8 3-8" fill="#fff"' + S2 + "/>" +
        '<rect x="3" y="22" width="34" height="20" rx="9" fill="#fff"' + S2 + "/>" +
        '<text x="20" y="36.5" text-anchor="middle" font-size="12" font-weight="700" fill="' + INK + '" font-family="sans-serif">ㅋㅋ</text>'],
      link: ["", '<g transform="rotate(-35 96 22)" fill="#fff"' + S + '><rect x="80" y="17" width="19" height="10" rx="5"/>' +
        '<rect x="92" y="17" width="19" height="10" rx="5" fill="none"/></g>' +
        '<path d="M14 40l6 3M12 50h7" fill="none"' + S2 + "/>"],
      bandage: ["", '<g transform="rotate(28 78 42)"><rect x="68" y="38" width="21" height="8" rx="3" fill="#ffd9b8"' + S2 + "/>" +
        '<circle cx="75.5" cy="42" r="1" fill="' + INK + '"/><circle cx="81.5" cy="42" r="1" fill="' + INK + '"/></g>' +
        '<text x="100" y="30" font-size="13" font-weight="700" fill="' + INK + '" font-family="sans-serif">z</text>' +
        '<text x="108" y="20" font-size="9" font-weight="700" fill="' + INK + '" font-family="sans-serif">z</text>'],
      bolt: ["", '<path d="M98 3l-12 18h8l-6 15 16-20h-8l6-13z" fill="#ffd84a"' + S2 + "/>" +
        '<path d="M5 62h12M1 74h15M7 86h10" fill="none"' + S + "/>"],
      camera: ["", '<rect x="49" y="80" width="9" height="6" rx="1.5" fill="#3b3a55"' + S2 + "/>" +
        '<rect x="43" y="84" width="34" height="22" rx="4" fill="#3b3a55"' + S2 + "/>" +
        '<circle cx="60" cy="95" r="7" fill="#bfe7ff"' + S2 + '/><circle cx="62" cy="93" r="2" fill="#fff"/>' +
        '<circle cx="71" cy="88.5" r="1.6" fill="#ffd84a"/>' + hand(43, 97) + hand(77, 97) +
        star(96, 30, 7, "#fff") + star(20, 40, 4, "#fff")],
      bulb: ["", '<path d="M80 6l-3-3M104 6l3-3M76 16h-4M108 16h4" fill="none"' + S2 + "/>" +
        '<path d="M92 4a11 11 0 0 0-6.5 20v5h13v-5A11 11 0 0 0 92 4z" fill="#ffe28a"' + S2 + "/>" +
        '<path d="M87 33h10" fill="none"' + S2 + "/>"],
      mic: ["", '<path d="M98 64q5 5 0 10M104 59q9 10 0 20" fill="none"' + S2 + "/>" +
        '<g transform="rotate(-25 82 92)"><rect x="78.5" y="82" width="7" height="22" rx="3" fill="#3b3a55"' + S2 + "/></g>" +
        '<circle cx="78" cy="78" r="8.5" fill="#c3ccd9"' + S2 + "/>" +
        '<path d="M73 76h10M73 80h10" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>' +
        hand(86, 96)],
      gift: ["", '<rect x="44" y="87" width="32" height="20" rx="3" fill="#ff5a7a"' + S2 + "/>" +
        '<path d="M60 88v19" stroke="#ffd84a" stroke-width="5"/>' +
        '<rect x="42" y="81" width="36" height="8" rx="2" fill="#ff5a7a"' + S2 + "/>" +
        '<path d="M60 81v8" stroke="#ffd84a" stroke-width="5"/>' +
        '<path d="M60 81c-4-9-15-7-10 0zM60 81c4-9 15-7 10 0z" fill="#ffd84a"' + S2 + "/>" +
        hand(44, 97) + hand(76, 97)],
      pencil: ["", '<g transform="rotate(32 88 86)"><rect x="83" y="66" width="10" height="30" rx="2" fill="#ffd84a"' + S2 + "/>" +
        '<path d="M83 96l5 9 5-9z" fill="#ffd9b8"' + S2 + "/>" +
        '<rect x="83" y="62" width="10" height="6" rx="2" fill="#ff8fa3"' + S2 + "/></g>" +
        hand(80, 94) +
        '<text x="12" y="44" font-size="26" font-weight="900" fill="#ff5a36" font-family="sans-serif">*</text>'],
      magnifier: ["", '<path d="M99 80l11 11" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="91" cy="72" r="11" fill="#dff3ff" fill-opacity=".85"' + S + "/>" +
        '<path d="M86 67q3-3 7-2" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' +
        hand(84, 86)],
      gamepad: ["", '<path d="M44 89q0-6 8-6h16q8 0 8 6l3 13q1 6-5 6-4 0-7-5H55q-3 5-7 5-6 0-5-6z" fill="#3b3a55"' + S2 + "/>" +
        '<path d="M50 93h7M53.5 89.5v7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="67" cy="91" r="2" fill="#ff5a36"/><circle cx="71.5" cy="95" r="2" fill="#7ee0a8"/>' +
        hand(43, 99) + hand(77, 99) +
        '<path d="M14 34l4 4M10 46h6M104 34l-4 4M110 46h-6" fill="none"' + S2 + "/>"],
      question: ["", '<text x="88" y="32" font-size="32" font-weight="900" fill="#ff5a36" stroke="' + INK +
        '" stroke-width="1.6" font-family="sans-serif">?</text>' +
        '<text x="14" y="46" font-size="18" font-weight="900" fill="#ff5a36" stroke="' + INK +
        '" stroke-width="1.2" font-family="sans-serif">?</text>'],
    };
    const ex = extras[face.extra] || ["", ""];
    const feet = face.shape === "ghost" ? "" :
      '<ellipse cx="46" cy="104" rx="9" ry="5.5" fill="' + color + '"' + S + "/>" +
      '<ellipse cx="74" cy="104" rx="9" ry="5.5" fill="' + color + '"' + S + "/>";

    return (
      '<svg class="avatar ' + (extraClass || "") + '" width="' + size + '" height="' + size +
      '" viewBox="0 0 120 120" aria-hidden="true">' +
        '<defs><clipPath id="' + id + '"><path d="' + body + '"/></clipPath></defs>' +
        '<ellipse cx="60" cy="111" rx="32" ry="5" fill="' + INK + '" opacity=".13"/>' +
        ex[0] + feet +
        '<path d="' + body + '" fill="' + color + '"/>' +
        '<g clip-path="url(#' + id + ')">' +
          '<ellipse cx="60" cy="118" rx="62" ry="30" fill="' + INK + '" opacity=".11"/>' +
          '<ellipse cx="41" cy="47" rx="11" ry="6" transform="rotate(-28 41 47)" fill="#fff" opacity=".6"/>' +
        "</g>" +
        '<path d="' + body + '" fill="none"' + S + "/>" +
        '<ellipse cx="38" cy="77" rx="5.5" ry="3" fill="#ff8fa3" opacity=".6"/>' +
        '<ellipse cx="82" cy="77" rx="5.5" ry="3" fill="#ff8fa3" opacity=".6"/>' +
        (eyes[face.eyes] || eyes.dot) + (mouths[face.mouth] || mouths.smile) + ex[1] +
      "</svg>"
    );
  }
  const typeAvatar = (k, size, cls) => avatarSvg(TYPES[k].face, TYPES[k].color, size, cls);
  const friendAvatar = (i, size) => avatarSvg(FRIENDS[i].face, FRIENDS[i].color, size);

  // ===== 도움 함수 =====
  function show(id) {
    screens.forEach((s) => $(s).classList.toggle("hidden", s !== id));
    window.scrollTo(0, 0);
  }
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  function nowTime() {
    const d = new Date();
    const h = d.getHours();
    return (h < 12 ? "오전 " : "오후 ") + (h % 12 || 12) + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  // ===== 첫 화면 =====
  $("intro-crowd").innerHTML = TYPE_KEYS.map((k, i) =>
    '<span style="--i:' + i + '">' + typeAvatar(k, 50) + "</span>").join("");

  let chosenCount = 12;
  QUESTION_COUNTS.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "radio");
    b.innerHTML = "<strong>" + c.n + "</strong><span>" + c.label + "<br>" + c.time + "</span>";
    b.addEventListener("click", () => {
      chosenCount = c.n;
      [...$("count-buttons").children].forEach((x) => x.setAttribute("aria-checked", String(x === b)));
    });
    b.setAttribute("aria-checked", String(c.n === chosenCount));
    $("count-buttons").appendChild(b);
  });
  $("enter-btn").addEventListener("click", () => startQuiz(chosenCount));

  // ===== 단톡방 진행 =====
  let questions = [];   // 이번에 풀 질문
  let answers = [];     // 고른 캐릭터 키
  let log = [];         // 채팅 기록 (이전 버튼으로 되돌릴 때 다시 그림)
  let qStart = [];      // 각 질문이 시작된 채팅 기록 위치
  let token = 0;        // 진행 중인 애니메이션을 취소하기 위한 번호
  let lastResultKey = null;

  function startQuiz(n) {
    // 질문 묶음을 무작위로 n/4개 골라서 섞는다 (묶음마다 16명의 캐릭터가 한 번씩 들어 있음)
    const sets = shuffle(QUESTION_SETS).slice(0, n / 4);
    questions = [];
    sets.forEach((set) => shuffle(set).forEach((q) => questions.push({ q: q.q, a: shuffle(q.a) })));
    answers = [];
    log = [];
    qStart = [];
    $("chat-body").innerHTML = "";
    show("quiz");
    addMsg({ kind: "system", text: "'나'님이 들어왔습니다." });
    addMsg({ kind: "friend", f: 0, text: "왔다 ㅋㅋ 질문 " + n + "개만 할게. 솔직하게 답해라" });
    ask(0, 700);
  }

  function msgEl(m) {
    const row = document.createElement("div");
    if (m.kind === "system") {
      row.className = "msg-system";
      row.textContent = m.text;
    } else if (m.kind === "friend") {
      row.className = "msg msg-friend";
      row.innerHTML = '<div class="msg-ava">' + friendAvatar(m.f, 46) + "</div>" +
        '<div class="msg-col"><span class="msg-name">' + esc(FRIENDS[m.f].name) + "</span>" +
        '<div class="msg-line"><div class="bubble' + (m.question ? " bubble-q" : "") + '">' + esc(m.text) + "</div>" +
        '<span class="msg-time">' + m.time + "</span></div></div>";
    } else {
      row.className = "msg msg-me";
      row.innerHTML = '<div class="msg-line"><span class="msg-meta"><b class="read">1</b>' + m.time + "</span>" +
        '<div class="bubble">' + esc(m.text) + "</div></div>";
    }
    return row;
  }

  function addMsg(m, quiet) {
    m.time = m.time || nowTime();
    log.push(m);
    const el = msgEl(m);
    if (quiet) el.classList.add("no-anim");
    $("chat-body").appendChild(el);
    scrollChat();
    return el;
  }

  function scrollChat() {
    const body = $("chat-body");
    body.scrollTop = body.scrollHeight;
  }
  // 답장 칸이 열리고 닫히면서 대화 영역 크기가 바뀌면, 항상 맨 아래(최신 질문)가 보이게 한다
  if (window.ResizeObserver) new ResizeObserver(scrollChat).observe($("chat-body"));

  function typing(f) {
    const row = document.createElement("div");
    row.className = "msg msg-friend";
    row.innerHTML = '<div class="msg-ava">' + friendAvatar(f, 46) + "</div>" +
      '<div class="msg-col"><span class="msg-name">' + esc(FRIENDS[f].name) + "</span>" +
      '<div class="bubble typing"><i></i><i></i><i></i></div></div>';
    $("chat-body").appendChild(row);
    scrollChat();
    return row;
  }

  function setTray(options) {
    const box = $("answers");
    box.innerHTML = "";
    $("tray").classList.toggle("open", !!options);
    if (!options) { scrollChat(); return; }
    options.forEach(([text, type], k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      b.style.animationDelay = (0.05 * k) + "s";
      b.addEventListener("click", () => choose(type, text));
      box.appendChild(b);
    });
    // 답장 칸이 커져서 대화 영역이 줄어든 직후 바로 맨 아래로 (다음 화면 그리기를 기다리지 않음)
    scrollChat();
    requestAnimationFrame(scrollChat);
  }

  function updateProgress() {
    const i = answers.length, total = questions.length;
    $("progress-text").textContent = Math.min(i + 1, total) + "/" + total;
    $("progress-bar").style.width = (i / total * 100) + "%";
    $("back-btn").disabled = i === 0;
  }

  async function ask(i, delay) {
    const my = ++token;
    setTray(null);
    updateProgress();
    qStart[i] = log.length;
    const f = i % FRIENDS.length;
    await sleep(delay || 200);
    if (my !== token) return;
    const t = typing(f);
    await sleep(650);
    t.remove();
    if (my !== token) return;
    addMsg({ kind: "friend", f, text: questions[i].q, question: true });
    setTray(questions[i].a);
  }

  async function choose(type, text) {
    const my = ++token;
    setTray(null);
    answers.push(type);
    updateProgress();
    const el = addMsg({ kind: "me", text });
    setTimeout(() => { const r = el.querySelector(".read"); if (r) r.remove(); }, 600);

    // 친구가 반응 (가끔)
    if (Math.random() < 0.6) {
      const f = (answers.length + 1) % FRIENDS.length;
      await sleep(450);
      if (my !== token) return;
      const t = typing(f);
      await sleep(500);
      t.remove();
      if (my !== token) return;
      addMsg({ kind: "friend", f, text: pick(TYPES[type].reactions) });
    }

    if (answers.length < questions.length) ask(answers.length, 350);
    else finish(my);
  }

  // 이전 질문으로: 채팅 기록을 그 질문 직전까지 되돌리고 다시 묻는다
  $("back-btn").addEventListener("click", () => {
    if (!answers.length) return;
    token++;
    answers.pop();
    const i = answers.length;
    log.length = qStart[i];
    $("chat-body").innerHTML = "";
    const old = log;
    log = [];
    old.forEach((m) => addMsg(m, true));
    ask(i, 100);
  });

  // ===== 결과 계산 =====
  // 가장 많이 고른 캐릭터가 결과. 동점이면 더 나중에 고른 쪽이 이긴다.
  function computeScores() {
    const score = {}, lastPick = {};
    TYPE_KEYS.forEach((k) => { score[k] = 0; lastPick[k] = -1; });
    answers.forEach((t, i) => { score[t]++; lastPick[t] = i; });
    const ranking = TYPE_KEYS.slice().sort((a, b) => (score[b] - score[a]) || (lastPick[b] - lastPick[a]));
    return { score, ranking };
  }

  async function finish(my) {
    const { score, ranking } = computeScores();
    lastResultKey = ranking[0];
    $("progress-bar").style.width = "100%";
    await sleep(400);
    if (my !== token) return;
    const t = typing(1);
    await sleep(700);
    t.remove();
    if (my !== token) return;
    addMsg({ kind: "friend", f: 1, text: "ㅋㅋㅋ 결과 나왔다. 너 완전 이거임" });
    addMsg({ kind: "system", text: "결과를 불러오는 중..." });
    await sleep(1100);
    if (my !== token) return;
    renderResult(ranking[0], "mine");
    renderBars(score, ranking);
  }

  // ===== 결과 화면 =====
  function cardHtml(key, mode) {
    const t = TYPES[key];
    const best = TYPES[t.best], worst = TYPES[t.worst];
    const label = mode === "mine" ? "나의 단톡방 캐릭터" : mode === "friend" ? "친구의 단톡방 캐릭터" : "단톡방 캐릭터";
    const no = String(TYPE_KEYS.indexOf(key) + 1).padStart(2, "0");
    return (
      '<article class="rcard" style="--c:' + t.color + '">' +
        '<div class="rcard-head">' +
          '<span class="sticker">' + label + "</span>" +
          '<span class="rcard-no">No.' + no + "</span>" +
          typeAvatar(key, 180, "bounce") +
          "<h2>" + esc(t.name) + "</h2>" +
          '<p class="tagline">' + esc(t.tagline) + "</p>" +
        "</div>" +
        '<div class="rcard-body">' +
          "<h3>이런 특징이 있어요</h3>" +
          '<ol class="traits">' + t.traits.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ol>" +
          "<h3>단톡방에서 볼 수 있는 장면</h3>" +
          '<div class="mini-chat">' +
            '<div class="msg msg-friend no-anim"><div class="msg-ava">' + typeAvatar(key, 42) + "</div>" +
              '<div class="msg-col"><span class="msg-name">' + esc(t.name) + '</span><div class="bubble">' + esc(t.quote) + "</div></div></div>" +
            '<div class="msg msg-friend no-anim"><div class="msg-ava">' + friendAvatar(2, 42) + "</div>" +
              '<div class="msg-col"><span class="msg-name">' + esc(FRIENDS[2].name) + '</span><div class="bubble">' + esc(t.reactions[0]) + "</div></div></div>" +
          "</div>" +
          '<div class="match">' +
            '<div class="match-item"><small>꿀조합</small>' + typeAvatar(t.best, 70) + "<b>" + esc(best.name) + "</b></div>" +
            '<div class="match-item bad"><small>상극</small>' + typeAvatar(t.worst, 70) + "<b>" + esc(worst.name) + "</b></div>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  // mode: mine(내 결과) | friend(공유 링크로 들어옴) | view(도감에서 봄)
  function renderResult(key, mode) {
    $("result-card").innerHTML = cardHtml(key, mode);
    $("my-actions").classList.toggle("hidden", mode !== "mine");
    $("friend-actions").classList.toggle("hidden", mode === "mine");
    $("try-btn").textContent = mode === "friend" ? "나도 해 보기" : "테스트하러 가기";
    $("share-msg").textContent = "";
    show("result");
  }

  function renderBars(score, ranking) {
    const n = answers.length;
    // 16명 전부 보여 주면 길어서 상위 5명만
    $("score-bars").innerHTML = ranking.slice(0, 5).map((k) => {
      const t = TYPES[k];
      const pct = Math.round(score[k] / n * 100);
      return '<div class="bar-row">' + typeAvatar(k, 32) + "<span>" + esc(t.name) + "</span>" +
        '<div class="bar"><div style="width:' + pct + "%;background:" + t.color + '"></div></div>' +
        "<em>" + pct + "%</em></div>";
    }).join("");
  }

  // ===== 공유 =====
  $("share-btn").addEventListener("click", async () => {
    const t = TYPES[lastResultKey];
    const url = location.origin + location.pathname + "?r=" + lastResultKey;
    const text = "단톡방에서 나는 '" + t.name + "'래 ㅋㅋ 너는 뭐 나와?";
    try {
      if (navigator.share) {
        await navigator.share({ title: "단톡방 캐릭터 테스트", text: text, url: url });
      } else {
        await navigator.clipboard.writeText(text + "\n" + url);
        $("share-msg").textContent = "링크 복사 완료! 단톡방에 붙여 넣어 보세요";
      }
    } catch (err) {
      /* 공유 창을 닫은 경우 */
    }
  });

  $("retry-btn").addEventListener("click", () => show("intro"));
  $("try-btn").addEventListener("click", () => {
    history.replaceState(null, "", location.pathname);
    show("intro");
  });

  // ===== 도감 =====
  TYPE_KEYS.forEach((k, i) => {
    const t = TYPES[k];
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dex";
    b.style.setProperty("--c", t.color);
    b.innerHTML = '<span class="dex-no">No.' + String(i + 1).padStart(2, "0") + "</span>" +
      typeAvatar(k, 100) + "<b>" + esc(t.name) + "</b><small>" + esc(t.tagline) + "</small>";
    b.addEventListener("click", () => renderResult(k, "view"));
    $("all-grid").appendChild(b);
  });
  document.querySelectorAll("[data-show-all]").forEach((b) => b.addEventListener("click", () => show("all")));
  $("all-back").addEventListener("click", () => show("intro"));

  // ===== 공유 링크로 들어온 경우 (?r=캐릭터) =====
  const shared = new URLSearchParams(location.search).get("r");
  if (shared && Object.prototype.hasOwnProperty.call(TYPES, shared)) {
    renderResult(shared, "friend");
  }
})();
