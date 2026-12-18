---
name: upload
description: 방금 한 작업이나 문서를 Research Hub에 올린다. 사용자가 hub에 올리자고 하거나 push 뒤 질문에 「올림」이라고 답했을 때 쓴다.
---
hub 주소: https://github.com/yongsung-kil/hub.git
화면 주소: https://yongsung-kil.github.io/hub/
이 plugin의 버전: 1.0.1

- 1. hub 복사본을 최신으로 받음: `git -C ~/.research-hub/repo pull --rebase`. 실패하면 `git clone {hub 주소} ~/.research-hub/repo`
- 2. 바뀐 점 안내: hub 복사본의 _data/updates.yml 에서 ~/.research-hub/seen 에 적힌 항목보다 위에 있는 항목을 사용자에게 보여 주고, 맨 위 항목의 date와 version을 seen에 적음. 위에 적힌 이 plugin의 버전이 hub 복사본의 plugin/.claude-plugin/plugin.json 의 version보다 낮으면 `claude plugin update hub@research-hub` 를 안내
- 3. hub 복사본의 RULES.md 와 examples/ 를 읽고 따름
- 4. 올릴 내용 수집: 지금 repo에서 마지막으로 올린 글(주제 README의 repo가 지금 repo의 주소인 주제에서 찾음)의 commits 이후의 commit, 이번 대화, 결과 파일. 인자로 파일을 받았으면 그 파일을 정리 글로 올림
- 5. 주제 폴더 정하기: people/{내 계정}/ 의 기존 주제를 보여 주고 선택받거나 새로 만듦. 처음이면 계정(GitHub 계정 이름)과 표시 이름을 묻고 ~/.research-hub/me 에 저장
- 6. 새 주제면 주제어 정하기: hub 복사본에서 `grep -h "^tags:" people/*/*/README.md` 로 이미 쓰인 주제어를 모아 개수와 함께 보여 주고 선택받음 (파일을 읽지 않고 grep 결과만 사용). 선택한 주제어를 쓰는 다른 사람의 글을 related 후보로 제안
- 7. 초안을 보여 주고 확인받음. 확인 전에는 올리지 않음
- 8. 파일을 추가하고 commit, push. 거절되면 `git pull --rebase` 뒤 한 번 더 시도
- 9. 올린 글의 화면 주소를 알려 줌: 주제는 화면 주소 + `people/{계정}/{주제}/`, 글은 거기에 파일 이름을 붙이고 `.md` 를 `.html` 로 바꿈. 화면에 나타나기까지 1-2분이 걸린다고 알려 줌
