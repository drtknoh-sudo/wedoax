# CLAUDE.md — wedoax.com (WEDOAX · AIDX Modeling Studio)

이 파일은 Claude Code가 이 저장소에서 작업할 때 먼저 읽는 프로젝트 안내서입니다.

## 인수인계 — 현재 상태 (2026-12-10 기준)

이 프로젝트는 claude.ai 대화에서 디자인·초기 개발을 마치고 Claude Code로 옮겨 왔다. **이제 이 저장소의 코드가 원본이다.** 디자인 캔버스는 참고용이며 더 이상 코드와 동기화하지 않는다(캔버스에는 언어 선택 메뉴·영어판이 없다).

**지금까지 된 것**
- 한국어 6페이지 + 영어 6페이지(`en/`), 헤더 언어 선택 메뉴, 9-Cell·필터·FAQ·폼 인터랙션
- GitHub `drtknoh-sudo/wedoax` main → Hostinger 자동 배포 → wedoax.com 라이브 중
- `.htaccess`로 `.md` 문서와 `.git` 공개 차단, 폴더 목록 차단
- 문의 폼 실제 전송: `contact.php`(Hostinger PHP mail)가 한국어·영어 폼을 받아 `drtk@wedoax.com`으로 메일 발송. 허니팟 + 제출 시간 검사로 스팸 차단 (2026-12-10)

