# CLAUDE.md — wedoax.com (WEDOAX · AIDX Modeling Studio)

이 파일은 Claude Code가 이 저장소에서 작업할 때 먼저 읽는 프로젝트 안내서입니다.

## 프로젝트 개요

- 회사명: 위두에이엑스 (WEDOAX)
- 브랜드: AIDX Modeling Studio — 인공지능 전환(AX) 컨설팅 및 구축·외주 대행
- 도메인: wedoax.com
- 성격: 회사 소개용 정적 웹사이트 (6페이지). 모든 상담·프로젝트는 온라인 진행.
- 디자인 원본: Claude 디자인 캔버스 "wedoax.com — AIDX Modeling 웹사이트" (다크 시네마틱 히어로 + 다크/화이트 교차 섹션, Pretendard).

## 기술 스택과 원칙

- 순수 HTML + CSS + JavaScript. 빌드 도구·프레임워크·npm 의존성 없음. 사용자가 요청하기 전에는 프레임워크(React, Next.js 등)나 빌드 단계를 추가하지 않는다.
- CSS는 `assets/css/style.css` 한 파일. 색·폰트·여백은 `:root` 토큰만 바꿔서 조정한다. 페이지 HTML에 인라인 `style` 속성을 넣지 않는다.
- JS는 `assets/js/main.js` 한 파일, 외부 라이브러리 없음.
- 헤더와 푸터는 6개 HTML에 동일하게 복제되어 있다. 메뉴·로고·회사 정보를 바꿀 때는 **6개 파일 모두** 같이 수정한다. (현재 메뉴의 `aria-current="page"`만 페이지별로 다름)
- 일러스트는 모두 `assets/img/*.svg` (장식용, `alt=""` + `aria-hidden="true"`). 사진을 쓸 때는 `assets/img/`에 넣고 의미 있는 `alt`를 단다.

## 파일 구조

```
index.html        홈 (히어로, Services, How we work, AIDX 9-Cell, Work, Insight, CTA)
about.html        회사 소개, 서비스 상세, 9-Cell 프레임워크, 일하는 원칙, 대표 소개
work.html         프로젝트 사례 (분야 필터)
insight.html      인사이트 목록 (분류 탭)
faq.html          자주 묻는 질문 (<details> 아코디언)
contact.html      프로젝트 문의 폼
assets/css/style.css
assets/js/main.js
assets/img/       SVG 일러스트, 로고 마크(파비콘)
assets/fonts/     PretendardVariable.woff2 (SIL OFL 1.1, Pretendard-OFL.txt)
CNAME             GitHub Pages 커스텀 도메인 (wedoax.com)
.nojekyll         GitHub Pages에서 Jekyll 처리 끄기
```

## 디자인 토큰 (style.css :root)

| 토큰 | 값 | 용도 |
|---|---|---|
| --night | #0D0E11 | 다크 섹션·페이지 배경 |
| --graphite | #17191E | 다크 타일·카드 |
| --line-dark | #2A2E36 | 다크 위 구분선 |
| --paper / --mist | #FFFFFF / #F2F3F5 | 라이트 섹션 |
| --ink / --slate | #111216 / #5B606B | 라이트 위 본문 / 보조 텍스트 |
| --fog | #A3A9B5 | 다크 위 보조 텍스트 |
| --blue | #2F5BEA | 주 버튼, 라이트 위 강조 |
| --glow / --cyan | #5E8BFF / #6FD3FF | 다크 위 강조 / 일러스트 하이라이트 전용 |

- 서체: Pretendard Variable (로컬 woff2). 큰 영문 섹션 제목(`.display`) + 한국어 부제(`.section-sub`) 패턴.
- 섹션 배경은 클래스로 지정: `.section--dark`, `.section--light`, `.section--mist`. 라이트 섹션에는 `.on-light`를 함께 붙이면 버튼 호버 색이 맞춰진다.
- 대비: 본문 텍스트는 4.5:1 이상 유지. `--cyan`, `--glow`를 라이트 배경의 작은 글자에 쓰지 않는다.

