---
name: find
description: Research Hub에서 동료의 관련 작업을 찾는다. 사용자가 hub에서 찾아 달라고 하거나 누가 무엇을 했는지 물을 때 쓴다. 찾을 내용을 인자로 넘긴다.
context: fork
model: haiku
---
찾을 내용: $ARGUMENTS

hub 주소: https://github.com/yongsung-kil/hub.git
화면 주소: https://yongsung-kil.github.io/hub/

- 1. hub 복사본(~/.research-hub/repo)을 최신으로 받음 (`git pull --rebase`). 없으면 hub 주소에서 clone
- 2. people/*/*/README.md 의 머리말(tags, title, summary)에서 grep으로 주제를 찾음. 나오지 않으면 뜻이 같은 다른 단어로 한 번 더 찾음
- 3. 찾은 주제 폴더의 글은 머리말만 먼저 읽고, 필요한 글만 본문을 읽음
- 4. 더 필요하면 prev와 related를 따라가고, repo와 commits로 원본 commit을 읽음
- 5. 30줄 이내로 답함: 사람별로 결론 한 줄, 글의 화면 주소, commit id. 찾지 못했으면 찾지 못했다고 답함
