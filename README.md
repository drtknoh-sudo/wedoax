# WEDOAX (위두에이엑스) · AIDX Modeling Studio

**공식 웹사이트: https://wedoax.com** (영어: https://wedoax.com/en/)

WEDOAX(위두에이엑스)는 AIDX Modeling Studio라는 브랜드로 일하는 인공지능 전환(AX) 컨설팅·구축 스튜디오입니다. AI가 맡을 일과 사람이 책임질 일을 나눠 중소기업·스타트업·개인사업자의 일하는 방식을 다시 설계·구축하고, 그 성과를 도입 전 기준선과 비교해 고객과 함께 검증합니다. 회사와 서비스 소개는 [About](https://wedoax.com/about.html), 자주 묻는 질문은 [FAQ](https://wedoax.com/faq.html), 문의는 [프로젝트 문의](https://wedoax.com/contact.html)에서 볼 수 있습니다.

WEDOAX is an AI transformation (AX) consulting and build studio in Korea, operating as AIDX Modeling Studio. Official website: https://wedoax.com/en/

---

이 저장소는 위 공식 웹사이트의 소스 코드입니다.

- 언어: 한국어(원본, 루트 `*.html`) / 영어(번역본, `en/*.html`) — 헤더 오른쪽 언어 선택 메뉴로 같은 페이지의 다른 언어판으로 이동
- 페이지: 홈 · About · Work · Insight · FAQ · 프로젝트 문의
- 기술: HTML / CSS / JavaScript (빌드 도구 없음)
- 서체: [Pretendard](https://github.com/orioncactus/pretendard) (SIL Open Font License 1.1)

Claude Code로 작업할 때는 [CLAUDE.md](CLAUDE.md)에 구조, 디자인 토큰, **한국어↔영어 동기화 규칙**, 남은 작업(TODO)이 정리되어 있습니다.

## 로컬에서 보기 / Claude Code로 작업하기

```bash
git clone https://github.com/drtknoh-sudo/wedoax.git
cd wedoax
python3 -m http.server 8000   # 브라우저에서 http://localhost:8000 (영어: /en/)
claude                        # 같은 폴더에서 Claude Code 실행 (CLAUDE.md를 자동으로 읽음)
```

## 배포

**main 브랜치에 push하면 Hostinger(wedoax.com)에 자동으로 반영됩니다.** push가 곧 공개이므로, push 전에 로컬에서 한국어·영어 페이지를 확인하세요.

```bash
git add -A
git commit -m "변경 내용"
git push
```

Hostinger 연결 위치: hPanel → 웹사이트 대시보드 → Advanced → Git (저장소 `drtknoh-sudo/wedoax`, 브랜치 `main`, 경로 `public_html`).

## 운영 전 체크리스트

- [ ] 대괄호 `[ ]` 자리표시자를 실제 정보로 교체 — 한국어·영어 모두 (푸터 회사 정보, 사례, 인사이트 날짜 등)
- [x] 문의 폼 수신 연결 — `contact.php`(PHP mail)로 drtk@wedoax.com에 발송. push 후 운영 사이트에서 실제 수신 1회 확인 필요
- [ ] 개인정보처리방침 페이지 필요 여부 확인
- [ ] 대표 프로필 사진 추가 (`about.html`, `en/about.html`)

## 라이선스

- 코드와 콘텐츠: © 2026 위두에이엑스. All rights reserved.
- Pretendard 서체: SIL Open Font License 1.1 (`assets/fonts/Pretendard-OFL.txt`)
