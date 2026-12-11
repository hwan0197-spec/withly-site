# withly-site

**주식회사 위슬리(Withly Co., Ltd.) 회사 홈페이지**와 **withly TOPIK** 공개 문서. GitHub Pages로 **https://with-ly.kr** 에 서비스합니다.

앱 저장소(`topik-writing`)는 비공개라 Pages를 켤 수 없어 이 저장소를 따로 두었습니다.
여기에는 **공개해도 되는 문서만** 둡니다 — 앱 코드·프롬프트·문항·키는 넣지 않습니다.

| 파일 | 내용 |
|---|---|
| `index.html` | 회사 홈페이지 — 소개·서비스·특징·회사 정보 (ko 정본 / ja / en) |
| `privacy.html` | 개인정보처리방침 (ko 정본 / ja / en) |
| `terms.html` | 이용약관 (ko 정본 / ja / en) |
| `support.html` | 지원·문의·자주 묻는 것 (ko 정본 / ja / en) |
| `style.css` | 앱 `theme.dart`의 색·간격 토큰을 옮긴 것 |
| `lang.js` | 언어 전환 (없어도 세 언어가 모두 보입니다) |
| `favicon.svg` | W 글자 아이콘 |
| `home.css` | 첫 화면과 소식 글 페이지의 모양(앱 톤, 어두운 화면 지원). 홈 머리 영역의 새 글 바로가기(`.hero-pill`), 접수 가이드 카드(`.guide`), 글 페이지 규칙(`.post…`)도 여기 (2026-12-09). **고쳐 올릴 때**: 주소 꼬리표(`?v=`)를 올리고, 배포가 끝났는지는 다른 쿼리(`/?probe=1`)로 먼저 본 뒤에 새 꼬리표 주소를 받는다 — 배포 전에 받으면 Cloudflare가 옛 파일을 그 주소로 4시간 잡는다 |
| `news/topik-register.html` | 모양은 홈과 같은 `home.css`(2026-12-09). 홈 첫 화면(ko·ja·en) 영역 타일 아래의 카드에서 들어온다. 소식 글 「한국에서 TOPIK 접수하기」 웹판 (ko / ja / en / vi / zh-Hans, 2026-12-09). **손으로 고치지 않는다** — 앱 저장소 `scripts/news_web.py`가 `docs/소식/초안_4차.md`에서 만든다(앱 소식 탭의 글과 같은 원문). 본문 그림 9장(공식 사이트 캡처)은 2026-12-09 사용자 결정으로 싣는다 — **그림 파일은 이 저장소에 넣지 않는다**(공개 git 이력에 남으면 내릴 수 없다). 서버 보관소(Supabase Storage `news-images/reg110`) 주소를 가리키며, 문의가 오면 보관소에서 지우면 바로 내려간다. `news/*.png`는 앱 소식 글의 썸네일 주소라 지우거나 이름을 바꾸지 않는다 |
| `ja/` · `en/` | 일본어·영어 첫 화면의 자기 주소(2026-12-11) — 검색과 AI 답변이 주소 하나에 언어 하나로 읽게. **손으로 고치지 않는다**: 앱 저장소 `scripts/site_lang_pages.py`가 `index.html` 안의 일본어·영어 구역을 그대로 꺼내 만든다. `index.html`의 일본어·영어 문장을 고치면 그 스크립트를 다시 돌린다(8개 언어 페이지·`sitemap.xml`도 같은 스크립트). 첫 화면의 언어 단추(`/#ja` · `/#en`)는 예전처럼 그 자리에서 바뀐다 |
| `guide/topik-start/` · `ja/guide/topik-start/` · `en/guide/topik-start/` | 안내 글 「TOPIK 처음 준비하기」(2026-12-11, 한국어 정본 · 일본어·영어는 번역). **손으로 고치지 않는다** — 앱 저장소 `scripts/site_guide.py`. 시험에 관한 숫자는 TOPIK 공식 사이트에서 확인한 것만 쓰고 글 꼬리에 확인 날짜와 출처 주소를 적는다. 일정·응시료처럼 자주 바뀌는 것은 넣지 않는다 |
| `guide/` · `ja/guide/` · `en/guide/` (목록) · `…/guide/<글>/` · `vi/guide/topik-start/` · `zh-hans/guide/topik-start/` | 안내 글 모음(2026-12-11). 앱 소식 탭에 **이미 공개된 글 6편**(TOPIK 한눈에 보기 · 2027년 일정 · 시험 당일 · 51·52번 · 53번 문장 틀 · 53·54번 원고지)을 서버 문안 그대로 한·일·영 자기 주소로 냈고, 「TOPIK 처음 준비하기」에 베트남어·중국어 간체 번역을 더했다(**Claude 번역, 원어민 검수 전** — 글 끝에 "번역본·원문 우선" 한 줄). **손으로 고치지 않는다** — 앱 저장소 `scripts/site_guide.py`(원문 `docs/소식/웹판_원문.json`)가 만들고, 사이트맵은 `scripts/site_lang_pages.py`가 guide 폴더를 읽어 넣는다. 앱의 소식 글을 고치면 원문을 다시 받아 스크립트를 돌린다. |
| `guide/writing-criteria/` · `guide/writing-54/` · `guide/writing-feedback/` (+ `ja/` · `en/`) | 새로 쓴 쓰기 안내 글 3편(2026-12-11): 「TOPIK 쓰기는 무엇을 보고 채점하나요」 · 「54번 긴 글, 이렇게 구성하세요」 · 「TOPIK 쓰기, 혼자 연습할 때 고쳐 받는 방법」. 한국어 정본, **일본어·영어는 Claude 번역 — 원어민 검수 전**. 사실은 TOPIK 공식 사이트(토픽 PBT 문항 구성 · 유의 사항)와 제102회 정답 및 배점표에서 확인한 것만 썼고, 조언에는 "withly가 권하는 것이며 공식 안내가 아님"을 붙였다. 54번 예시는 설명용으로 만든 주제의 개요뿐(기출 아님). **손으로 고치지 않는다** — 앱 저장소 `scripts/site_guide_hand.py`(글) + `scripts/site_guide.py`(틀). |
| `app.html` | 채널별 측정 주소 — `with-ly.kr/app?c=<채널>`을 열면 아이폰은 앱스토어(`ct`), 안드로이드는 플레이(`utm`)로 넘긴다. PC는 두 버튼. 채널 표는 앱 저장소 `docs/마케팅/측정_링크.md` (2026-11-17) |

