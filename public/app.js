// 단톡방 캐릭터 테스트 - 동작 파일
// 내용(질문, 캐릭터, 친구)은 data.js 에 있다.

(function () {
  const $ = (id) => document.getElementById(id);
  const screens = ["intro", "quiz", "result"];
  const TYPE_KEYS = Object.keys(TYPES);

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
    const label = mode === "mine" ? "나의 단톡방 캐릭터" : "친구의 단톡방 캐릭터";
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

  // mode: mine(내 결과) | friend(공유 링크로 들어옴)
  function renderResult(key, mode) {
    $("result-card").innerHTML = cardHtml(key, mode);
    $("my-actions").classList.toggle("hidden", mode !== "mine");
    $("friend-actions").classList.toggle("hidden", mode === "mine");
    $("read-more").href = "/type/" + key + "/";
    $("read-more").textContent = TYPES[key].name + " 이야기 더 읽기 →";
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

  // ===== 공유 링크로 들어온 경우 (?r=캐릭터) =====
  const shared = new URLSearchParams(location.search).get("r");
  if (shared && Object.prototype.hasOwnProperty.call(TYPES, shared)) {
    renderResult(shared, "friend");
  }
})();
