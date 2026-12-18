# Research Hub (예시)

동료들이 각자 repo에서 한 작업의 요약과 링크를 한곳에 모으는 hub의 예시다. 사내 git으로 옮겨서 쓰려고 만들었다.

- 화면: https://yongsung-kil.github.io/hub/
- 왜 이렇게 만들었는지와 확인할 것: [docs/지시서.md](docs/지시서.md)
- 지금 들어 있는 글(person1, person2, person3)과 요청은 화면 확인용 예시이고 실제 작업이 아님

## 쓰는 법

Claude Code에 아래 2줄을 한 번 입력해서 설치한다.

```
/plugin marketplace add https://github.com/yongsung-kil/hub.git
/plugin install hub@research-hub
```

| 하는 일 | 방법 |
|---|---|
| 올리기 | 개인 repo에서 Claude Code로 push하면 hub에 올릴지 묻는다. 직접 올릴 때는 `/hub:upload`, 정리 문서는 `/hub:upload 파일이름` |
| 찾기 | `/hub:find 찾을 내용`. 값싼 모델이 hub를 읽고 결과만 돌려준다 |
| 기능 요청 | `/hub:request 요청 내용` |

## 구조

```
people/{계정}/{주제}/      글. 주제 폴더의 README.md 가 카드 1장
requests/                  기능 요청 글
_data/updates.yml          업데이트 내역 (화면과 올릴 때의 안내가 함께 읽음)
RULES.md                   글 쓰는 규칙 (40줄 이내)
examples/                  예시 글 2개 (실험, 정리)
CLAUDE.md                  hub 폴더에서 Claude Code를 열었을 때의 안내
plugin/                    동료가 설치하는 plugin (skill 3개, push 뒤 질문)
.claude-plugin/            plugin 설치 주소 목록
index.html, people/index.html, guide/, updates/, _layouts/, _includes/, assets/, _config.yml     화면
docs/                      지시서 (왜 이렇게 만들었는지와 확인할 것)
```

글을 올린 사람은 markdown만 push한다. 카드, 목록, 글 화면은 GitHub Pages가 머리말(파일 맨 위 `---` 사이에 적는 값)을 읽어 다시 그린다.

## 사내로 옮길 때

- 1. 이 repo를 받아서 회사 git의 새 repo에 올림
- 2. 주소 고치기: `grep -rn "yongsung-kil" --exclude-dir=.git .` 로 나오는 곳이 전부 (plugin/skills 의 SKILL.md 3개, guide/index.html, .claude-plugin/marketplace.json, plugin/.claude-plugin/plugin.json, 이 README)
- 3. 예시 지우기: `people/person1`, `people/person2`, `people/person3`, `requests/` 의 글 3개
- 4. 회사 git에서 GitHub Pages 켜기 (main 브랜치의 맨 위 폴더)
- 5. [docs/지시서.md](docs/지시서.md)의 7절(사내에서 먼저 확인할 것)과 8절(확인한 것과 사내에서 확인할 것) 확인

## 관리자가 하는 일

- 규칙 추가: `RULES.md` 를 고치고 제목의 버전을 올린 뒤 `_data/updates.yml` 맨 위에 한 줄 추가. 동료가 다음에 올릴 때 바뀐 점이 안내됨
- plugin 수정: `plugin/.claude-plugin/plugin.json` 의 version을 올리고 `_data/updates.yml` 맨 위에 한 줄 추가
- 요청 처리: `requests/` 글의 status(요청, 진행 중, 반영됨, 보류)와 answer를 고침
