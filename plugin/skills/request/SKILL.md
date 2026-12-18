---
name: request
description: Research Hub에 기능을 요청한다. 사용자가 hub에 바라는 기능이나 고칠 점을 말할 때 쓴다.
---
hub 주소: https://github.com/yongsung-kil/hub.git
화면 주소: https://yongsung-kil.github.io/hub/updates/

- 1. hub 복사본을 최신으로 받음: `git -C ~/.research-hub/repo pull --rebase`. 실패하면 `git clone {hub 주소} ~/.research-hub/repo`
- 2. requests/ 에 비슷한 요청이 있으면 알려 주고 그래도 올릴지 확인받음
- 3. requests/{YYYY-MM-DD}_{제목}.md 를 만듦. 머리말: title, author(~/.research-hub/me 의 표시 이름), date, status: 요청. 본문에 요청 내용
- 4. 확인받고 commit, push. 올린 뒤 화면 주소를 알려 줌
