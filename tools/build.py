"""public/data.js 와 tools/articles.py 로 유형 소개 페이지, 안내 페이지, sitemap.xml, robots.txt 를 만든다:
python tools/build.py"""
import json
import re
from html import escape as e
from pathlib import Path

from articles import ARTICLES

SITE = "https://chatroom-test-mr6t.netlify.app"
PUB = Path(__file__).resolve().parent.parent / "public"


def write(name, text):
    path = PUB / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8", newline="\n")


def types():
    """data.js 의 TYPES 를 읽는다."""
    js = re.search(r"const TYPES = (\{.*?\n\});", (PUB / "data.js").read_text(encoding="utf-8"), re.S).group(1)
    js = re.sub(r"([{,]\s*)([a-z]+):", r'\1"\2":', js)
    return json.loads(re.sub(r",(\s*[}\]])", r"\1", js))


def page(path, title, desc, body, avatars=True):
    index = (PUB / "index.html").read_text(encoding="utf-8")
    css, = re.findall(r"style\.css\?v=\d+", index)
    scripts = "".join(f'  <script src="/{s}"></script>\n' for s in re.findall(r"(?:avatar|data)\.js\?v=\d+", index)) if avatars else ""
    if avatars:
        scripts += "  <script>document.querySelectorAll(\"[data-avatar]\").forEach((el) => { const t = TYPES[el.dataset.avatar]; el.innerHTML = avatarSvg(t.face, t.color, el.dataset.size); });</script>\n"
    write(path + ("index.html" if path.endswith("/") else ""), f"""<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>{e(title)}</title>
  <meta name="description" content="{e(desc)}">
  <link rel="canonical" href="{SITE}/{path}">
  <meta property="og:title" content="{e(title)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="{SITE}/{path}">
  <meta property="og:image" content="{SITE}/og.png">
  <meta name="theme-color" content="#f4efe6">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Gowun+Dodum&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/{css}">
</head>
<body>
  <header class="site-head"><a class="logo" href="/">단톡방 캐릭터 테스트</a><nav><a href="/type/">캐릭터 도감</a><a href="/about.html">사이트 소개</a></nav></header>
{body}
{scripts}</body>
</html>
""")


def block(part):
    if isinstance(part, list):
        return "<ul>" + "".join(f"<li>{e(x)}</li>" for x in part) + "</ul>"
    return f"<p>{e(part)}</p>"


def article(key, T):
    t, a, keys = T[key], ARTICLES[key], list(T)
    i = keys.index(key)
    prev, nxt = keys[i - 1], keys[(i + 1) % len(keys)]
    sections = "\n".join(f"    <section><h2>{e(h)}</h2>{''.join(map(block, parts))}</section>" for h, parts in a["body"])
    match = "".join(
        f'<div class="pair{cls}"><a href="/type/{t[k]}/"><span data-avatar="{t[k]}" data-size="76"></span><b>{e(T[t[k]]["name"])}</b></a><p><strong>{label}</strong> {e(a[k])}</p></div>'
        for k, label, cls in (("best", "잘 맞는 친구", ""), ("worst", "부딪히기 쉬운 친구", " bad")))
    page(f"type/{key}/", f"{t['name']} 특징과 잘 지내는 법 - 단톡방 캐릭터", a["desc"], f"""  <main class="story" style="--c:{t['color']}">
    <div class="story-top">
      <span data-avatar="{key}" data-size="150"></span>
      <div><span class="rcard-no">No.{i + 1:02d}</span><h1>{e(t['name'])}</h1><p class="tagline">{e(t['tagline'])}</p></div>
    </div>
    <section class="known"><h2>이런 모습, 본 적 있죠?</h2>{block([x if x[-1] in '.!?' else x + '.' for x in t['traits']])}</section>
{sections}
    <section><h2>누구와 잘 맞을까요?</h2>{match}</section>
    <aside class="story-cta"><p>나는 단톡방에서 어떤 캐릭터일까요?</p><a class="btn btn-accent" href="/">테스트하러 가기</a></aside>
    <nav class="pager"><a href="/type/{prev}/">← {e(T[prev]['name'])}</a><a href="/type/{nxt}/">{e(T[nxt]['name'])} →</a></nav>
    <p class="foot">재미로 읽는 글이에요. 사람은 누구나 여러 모습을 조금씩 갖고 있어요.</p>
  </main>""")


