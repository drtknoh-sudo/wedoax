# wedoax.com

위두에이엑스(WEDOAX) · AIDX Modeling Studio 공식 웹사이트.
인공지능 전환(AX) 컨설팅과 구축·외주 대행을 소개하는 정적 웹사이트입니다.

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
- [ ] 문의 폼 수신 주소 연결 — 현재는 데모 모드라 **전송되지 않습니다** (`contact.html`, `en/contact.html`의 `data-endpoint`)
- [ ] 개인정보처리방침 페이지 필요 여부 확인
- [ ] 대표 프로필 사진 추가 (`about.html`, `en/about.html`)

## 라이선스

- 코드와 콘텐츠: © 2026 위두에이엑스. All rights reserved.
- Pretendard 서체: SIL Open Font License 1.1 (`assets/fonts/Pretendard-OFL.txt`)
