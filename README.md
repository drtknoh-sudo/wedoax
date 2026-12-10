# wedoax.com

위두에이엑스(WEDOAX) · AIDX Modeling Studio 공식 웹사이트.
인공지능 전환(AX) 컨설팅과 구축·외주 대행을 소개하는 정적 웹사이트입니다.

- 페이지: 홈 · About · Work · Insight · FAQ · 프로젝트 문의
- 기술: HTML / CSS / JavaScript (빌드 도구 없음)
- 서체: [Pretendard](https://github.com/orioncactus/pretendard) (SIL Open Font License 1.1)

Claude Code로 작업할 때는 [CLAUDE.md](CLAUDE.md)에 구조, 디자인 토큰, 남은 작업(TODO)이 정리되어 있습니다.

## 로컬에서 보기 / Claude Code로 작업하기

```bash
git clone https://github.com/drtknoh-sudo/wedoax.git
cd wedoax
python3 -m http.server 8000   # 브라우저에서 http://localhost:8000
claude                        # 같은 폴더에서 Claude Code 실행 (CLAUDE.md를 자동으로 읽음)
```

수정 후 반영:

```bash
git add -A
git commit -m "변경 내용"
git push
```

## 배포 (GitHub Pages)

1. 저장소 → **Settings → Pages**
2. Source: **Deploy from a branch**, Branch: **main / (root)** 선택 후 저장
3. 몇 분 뒤 `https://drtknoh-sudo.github.io/wedoax/` 에서 확인 (도메인 연결 전)

### wedoax.com 도메인 연결

- 저장소 루트의 `CNAME` 파일에 `wedoax.com`이 들어 있습니다.
- 도메인 DNS 설정에서 GitHub Pages를 가리키도록 레코드를 추가합니다.
  - 루트 도메인(wedoax.com): A 레코드 4개 — `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - www: CNAME → `drtknoh-sudo.github.io`
  - 값은 바뀔 수 있으니 [GitHub 공식 문서](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)에서 최신 값을 확인하세요.
- Settings → Pages 에서 Custom domain에 `wedoax.com` 입력 후 **Enforce HTTPS** 체크.

> GitHub Pages가 아닌 곳(Netlify, Vercel, Cloudflare Pages 등)에 배포한다면 `CNAME` 파일은 지워도 됩니다.

## 운영 전 체크리스트

- [ ] 대괄호 `[ ]` 자리표시자를 실제 정보로 교체 (푸터 회사 정보, 사례, 인사이트 날짜 등)
- [ ] 문의 폼 수신 주소 연결 — 현재는 데모 모드라 **전송되지 않습니다** (`contact.html`의 `data-endpoint`)
- [ ] 개인정보처리방침 페이지 필요 여부 확인
- [ ] 대표 프로필 사진 추가 (`about.html`)

## 라이선스

- 코드와 콘텐츠: © 2026 위두에이엑스. All rights reserved.
- Pretendard 서체: SIL Open Font License 1.1 (`assets/fonts/Pretendard-OFL.txt`)