## 지금 상태

- **내부 상태 (페이지에는 표시하지 않음)** — 개인정보처리방침·이용약관·지원 세 문서는 아직 **법률 검토 전**이고,
  **일본어는 네이티브 검수 전**입니다(2026-12-11 안내 글 「TOPIK 처음 준비하기」의 일본어·영어 번역 포함 · 2026-11-17 첫 화면에 더한 일본어 한 줄 「iOS・Androidで無料配信中です。」 포함). 2026-09-11 Apple Developer 등록이 "웹사이트 최소 콘텐츠/미작동"으로 철회되어,
  페이지 머리의 초안 상자를 앞당겨 떼고 "최종 개정 2026-09-10" 한 줄로 바꿨습니다. 검토·검수가 끝나면 본문을 고치고 개정일을 올립니다.
- **구글 서치 콘솔 등록 (2026-12-11)** — 속성 `https://with-ly.kr/`, `sitemap.xml` 제출. 소유 확인은 Cloudflare DNS의 TXT 기록(`google-site-verification=…`)이라 **그 기록을 지우지 않습니다**. 주소를 더하거나 빼면 `sitemap.xml`만 고쳐 올리면 됩니다(다시 제출할 필요 없음).
- **네이버 서치어드바이저 등록 (2026-12-11)** — 소유 확인은 `index.html` 머리의 `<meta name="naver-site-verification" …>` 한 줄입니다. **지우지 않습니다.** 네이버 화면 조작(소유확인 · 사이트맵 제출)은 사용자가 직접 합니다(Claude 브라우저 도구에서 막힌 사이트).
- **빙 웹마스터 등록 (2026-12-11)** — 소유 확인은 `index.html` 머리의 `<meta name="msvalidate.01" …>` 한 줄입니다. **첫 화면을 고칠 때 이 줄을 지우지 않습니다**(지우면 확인이 풀립니다).
- **접수 가이드 썸네일(2026-12-11)** — 실제 접수 화면 캡처로 만든 그림이라 이 저장소에 넣지 않고 서버 그림 보관소(`news-images/thumbs/register_v3.png`) 주소를 가리킵니다(첫 화면 카드 · 글 페이지 · og 그림). 문의가 오면 보관소에서 지워 내립니다. `news/register_v2.png`(예전 그림, 캡처 없음)는 예전에 공유된 링크의 미리보기용으로 남겨 둡니다.
- **앱 화면 그림의 이름(2026-12-11)** — 앱 화면 그림은 파일 이름이 `img/withly-topik-<언어>-<화면>.jpg` · `img/lp/withly-topik-<언어>-<화면>.jpg`이고, 설명(alt)은 "withly TOPIK — (그 쪽에 이미 있는 소제목)"입니다. 그림 검색이 다른 앱의 그림을 우리 앱 것으로 붙이는 일이 있어(ChatGPT 답변) 그림마다 앱 이름을 달았습니다. 새 그림을 넣을 때도 같은 꼴로 — 설명을 비워 두지 않습니다. `og.png` · `og_en_v2.png` · `icon_*.png`는 바깥에 퍼진 주소라 이름을 바꾸지 않습니다. 접수 가이드 캡처·소식 썸네일은 앱 화면이 아니므로 앱 이름을 붙이지 않습니다.
- **앱 정보 표식(2026-12-11)** — 첫 화면과 언어별 화면 11쪽 머리의 `application/ld+json`(MobileApplication: 무료 다운로드 · 스토어 주소 · 그 쪽의 앱 화면 그림(screenshot) · 별점 없음). 첫 화면은 손으로, 나머지는 `scripts/site_lang_pages.py`가 넣습니다. 값·스토어 주소가 바뀌면 함께 고칩니다.
- 한국어가 정본이며 해석이 갈리면 한국어를 따릅니다(ja·en 페이지 머리에 한 줄로 밝혀 둠).
- 도메인 **with-ly.kr** (가비아, 2026-09-11, 자동연장). `CNAME` 파일과 Pages 설정에 넣었고 DNS는 A 4개(GitHub Pages IP)·CNAME(www)입니다.
  옛 주소 `hwan0197-spec.github.io/withly-site/`는 새 도메인으로 301 됩니다.
- **DNS·TLS는 Cloudflare(무료), 원본은 GitHub Pages, GitHub의 Enforce HTTPS는 사용하지 않습니다** (2026-09-11).
  GitHub Pages 인증서가 `bad_authz`로 1시간 넘게 발급되지 않아 전환했습니다. 네임서버 `blair`·`louis.ns.cloudflare.com`,
  프록시 On, SSL 모드 **Full**(원본이 `*.github.io` 인증서를 내밀어 Full (strict)는 안 됩니다), Always Use HTTPS On.
  Pages의 `cname`과 이 저장소의 `CNAME` 파일은 GitHub이 요청을 이 사이트로 보내는 데 필요하므로 **지우지 않습니다**.
  GitHub의 Enforce HTTPS를 켜면 Cloudflare와 리디렉션이 겹칠 수 있어 꺼 둡니다.

## 원문

한국어 원문은 앱 저장소의 `docs/개인정보처리방침_초안.md`·`docs/이용약관_초안.md`에 있습니다.
**고칠 때는 원문과 이 저장소를 함께 고칩니다.** (원문에만 있는 "검토가 필요한 사항"은 내부 메모라 공개본에 넣지 않습니다.)
