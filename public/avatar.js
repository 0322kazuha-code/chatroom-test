// 캐릭터 그림. 테스트 화면과 소개 글 페이지가 함께 쓴다.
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