**사용자(DR. TK)가 결정한 디자인 방향 — 바꾸지 말 것**
- 레퍼런스: skax.co.kr 방향(다크 시네마틱 히어로, 굵은 Pretendard, 다크/화이트 교차, 이미지형 타일). 단 SK의 로고·색·이미지는 쓰지 않는다.
- 로고 (2026-12-13 사용자가 새로 만든 공식 로고로 교체): 3×3 둥근 사각형 심볼(채움 4칸 + 테두리 5칸, 체크무늬) + 두 줄 워드마크 `AIDX Modeling Studio` / `WEDOAX`, 서체 Helvetica Neue Medium, **흑백 단색**. 원본은 저장소 밖 `WEDOAX_website/wedoax logo.pdf`, 윤곽선 벡터 파일은 `WEDOAX_website/brand-logo/`(인쇄용 PDF_CMYK, 화면용 SVG_RGB). 사이트에서는 `assets/img/logo-white.svg`(어두운 바탕: 흰색), 흰 바탕에는 `assets/img/logo-black.svg`(검은 바탕의 흰 부분을 검정으로 반전한 버전)를 쓴다. 로고 색을 바꾸거나 글자를 HTML 텍스트로 다시 조합하지 않는다. 파비콘(2026-12-16 교체): `brand-logo/SVG_RGB/wedoax-symbol_white.svg` 심볼을 검정 둥근 사각형에 얹은 `assets/img/favicon.svg` + 루트 `favicon.ico`(16/32/48) + 루트 `apple-touch-icon.png`(180), 26개 HTML에서 `?v=` 버전을 붙여 부른다. 옛 파란색 아이콘이 브라우저 캐시에 남아 있던 문제 때문이므로, 파비콘을 바꾸면 이 `?v=` 값을 꼭 올린다. `logo-mark.svg`는 JSON-LD `logo`용으로만 남아 있다. 회사명 표기는 `위두에이엑스`.
- 메뉴 6개(About, Work, Insight, FAQ, Glocalisation — 2026-12-10 사용자 지시로 FAQ 오른쪽에 추가, Agency — 2026-12-22 사용자 지시로 Glocalisation 오른쪽에 추가, https://agency.wedoax.com 을 새 탭으로 엶 `target="_blank" rel="noopener"`, 헤더 메뉴에만 있고 푸터에는 없음. 한 줄 배치 최소 폭 1180px) + "프로젝트 문의하기" 버튼 + 언어 선택(국기: 태극기/성조기, 마우스를 올리면 글자로 바뀜 — 한국어 페이지는 KOR/ENG, 영어 페이지는 한국어/영어. 그 언어가 필요한 사람이 읽을 수 있게 일부러 반대로 표기, 2026-12-10 사용자 지시).
- 헤더 오른쪽: "프로젝트 문의하기" 버튼은 오른쪽 위 안쪽, 그 바로 오른쪽에 Language 영역 — 둘은 항상 같은 줄(세로 가운데 정렬)이며 갈라지지 않는다. (2026-12-10 사용자 지시)

**다음 작업 (우선순위 순)**
1. ~~문의 폼 실제 전송 연결~~ — 완료(`contact.php`, 아래 "문의 폼 연동" 참고). 운영 서버(wedoax.com)에서 실제 수신 테스트를 1회 하고, 메일이 스팸함으로 가면 Hostinger 이메일의 SPF/DKIM 설정을 확인한다.
2. 자리표시자 `[ ]`를 실제 정보로 교체(한국어·영어 동시). 값은 사용자에게 받는다.
3. 개인정보처리방침 페이지 필요 여부 확인 및 작성(법무 검토 전제).
4. 개선 후보: 모바일 햄버거 메뉴, Insight 글 상세, OG 이미지·sitemap.xml·robots.txt, 방문 분석.

**작업 방식**
- 사용자는 비개발자이며 바이브 코딩으로 진행한다. 변경 전 무엇을 바꿀지 한두 문장으로 설명하고, 끝나면 무엇이 바뀌었는지 쉽게 알려 준다. 답변은 한국어로.
- push = 즉시 공개. 사용자가 확인을 원하면 push 전에 로컬 미리보기를 먼저 보여 준다.

## 프로젝트 개요

- 회사명: 위두에이엑스 (WEDOAX)
- 브랜드: AIDX Modeling Studio — 인공지능 전환(AX) 컨설팅 및 구축·외주 대행
- 도메인: wedoax.com
- 성격: 회사 소개용 정적 웹사이트 (7페이지 × 한국어/영어 2개 언어). 모든 상담·프로젝트는 온라인 진행.
- 디자인 원본: Claude 디자인 캔버스 "wedoax.com — AIDX Modeling 웹사이트" (다크 시네마틱 히어로 + 다크/화이트 교차 섹션, Pretendard).

## 기술 스택과 원칙

- 순수 HTML + CSS + JavaScript. 빌드 도구·프레임워크·npm 의존성 없음. 사용자가 요청하기 전에는 프레임워크(React, Next.js 등)나 빌드 단계를 추가하지 않는다.
- CSS는 `assets/css/style.css` 한 파일. 색·폰트·여백은 `:root` 토큰만 바꿔서 조정한다. 페이지 HTML에 인라인 `style` 속성을 넣지 않는다.
- JS는 `assets/js/main.js` 한 파일, 외부 라이브러리 없음.
- **캐시 버전:** Hostinger CDN이 CSS·JS를 브라우저에 7일간 저장하게 한다(`Cache-Control: max-age=604800`). 그래서 14개 HTML은 `style.css?v=…`, `main.js?v=…`처럼 버전을 붙여 부른다. **style.css나 main.js를 바꾸면 같은 커밋에서 14개 파일의 `?v=` 값을 올린다**(형식 `YYYYMMDD-N`). 안 올리면 재방문자는 새 HTML에 옛 CSS가 섞여 화면이 깨진다. 이미지도 같은 7일 캐시라, 로고 이미지(`logo-white.svg?v=…`, CSS의 `logo-wedoax-mask.svg?v=…`)도 같은 버전을 붙여 부른다. 로고 파일을 바꾸면 이 값도 함께 올린다(안 올리면 옛 로고와 새 호버 마스크가 섞여 어긋난다, 2026-12-13 실제 발생).
- 헤더와 푸터는 각 HTML에 복제되어 있다. 메뉴·로고·회사 정보를 바꿀 때는 **한국어 7개 + 영어 7개, 14개 파일 모두** 같이 수정한다. (페이지별로 다른 것은 메뉴의 `aria-current="page"`와 언어 선택 링크뿐)
- 일러스트는 모두 `assets/img/*.svg` (장식용, `alt=""` + `aria-hidden="true"`). 예외: 언어 선택 국기는 링크 이름이므로 `alt`에 언어명을 넣는다. 사진을 쓸 때는 `assets/img/`에 넣고 의미 있는 `alt`를 단다.

## 문구 기준 — AIDX Modeling 근본 정의 (2026-12-12, 원고 v1.2)

모든 문구는 다음 다섯 가지에 어긋나지 않아야 한다: ① AI가 초래하는 미래 변화를 단계별로 내다본다 ② 인간 존엄성과 올바른 가치관을 반영한다 ③ 사람을 위한, 사람 중심 미래를 디자인한다 ④ 인류를 위한 이상적 변화·혁신의 로드맵과 청사진을 제시한다 ⑤ 학제적 융합을 통해 제시한다. 차별점: 다른 AX가 "어떤 AI를 어떻게 도입·자동화할까"를 묻는다면, AIDX Modeling은 "AI를 어디까지, 어떻게 써야 사람이 더 나아지는가"를 묻는다. 스케일: 사회 → 산업 → 기업 → 사람.

### 원고 v2 — 서비스 소개서 반영 (2026-12-12)

원본: claude.ai 문서 「AIDX Modeling 서비스 소개서」. 사이트 원고는 저장소 밖 `WEDOAX_website/wedoax_com_웹사이트_원고_v2_서비스소개서반영.docx`. 대상: 중소기업·스타트업·개인사업자(AI·에너지·피지컬 AI 기술 제조, 한국 진출 해외 기업). 상담은 화상·대면 모두 가능(이전의 "모든 과정 온라인" 문구는 쓰지 않는다). 통계·예산 수치는 출처 링크와 함께만 쓴다.

### 사업계획서 v2 반영 (2026-12-16)

원본: 저장소 밖 `Documents/WEDOAX/AIDX Modeling 5대 사업영역 사업계획서 v2.docx`. 사업 정의를 "AI가 맡을 일과 사람이 책임질 일을 나눠 일하는 방식을 재설계·구축하고, 도입 전 기준선 대비 성과를 고객과 함께 검증"으로 바꿨다. 사용자 결정: **대상 고객(AI·에너지·피지컬 AI·한국 진출 해외 기업)은 그대로**, **미래 전략·AX 로드맵 서비스는 유지**, **가격은 공개하지 않음**(FAQ에는 퀵 진단 1주·본 진단 4주 기간만). 재무·KPI·고객 A/B/C·크몽 규칙 같은 내부 정보는 사이트에 넣지 않는다.
- 서비스(홈 타일 9칸 `.tiles--three`, About `#services`): AX 진단·실행전략 / 미래 전략·AX 로드맵 / 업무 프로세스 재설계 / 데이터·AI 비서 통합 구축 / 성과 측정·검증·운영관리 / 업종별 업무자동화 패키지(준비 중) + 함께 제공하는 서비스(Glocalisation, AI-EO). 과제 기획·협력 연결은 진단의 "지원사업 경로"로, AX 교육은 구축의 담당자 교육으로 흡수.
- 다섯 가지 질문(Five Questions) 섹션: 홈(Why AIDX 다음), About(Why now 다음). Q1 없앨 일 → Q2 AI에 맡길 일 → Q3 사람이 쥘 결정 → Q4 조직·사업모델 → Q5 가치 확인.
- 표기 규칙: 검증은 "고객 공동검증", "독립 검증"은 제3자가 원자료를 확인한 경우만. 성과를 보장하는 표현 금지.
- 아직 안 한 일: Work 가상 사례 6건(옛 서비스명 "구축 · 외주 대행" 카테고리 포함) 재작성, T0 웹 자가진단(15문항) 페이지.

## 다국어 (한국어 원본 → 영어 번역) — 반드시 지킬 규칙

- **한국어가 원본(source of truth)이다.** 루트의 `*.html`이 한국어, `en/*.html`이 영어 번역본이다. 두 언어는 파일 이름과 HTML 구조(섹션 순서, 클래스, `data-*` 속성, 이미지)가 1:1로 같아야 한다.
- **한국어 페이지를 바꾸면 같은 커밋에서 `en/`의 같은 파일도 똑같이 바꾼다.** 문구는 번역하고, 구조·클래스·이미지·링크 변경은 그대로 옮긴다. 새 한국어 페이지를 만들면 `en/`에도 같은 이름으로 만든다. 사용자가 "한국어만"이라고 명시하지 않는 한 영어를 빠뜨리지 않는다.
- 작업을 마치기 전에 확인: `for f in *.html; do [ -f "en/$f" ] || echo "영어 없음: $f"; done` 그리고 두 파일의 섹션 수가 같은지 본다.
- 영어 파일 차이점: `<html lang="en">`, 자산 경로는 `../assets/…`, `og:locale` = `en_US`, 폼의 `<input type="hidden" name="language" value="en">`.
- 각 페이지 `<head>`에는 `hreflang="ko"`/`hreflang="en"` 대체 링크가 서로를 가리킨다. 새 페이지에도 넣는다.
- 번역 원칙: 직역보다 영어권 B2B 독자에게 자연스러운 문장. 고유명사·서비스명은 아래 용어집을 따른다. 한국어에 없는 내용을 영어에 추가하지 않는다. 대괄호 자리표시자도 영어로 옮긴다(예: `[대표자명]` → `[Name]`).

### 언어 선택 메뉴 (헤더 오른쪽, "프로젝트 문의하기" 버튼 바로 오른쪽)

- `Language` 라벨 아래 국기 두 개: 태극기(`assets/img/flag-kr.svg`) = 한국어, 성조기(`assets/img/flag-us.svg`) = 영어. 현재 언어의 국기는 흰 테두리, 다른 언어는 살짝 흐리게.
- 국기에 마우스를 올리거나 키보드로 포커스하면 국기가 사라지고 그 자리에 글자가 `--glow` 색으로 나타난다. **표기는 페이지 언어와 반대**: 한국어 페이지 `KOR` / `ENG`, 영어 페이지 `한국어` / `영어`. (다른 언어가 필요한 방문자가 자기 언어로 읽도록 — 바꾸지 말 것)
- 마크업(양쪽 공통 형식): `<a href="…" hreflang="ko" lang="ko" aria-label="한국어"><img class="lang__flag" alt="KOR" …><span class="lang__text" lang="en" aria-hidden="true">KOR</span></a>` — 링크 이름은 `aria-label`(한국어 / English)이 맡고, 국기 `alt`와 호버 글자는 보이는 표기와 같다. 호버 글자에는 그 글자의 언어를 `lang`으로 단다.
- 현재 언어에 `aria-current="true"`. 링크는 **같은 페이지의 다른 언어판**으로 연결한다: `about.html` ↔ `en/about.html` (영어 쪽에서는 `../about.html`).
- 스타일: `.lang`, `.lang__label`, `.lang__opts`, `.lang__flag`, `.lang__text` (style.css). 국기와 글자는 같은 grid 칸에 겹쳐 놓고 opacity로 바꾼다.
- 반응형 헤더: 1080px 초과 — 한 줄(로고·메뉴 | 버튼·Language). 1080px 이하 — 1줄 로고 | 버튼·Language, 2줄 메뉴. (메뉴 5개가 한 줄에 들어가는 최소 폭이 약 1060px이라 960→1080으로 올림) 480px 이하 — 버튼 문구가 짧아진다(`.btn__label` → `.btn__label-short`: 문의하기 / Contact). 360px 폭까지 한 줄에 들어가고, 그보다 좁으면 버튼·Language가 함께 다음 줄 오른쪽으로 내려간다.

### 용어집 (KO → EN)

| 한국어 | English |
|---|---|
| 프로젝트 문의하기 | Start a Project |
| 문의하기 (휴대폰 헤더 버튼) | Contact |
| AX 진단 | AX Diagnosis |
| 미래 전략 · AX 로드맵 (구 전략기획 · AX 로드맵) | Future Strategy · AX Roadmap |
| AX 진단 · 미래 전략 / AX · 미래 전략 | AX Diagnosis · Future Strategy / AX · Future Strategy |
| 사람 중심 AX / 미래 디자인 / 미래 전략 | Human-centered AX / Future Design / Future Strategy |
| 인간의 존엄성 / 학제적 융합 / 실행 가이드 | Human dignity / Interdisciplinary convergence / Execution guide |
| 구축 · 외주 대행 (구 서비스명, Work 사례에만 남음) | Build · Outsourced Delivery |
| AX 진단 · 실행전략 | AX Diagnosis · Execution Strategy |
| 업무 프로세스 재설계 | Process Redesign |
| 데이터 · AI 비서 통합 구축 | Data · AI Assistant Build |
| 성과 측정 · 검증 · 운영관리 | Performance Measurement · Verification · Operation |
| 업종별 업무자동화 패키지 / 준비 중 | Industry Automation Packages / Coming soon |
| 다섯 가지 질문 | Five Questions |
| 업무 정리 맵 / AI 위임 등급표 / 인간 결정권 헌장 | Task map / AI delegation grade sheet / Human decision charter |
| 기준선 / 고객 공동검증 / 데이터 처리 부속서 / 이견 | Baseline / Joint verification with the client / Data processing addendum / Dissent |
| 과제 기획 · 협력 연결 | Project Planning · Partner Matching |
| 글로컬라이제이션 · 공동 진출 | Glocalisation · Joint Expansion |
| AX 교육 | AX Training |
| 상담 / 진단 / 미래 기획 / 설계 및 제안 / 제작·실행 / 운영 및 유지보수 리테이너 / 확장 | Consultation / Diagnosis / Future planning / Design & proposal / Build / execution / Operation & maintenance retainer / Scale-up |
| AI에게 맡기지 않을 일 | Work we won't hand to AI |
| 이노베이션 플랫폼 / 『지혜의 시대』 | Innovation platform / The Age of Wisdom (Korean: 『지혜의 시대』) |
| 데이터 구축 | Data Engineering |
| AI 검색 최적화 | AI Search Optimization |
| 프로젝트 사례 | Case Studies |
| 인사이트 | Insights |
| 규제 · 거버넌스 / 구축 노트 | Regulation · Governance / Build Notes |
| AI 기본법 | Korea's AI Basic Act (첫 언급), AI Basic Act |
| 진단 결과 주 유형 / 보조 유형 | Primary type (diagnosis result) / Secondary type |
| 위두에이엑스 | WEDOAX (위두에이엑스) |
| 한국 수요 진단 / 매칭 · 랜딩 PMO | Korea Demand Assessment / Matching · Landing PMO |
| 한국형 공동개발 PMO / 글로벌 공동 진출 PMO | Korea Co-development PMO / Joint Global Expansion PMO |
| 메이드 인 코리아 / 산업 에너지·탄소 × AX | Made in Korea / Industrial Energy & Carbon × AX |
| 대표 / 사업자등록번호 | Representative / Business Registration No. |

## 파일 구조

```
index.html        홈 (히어로, Who we serve 4대상, The Problem 통계·4가지 불확실성, Why AIDX 비교표, Five Questions, From Society to Company 4단계, Services 8개+상담 타일, How we work 7단계, AIDX 9-Cell, Work, Insight, CTA)
about.html        회사 소개, Our Constitution(근본 정의 5개), Why now(이노베이션 플랫폼 5기준·현황·출처), Five Questions, 서비스 상세 6개 + 함께 제공 2개(#services), 9-Cell, How we work 7단계, What you get 단계별 산출물, Partners·NDA, 일하는 원칙·판단 기준 9개
work.html         프로젝트 사례 (분야 필터, 가상 사례 카드 6개 — 제목 클릭 시 상세로 이동, 호버 시 글로우)
work/case-a~f.html 가상 사례 상세 6개 (영어판 en/work/). 생성기로 만든 파일이라 직접 고치지 말고 아래 "Work 가상 사례" 절차를 따른다
contact.php       문의 폼 수신(PHP mail → drtk@wedoax.com). 받는 주소는 파일 상단 RECIPIENT 상수
insight.html      인사이트 목록 (분류 탭) — AI 뉴스·발표 자료·리서치 리포트를 사람 중심 AX 관점으로 리뷰하는 공간(2026-12-17 사용자 지시). 최신 글이 맨 위: 새 글을 feature 자리에, 이전 feature는 .posts 맨 위로 옮기고 모든 글에 data-date를 단다(main.js가 .posts를 날짜 내림차순 정렬)
insight/*.html    인사이트 글 상세 (영어판 en/insight/). 원문은 전문 번역하지 않고 요약·리뷰 + 출처 링크, 그래프는 원문 수치로 직접 그린 인라인 SVG(.chart). 새 글을 추가하면 sitemap.js를 다시 돌린다(insight/ 자동 포함)
faq.html          자주 묻는 질문 (<details> 아코디언)
contact.html      프로젝트 문의 폼 (문의 유형 8개: 서비스 7개 + 기타 — 업종 패키지는 준비 중이라 제외). 공개 문의 메일은 support@wedoax.com
glocalisation.html Glocalisation — 글로벌 기업·투자자 ↔ 한국 기업 매칭, 기술·자금 유입 → 메이드 인 코리아 → 글로벌 공동 진출 협력 모델과 컨설팅·PMO 서비스 (출처: KLP 사업계획서 대외용 V2, 가격·재무 수치는 넣지 않음)
en/               위 7개 페이지의 영어판 (파일 이름 동일)
assets/css/style.css
assets/js/main.js
assets/img/       SVG 일러스트, 로고 마크(파비콘), 언어 선택 국기(flag-kr.svg 태극기, flag-us.svg 성조기)
assets/fonts/     PretendardVariable.woff2 (SIL OFL 1.1, Pretendard-OFL.txt)
.htaccess         Hostinger 서버 설정 (.md·.git 공개 차단, 폴더 목록 차단)
CNAME             GitHub Pages 커스텀 도메인 (Hostinger에서는 미사용)
.nojekyll         GitHub Pages에서 Jekyll 처리 끄기 (Hostinger에서는 미사용)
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
4. **문의 폼** — `#contact-form`의 `data-endpoint`(한국어 `contact.php`, 영어 `../contact.php`)로 POST(FormData). 페이지 로드 시 숨은 `ts` 필드에 현재 시각을 넣는다(봇 판별용). 아래 "문의 폼 연동" 참고.

## 해야 할 일 (TODO)

### 1. 실제 정보로 바꿔야 하는 자리표시자
대괄호 `[ ]` 표기는 모두 실제 값으로 교체해야 한다. 찾기: `grep -rn "\[" --include=*.html .` — 영어판(`en/`)의 같은 자리도 함께 채운다.
- 푸터(6개 파일): `[대표자명]`, `[000-00-00000]`(사업자등록번호), `[대표 이메일]`
- contact.html: `[N영업일]`, `[보유 기간]`, `[대표 이메일]` (mailto 링크로)
- ~~work.html / index.html 사례 카드~~ — 가상 사례 6건으로 채움(2026-12-13). 실제 사례가 생기면 가상 사례를 교체한다.
- insight.html / index.html: `[YYYY.MM.DD]`, `[N분 읽기]`, 그리고 글 제목은 예시이므로 실제 글로 교체
- faq.html: `[기본 진단 기간과 비용 기준…]`

내용을 채울 때 확인되지 않은 수치·고객명·성과를 지어내지 않는다. 모르면 자리표시자로 남기고 사용자에게 묻는다.

### 2. 문의 폼 연동 — 완료 (2026-12-10)
- 수신: 저장소 루트의 `contact.php`. 한국어 폼은 `data-endpoint="contact.php"`, 영어 폼은 `"../contact.php"`로 같은 파일에 POST한다. `data-endpoint`를 비우면 전송하지 않는 데모 모드로 돌아간다.
- 메일: PHP `mail()`로 `RECIPIENT`(현재 `drtk@wedoax.com`)에 발송. 보내는 주소 `no-reply@wedoax.com`, Reply-To는 문의자 이메일이라 메일 앱에서 바로 답장하면 문의자에게 간다. 제목 `[wedoax.com 문의] 유형 — 이름` (영어판은 `[wedoax.com inquiry] …`). 받는 주소를 바꾸려면 `contact.php` 상단 상수만 수정.
- 응답: 성공 `200 {"ok":true}`, 입력 누락 `400`, 메일 실패 `500` → main.js가 `res.ok`로 완료/오류 화면을 가른다.
- 스팸 방지: (1) 허니팟 `website` 필드(`.hp`로 화면 밖, `tabindex=-1`) — 채워지면 조용히 200으로 버림. (2) `ts`(페이지 로드 시각)로부터 3초 안에 제출되면 봇으로 간주. (3) `Origin` 헤더가 있으면 wedoax.com인지 확인.
- 필드 name: `language(ko|en, hidden), name, organization, email, phone, type, budget, timeline, message, privacy_agree, website(허니팟), ts(hidden)`. `language` 값으로 어느 언어판에서 온 문의인지 구분한다.
- 테스트: `python3 -m http.server`는 PHP를 실행하지 못한다(폼 전송 시 501). 로컬에 PHP가 있으면 `php -S localhost:8000`으로 확인하되 `mail()`은 보통 로컬에서 실패한다. 실제 수신 테스트는 push 후 wedoax.com/contact.html에서 한다.

### 3. 법적 고지 확인
문의 폼이 개인정보를 수집하므로 개인정보처리방침 페이지와 푸터 링크가 필요한지 확인한다 (개인정보 보호법). 문구는 법무 검토 후 확정.

### 4. 개선 후보 (요청 시 진행)
- 모바일 햄버거 메뉴 (현재는 메뉴가 줄바꿈되는 방식)
- Insight 글 상세 페이지 (`insight/` 폴더)
- OG 이미지(`og:image`) — sitemap.xml·robots.txt는 완료(아래 AEO 절)
- 방문 분석 도구 연결

## AEO / AI 검색 최적화 기반 (2026-12-14)

- `robots.txt`: 모든 검색엔진과 AI 검색·답변 크롤러(GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Yeti 등) 허용, `contact.php`만 제외, Sitemap 경로 명시.
- `sitemap.xml`: 한·영 26개 URL + hreflang 쌍. 페이지를 추가·삭제하면 `node ../case-studies-source/sitemap.js . YYYY-MM-DD`로 다시 만든다.
- `llms.txt`: AI 엔진용 회사·서비스 요약(한국어 위주, 영어 링크 포함). 서비스·진행 방식·대상 문구를 바꾸면 이 파일도 함께 고친다. 사이트에 없는 사실은 넣지 않는다.
- 모든 페이지 `<head>`: `rel="canonical"`(= og:url) + `hreflang="x-default"`(한국어판). 새 페이지에도 넣는다. 사례 상세는 gen.js 템플릿에 반영되어 있다.
- JSON-LD: 홈(Organization + WebSite), FAQ(FAQPage — **FAQ 문답을 바꾸면 JSON-LD의 같은 문답도 함께 고친다**, 자리표시자 `[ ]`는 넣지 않음), About(AboutPage), Contact(ContactPage), Work·Insight(CollectionPage), Glocalisation(WebPage). 한·영 모두.
- RSS (2026-12-25): `rss.xml`(한국어), `en/rss.xml`(영어). 네이버·다음 제출용. **Insight 글을 추가하면 두 파일 맨 위에 `<item>`을 넣고** `llms.txt`의 Insight 목록도 함께 고친다. 모든 페이지 `<head>`에 RSS 링크가 있다.
- 공유 이미지 (2026-12-25): 전용 이미지가 없는 페이지는 `og:image`로 `assets/img/og-default.png`(1200x630, 검정 바탕에 흰 공식 로고)를 쓴다. 새 페이지에는 `og:description`, `og:image`를 꼭 넣는다.
- IndexNow (2026-12-25): 루트의 `b86118a94f9320ac1ef98af40c6841ba.txt`가 인증 키 파일이다(공개용이라 비밀이 아님, 지우지 않는다). 새 글을 올린 뒤 `https://api.indexnow.org/indexnow`에 바뀐 주소를 보내면 네이버·빙 등에 함께 전달된다.
- 제목·설명 길이 (2026-12-25, 네이버 URL 검사 권장): 한국어 페이지는 `<title>` 40자, `description` 80자 이내. 새 글·새 페이지도 맞춘다. 가상 사례 설명에는 "가상 시나리오 사례"를 꼭 남긴다.
- 네이버 소유확인 메타태그(`index.html`의 `naver-site-verification`)는 지우지 않는다.
- 푸터 자리표시자(대표자명·사업자등록번호)가 채워지면 Organization JSON-LD에 `founder`, `taxID` 등을 추가할 수 있다.

## Work 가상 사례 (2026-12-13)

- Work 카드 6개와 상세 페이지 12개(한·영)는 **가상 시나리오**다. 고객사는 "고객사 A~F"로 표기하고, 카드·상세 모두 "가상 시나리오 / Illustrative case" 표시를 붙인다. 실제 사례처럼 읽히는 표현을 쓰지 않는다.
- 분석 절차: AIDX 팀(aidx-team 스킬) EDP 절차 — 팀장별 사례 작성 → QA-02/04 검증 + HV-01 헌법 심의 → E4 수정 → 휴머나이저(국문) → 영문 번역 → three-as-one 교차검증 → 최종 수정.
- 원본 데이터와 생성기는 저장소 밖 `WEDOAX_website/case-studies-source/`에 있다(공개 서버에 올리지 않기 위해). `cases/ko/*.json`, `cases/en/*.json`을 고친 뒤 `node gen.js <저장소 경로> cases`를 실행하면 work.html·index.html 카드와 work/·en/work/ 상세 페이지가 다시 만들어지고, 모든 HTML의 `?v=` 캐시 버전도 생성기의 CSSV 값으로 바뀐다. `check.js`는 기간·평균 계산 검사기.
- 홈(index.html) Work 섹션에는 case-a, b, c 세 건이 나온다.

## 확인 방법

```bash
python3 -m http.server 8000   # 저장소 루트에서 실행 후 http://localhost:8000
```
- `file://`로 직접 열면 브라우저 보안 정책 때문에 웹폰트가 로드되지 않을 수 있다. 로컬 서버로 확인한다.
- 문의 폼 전송은 PHP가 필요해 위 Python 서버에서는 동작하지 않는다(오류 화면이 뜬다). 화면·검증만 로컬에서 보고, 실제 전송은 운영 서버에서 확인한다.
- 수정 후 한국어 7개 + 영어 7개 페이지를 데스크톱(1440px)과 모바일(375px)에서 확인하고, 콘솔 오류가 없는지 본다. 언어 선택 링크가 같은 페이지의 다른 언어판으로 가는지도 확인한다.

## 배포

- **main 브랜치에 push하면 호스팅(Hostinger, wedoax.com)에 자동 반영된다.** 즉 push = 바로 공개. push 전에 로컬 서버로 한국어·영어 페이지를 모두 확인한다.
- 빌드 단계가 없으므로 저장소 루트가 그대로 사이트 루트(`public_html`)가 된다.
- `CNAME`, `.nojekyll`은 GitHub Pages용 파일로 Hostinger에서는 쓰이지 않는다(있어도 무해).
- `agency/` 폴더 = 서브도메인 **agency.wedoax.com**(문서 루트 `public_html/agency`). 메인 사이트와 별개인 정적 서비스 소개 사이트(포트폴리오 샘플)로, 원본은 `WEDOAX/Web Agency Team/projects/261217-WEDOAX-portfolio-II/05_build`. 메인 사이트의 헤더·푸터 14개 파일 규칙과 `?v=` 캐시 버전은 이 폴더와 따로 관리한다(agency의 CSS·JS를 바꾸면 `agency/index.html`의 `?v=`만 올린다).