def main():
    T = types()
    assert list(T) == list(ARTICLES), "data.js 와 articles.py 의 캐릭터가 다르다"
    for key in T:
        article(key, T)

    cards = "".join(f'<a class="dex" style="--c:{t["color"]}" href="/type/{k}/"><span class="dex-no">No.{i:02d}</span><span data-avatar="{k}" data-size="100"></span><b>{e(t["name"])}</b><small>{e(t["tagline"])}</small></a>'
                    for i, (k, t) in enumerate(T.items(), 1))
    page("type/", "단톡방 캐릭터 16명 도감 - 우리 방에는 누가 있을까?", "읽씹 장인부터 공지 요정까지, 단톡방에 꼭 있는 캐릭터 16명의 특징과 잘 지내는 법을 모았어요.", f"""  <main class="story">
    <h1>단톡방 캐릭터 도감</h1>
    <p>단톡방을 가만히 보면 사람마다 맡은 자리가 있어요. 약속을 정하는 사람, 웃어 주는 사람, 다 읽고도 말이 없는 사람. 캐릭터를 누르면 왜 그러는지, 어떻게 하면 서로 편해지는지 읽을 수 있어요.</p>
    <div class="all-grid">{cards}</div>
    <aside class="story-cta"><p>나는 어디에 있을까요?</p><a class="btn btn-accent" href="/">테스트하러 가기</a></aside>
  </main>""")

    page("about.html", "사이트 소개와 개인정보 안내 - 단톡방 캐릭터 테스트", "단톡방 캐릭터 테스트가 어떤 사이트인지, 결과는 어떻게 정해지는지, 어떤 정보가 오가는지 알려 드려요.", f"""  <main class="story">
    <h1>사이트 소개</h1>
    <section><h2>어떤 사이트인가요?</h2><p>단톡방에서 내가 어떤 사람인지 재미로 알아보는 테스트예요. 개인이 만들어 운영하고 있어요. 질문과 캐릭터, 소개 글은 이 사이트를 위해 새로 만들었어요.</p></section>
    <section><h2>결과는 어떻게 정해지나요?</h2><p>질문의 보기마다 캐릭터가 하나씩 연결돼 있고, 가장 많이 고른 캐릭터가 결과로 나와요. 같은 수로 골랐다면 더 나중에 고른 쪽이 나와요. 질문 수를 8개, 12개, 16개 중 무엇으로 골라도 캐릭터 16명이 같은 횟수로 나오게 만들었어요.</p><p>심리학 검사가 아니라 놀이예요. 실제 성격을 판단하는 데 쓰지 말아 주세요.</p></section>
    <section><h2>개인정보 안내</h2><ul><li>회원 가입이 없고 이름, 나이, 연락처를 묻지 않아요.</li><li>테스트에서 고른 답은 화면을 닫으면 사라지고, 사이트 운영자에게 보내지지 않아요.</li><li>결과 링크에는 캐릭터 이름을 나타내는 영어 단어 하나만 들어가요.</li><li>의견 보내기에 쓴 글은 IP 주소 같은 접속 정보와 함께 Netlify에 저장되고, 운영자가 읽고 사이트를 고치는 데만 써요.</li><li>사이트는 Netlify에서 운영되고 글꼴은 구글 폰트에서 불러와요. 이때 접속에 필요한 IP 주소와 브라우저 정보가 두 회사로 전달될 수 있어요.</li></ul><p>광고나 방문자 통계를 새로 붙이면 이 안내를 먼저 고칠게요.</p></section>
    <section id="feedback"><h2>의견 보내기</h2><p>틀린 내용, 불편한 점, 새 캐릭터 아이디어를 들려주세요. 답장은 드리지 못하니 이름이나 연락처 같은 개인정보는 적지 말아 주세요.</p>
      <form class="feedback" name="feedback" method="POST" action="/thanks.html" data-netlify="true" netlify-honeypot="website">
        <input type="hidden" name="form-name" value="feedback">
        <p hidden><label>비워 두세요 <input name="website" tabindex="-1" autocomplete="off"></label></p>
        <label for="message">하고 싶은 말</label>
        <textarea id="message" name="message" rows="5" maxlength="1000" required></textarea>
        <button type="submit" class="btn btn-accent">의견 보내기</button>
      </form>
    </section>
  </main>""", avatars=False)

    page("thanks.html", "의견을 잘 받았어요 - 단톡방 캐릭터 테스트", "의견을 보내 주셔서 고마워요.", """  <main class="story">
    <h1>잘 받았어요!</h1>
    <p>보내 주신 의견은 꼼꼼히 읽어 볼게요. 고마워요.</p>
    <aside class="story-cta"><a class="btn btn-accent" href="/">테스트로 돌아가기</a></aside>
  </main>""", avatars=False)

    paths = ["", "type/", *(f"type/{k}/" for k in T), "about.html"]
    write("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>{SITE}/{p}</loc></url>\n" for p in paths) + "</urlset>\n")
    print(len(paths), "pages")


if __name__ == "__main__":
    main()
