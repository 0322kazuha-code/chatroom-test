# 단톡방 캐릭터 테스트 (chatroom-test)

"단톡방에서 나는 어떤 캐릭터?" 심리 테스트. 결과 16종, 질문 수 8/12/16 중 선택.

- **기술 스택:** HTML + CSS + 순수 JavaScript (서버, DB, 로그인, API 키 없음)
- **로컬 실행:** `python -m http.server 8082 --directory public` (이 폴더에서) → http://127.0.0.1:8082
  (Claude 세션에서는 `.claude/launch.json`의 `chatroom-test` 미리보기)
- **빌드:** `python tools/build.py` (소개 글 페이지, 안내 페이지, 사이트 지도 생성)
- **테스트:** 브라우저에서 직접 풀어 보기. 각 캐릭터만 골랐을 때 그 캐릭터가 나오는지 확인
- **배포:** `git push origin main` → Netlify 자동 배포. `netlify.toml`이 `public/` 폴더만 올린다.
  Netlify CLI 등으로 직접 배포하지 않는다.
  - 사이트: https://chatroom-test-mr6t.netlify.app (Netlify 프로젝트 chatroom-test-mr6t, 공개)
  - 저장소: https://github.com/0322kazuha-code/chatroom-test
  - Netlify 새 프로젝트는 기본이 비공개(Private)라서 공유 → Public → Make public 으로 바꿨다.
- **수익화 계획:** 공유로 방문자를 모은 뒤 광고

## 파일 구조

- `public/` — 인터넷에 올라가는 파일은 여기에만 둔다
  - `data.js` — 캐릭터 16종과 질문 16개(4개씩 4묶음). 고치면 build.py 도 돌린다.
  - `avatar.js` — 캐릭터 그림 (테스트와 글 페이지가 함께 씀)
  - `app.js` — 화면 전환, 점수 계산, 공유
  - `index.html`, `style.css` — 화면
  - `type/`, `about.html`, `sitemap.xml`, `robots.txt` — build.py 가 만든다. 직접 고치지 않는다
- `tools/articles.py` — 캐릭터 16명 소개 글 원본
- `tools/build.py` — 위 파일들을 만든다. 의견 보내기 칸은 Netlify Forms를 쓴다(Netlify 프로젝트의 Forms에서 form detection을 켜야 동작. 개인 이메일은 공개하지 않기로 함)
- `netlify.toml` — 배포 설정 (publish = public)
- `tools/og.html` — 링크 미리보기 이미지(`public/og.png`, 1200x630) 디자인 페이지. 배포되지 않음
  - 캐릭터 그림은 실제 사이트에서 그대로 가져온다. 캐릭터를 바꾸면 이미지도 다시 만든다.
  - 다시 만들기: `.claude/launch.json`의 `chatroom-og`(8083) 서버를 켜고, Edge 헤드리스로 찍는다
    `msedge --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=8000 --screenshot=<public/og.png 절대경로> http://127.0.0.1:8083/tools/og.html`
- `CLAUDE.md` — 이 안내서 (배포되지 않음)

## 디자인

- 스티커 스타일: 종이 배경(#f4efe6), 잉크색 굵은 테두리(#1d1b2f), 각진 그림자, 강조색 #ff5a36
- 글꼴: 제목 Black Han Sans, 본문 Gowun Dodum (Google Fonts)
- 테스트는 단톡방 형식으로 진행: 친구 3명(FRIENDS)이 질문하고 반응한다
- 캐릭터 얼굴은 이모지가 아니라 `avatar.js`의 `avatarSvg`가 data.js의 `face` 설정으로 그린다
- 흔한 AI 느낌(보라 그라데이션, 이모지 아이콘, 밋밋한 흰 카드)은 피한다

## 규칙

- `style.css`, `avatar.js`, `app.js`, `data.js`를 고치면 `index.html`의 `?v=` 숫자를 올리고 `build.py`를 돌린다 (브라우저 캐시 때문)
- 광고는 질문(채팅) 화면과 버튼 옆에 넣지 않는다. 카카오 애드핏 정책이 채팅형 화면과 실수로 누르기 쉬운 자리를 막는다. 글 페이지 문단 사이에만 넣는다.
- 광고나 방문자 통계를 붙이면 `about.html`의 개인정보 안내를 먼저 고친다.

- 질문은 4개씩 한 묶음(QUESTION_SETS)이고, 한 묶음의 보기 16개에 16명의 캐릭터가 정확히 한 번씩 들어가야 한다.
  그래야 질문 수를 몇 개로 골라도 모든 캐릭터가 공평하게 나온다. 질문을 추가할 때 꼭 지킬 것.
- 질문 수 선택지(QUESTION_COUNTS)는 4의 배수여야 하고 16 이하여야 한다 (묶음이 4개).
- 캐릭터를 추가하면 질문 묶음도 다시 짜야 한다. 결과 화면 막대는 상위 5명만 보여 준다.
- 결과는 가장 많이 고른 캐릭터. 동점이면 더 나중에 고른 캐릭터.
- `index.html`의 og:url, og:image는 절대 주소다. 사이트 주소를 바꾸면 여기도 같이 바꾼다.
- 공유 링크는 `?r=캐릭터키` 형식. 들어오면 "친구의 결과"와 "나도 테스트하기"가 보인다.
- 카카오톡 로고나 색 등 다른 회사 브랜드를 흉내 내지 않는다.

## 다음 할 일 후보

- 결과 캐릭터 그림 (ChatGPT 앱으로 만들어 넣기)
- 결과 카드 이미지 저장 (인스타 스토리 공유용)
