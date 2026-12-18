---
name: find
description: Research Hub에서 동료의 관련 작업을 찾는다. 사용자가 hub에서 찾아 달라고 하거나 누가 무엇을 했는지 물을 때 쓴다. 찾을 내용을 인자로 넘긴다.
context: fork
model: haiku
allowed-tools: Bash(git -C:*), Bash(git clone:*), Read, Grep, Glob
---
찾을 내용: $ARGUMENTS

hub 주소: https://github.com/yongsung-kil/hub.git
화면 주소: https://yongsung-kil.github.io/hub/

- 1. hub 복사본을 최신으로 받음: `git -C ~/.research-hub/repo pull --rebase`. 실패하면 `git clone {hub 주소} ~/.research-hub/repo`
- 2. 주제 찾기: Grep 도구로 ~/.research-hub/repo/people 아래의 README.md 에서 찾는 단어를 검색. 나오지 않으면 뜻이 같은 다른 단어로 한 번 더 찾음
- 3. 찾은 주제 폴더마다 Glob 도구로 `*.md` 를 모두 나열하고, 파일마다 Read 도구로 앞 15줄(머리말)만 읽음. 검색에 나오지 않은 파일도 읽음. 본문은 질문에 답하는 데 필요한 글만 읽음
- 4. 더 필요하면 글 머리말의 prev와 related를 따라가고, 주제 README의 repo와 글의 commits로 원본 commit을 읽음
- 5. 30줄 이내로 답함. 주제마다 사람(author), 현재 결론(README의 summary), 주제의 화면 주소를 적고, 그 아래에 글마다 date, title, summary, commit id 앞 7자, 글의 화면 주소를 한 줄로 적음

답할 때 지킬 것:

- commit id는 글 머리말의 commits 값. hub repo 자체의 git log는 보지 않음
- 주제의 화면 주소: 화면 주소 + `people/{계정}/{주제}/`
- 글의 화면 주소: 주제의 화면 주소 + 파일 이름 (`.md` 는 `.html` 로 바꿈)
- 찾은 주제 폴더의 글은 실험 글과 정리 글을 빠짐없이 적음
- 파일을 찾고 읽을 때는 Grep, Glob, Read 도구를 씀 (shell의 grep, cat, head는 쓰지 않음)
- 찾은 내용만 적음. 작업 과정은 적지 않음. 찾지 못했으면 찾지 못했다고 답함