## 인터랙션 (main.js)

1. **AIDX 9-Cell** — `[data-matrix]` 안의 `button.cell` 클릭 시 주 유형 선택, 행·열 라벨 강조, 캡션 갱신. 보조 유형은 `data-secondary` 값(현재 `S·P`).
2. **필터** — `[data-filter-group="대상 id"]` 안의 `[data-filter]` 버튼이 대상 안의 `[data-cat]` 요소를 숨기고 보인다. Work(칩)와 Insight(탭)가 같은 코드를 쓴다. 새 항목은 `data-cat` 값만 맞추면 된다.
3. **FAQ** — `<details name="faq">`로 한 번에 하나만 열림. 구형 브라우저용 보조 코드 포함.
4. **문의 폼** — `#contact-form`의 `data-endpoint`로 POST(FormData). 아래 "문의 폼 연동" 참고.

## 해야 할 일 (TODO)

### 1. 실제 정보로 바꿔야 하는 자리표시자
대괄호 `[ ]` 표기는 모두 실제 값으로 교체해야 한다. 찾기: `grep -rn "\[" --include=*.html .`
- 푸터(6개 파일): `[대표자명]`, `[000-00-00000]`(사업자등록번호), `[대표 이메일]`
- contact.html: `[N영업일]`, `[보유 기간]`, `[대표 이메일]` (mailto 링크로)
- about.html: `[약력과 주요 경력…]`, 프로필 사진 자리(`.principal__photo`)
- work.html / index.html: 사례 카드의 `[프로젝트 제목]`, `[고객사 업종]`, `[수행 기간]`, `[핵심 성과]` 등
- insight.html / index.html: `[YYYY.MM.DD]`, `[N분 읽기]`, 그리고 글 제목은 예시이므로 실제 글로 교체
- faq.html: `[기본 진단 기간과 비용 기준…]`

내용을 채울 때 확인되지 않은 수치·고객명·성과를 지어내지 않는다. 모르면 자리표시자로 남기고 사용자에게 묻는다.

### 2. 문의 폼 연동 (중요)
현재 `data-endpoint=""`(데모 모드): 폼을 보내도 **어디에도 전송되지 않고** 완료 화면만 보인다. 운영 전에 수신 방식을 정해야 한다. 예:
- 폼 수신 SaaS(Formspree, Getform 등)의 POST 주소를 `data-endpoint`에 넣기 (JSON 응답 `res.ok` 기준으로 처리됨)
- 직접 만든 API / 서버리스 함수(Cloudflare Workers, Vercel Functions 등)
- 어떤 방식을 쓸지는 사용자에게 확인한다. 스팸 방지(허니팟 필드 등)도 함께 검토.
필드 name: `name, organization, email, phone, type, budget, timeline, message, privacy_agree`

### 3. 법적 고지 확인
문의 폼이 개인정보를 수집하므로 개인정보처리방침 페이지와 푸터 링크가 필요한지 확인한다 (개인정보 보호법). 문구는 법무 검토 후 확정.

### 4. 개선 후보 (요청 시 진행)
- 모바일 햄버거 메뉴 (현재는 메뉴가 줄바꿈되는 방식)
- Insight 글 상세 페이지 (`insight/` 폴더)
- OG 이미지(`og:image`), `sitemap.xml`, `robots.txt`
- 방문 분석 도구 연결

## 확인 방법

```bash
python3 -m http.server 8000   # 저장소 루트에서 실행 후 http://localhost:8000
```
- `file://`로 직접 열면 브라우저 보안 정책 때문에 웹폰트가 로드되지 않을 수 있다. 로컬 서버로 확인한다.
- 수정 후 6개 페이지를 데스크톱(1440px)과 모바일(375px)에서 확인하고, 콘솔 오류가 없는지 본다.

## 배포

GitHub Pages(main 브랜치 루트) 기준. `README.md`의 "배포" 참고. 다른 호스팅(Netlify, Vercel, Cloudflare Pages)도 빌드 없이 루트 폴더를 그대로 올리면 된다.
