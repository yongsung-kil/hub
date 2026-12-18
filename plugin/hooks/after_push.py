"""push 뒤에 hub에 올릴지 묻도록 Claude에게 한 줄을 전달한다.

Claude Code가 push 명령을 실행한 뒤 이 스크립트를 부른다. 입력은 stdin의 JSON이고,
출력한 글은 사용자가 아니라 Claude에게 전달된다. 묻지 않을 때는 아무것도 출력하지 않는다.
"""
import json
import os
import re
import subprocess
import sys

HOME = os.path.join(os.path.expanduser("~"), ".research-hub")


def norm(path):
    return os.path.normcase(os.path.normpath(path))


def repo_root(cwd):
    try:
        out = subprocess.run(
            ["git", "-C", cwd, "rev-parse", "--show-toplevel"],
            capture_output=True, timeout=5,
        ).stdout
        return out.decode("utf-8", "replace").strip()
    except Exception:
        return ""


def is_hub(root):
    """hub 자신에 push한 경우는 묻지 않는다."""
    if norm(root) == norm(os.path.join(HOME, "repo")):
        return True
    try:
        with open(os.path.join(root, ".claude-plugin", "marketplace.json"), encoding="utf-8") as f:
            return json.load(f).get("name") == "research-hub"
    except Exception:
        return False


def skipped(root):
    """사용자가 「이 repo는 묻지 않기」를 선택한 repo인지 확인한다."""
    try:
        with open(os.path.join(HOME, "skip"), encoding="utf-8") as f:
            return any(norm(line.strip()) == norm(root) for line in f if line.strip())
    except Exception:
        return False


def main():
    try:
        data = json.loads(sys.stdin.buffer.read().decode("utf-8"))
    except Exception:
        return
    command = (data.get("tool_input") or {}).get("command") or ""
    if not re.search(r"\bgit\b.*\bpush\b", command):
        return
    root = repo_root(data.get("cwd") or os.getcwd())
    if not root or is_hub(root) or skipped(root):
        return
    message = (
        "push 완료 (repo: %s). 사용자에게 「hub에 올릴까요? 올림 / 나중에 / 이 repo는 묻지 않기」를 물을 것. "
        "올림이면 hub:upload skill을 실행하고, 묻지 않기면 ~/.research-hub/skip 에 이 repo 경로를 한 줄 추가할 것." % root
    )
    # 한글이 깨지지 않게 ASCII로만 출력한다 (json이 한글을 \uXXXX 로 바꿈)
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PostToolUse", "additionalContext": message}}))


if __name__ == "__main__":
    main()
