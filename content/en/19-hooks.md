# 19. Hooks — Protect Your Work

> What if AI runs `rm -rf` or `git push --force` and wipes your history? With Hooks configured, **that can never happen.**

---

## Why you need Hooks

Claude Code is powerful. It creates, edits, deletes files, and runs Git commands. During vibe coding, these things actually happen:

- `rm -rf` wipes your entire project folder
- `git reset --hard` destroys all uncommitted work
- `git push --force` overwrites your teammates' code
- `DROP TABLE` deletes your database

**Hooks automatically block dangerous commands before Claude executes them.** Not relying on the LLM's "judgment" — blocking with code, 100% guaranteed.

---

## What are Hooks?

**Hooks** are shell commands that execute automatically when specific events occur in Claude Code.

| Event | When it fires | Common use |
|-------|--------------|------------|
| `PreToolUse` | **Before** a tool executes | Block dangerous commands |
| `PostToolUse` | Right after a tool **succeeds** (failures fire `PostToolUseFailure`) | Auto-format, log activity |
| `Stop` | When Claude finishes responding | Completion notification |
| `Notification` | When Claude sends a notification | Desktop alerts |
| `SessionStart` | When a session starts or resumes | Inject context |
| `UserPromptSubmit` | When you submit a prompt | Pre-process input |
| `PreCompact` | Before context compaction | Preserve critical info |
| `PreSkillShellCommand` | Before a shell command runs while a skill or command loads (v2.1.332) | Block shell commands inside skills (`PreToolUse` doesn't fire for these) |
| `Interrupt` | When a turn is interrupted (v2.1.335) | See whether a person, another session, or the system stopped it |

> Key: `exit 0` = allow, `exit 2` = **block** (stderr message is sent to Claude)
>
> This table lists common beginner events; the full list (30+) is in the [official Hooks docs](https://code.claude.com/docs/en/hooks).

Here's when each event fires across a full session, at a glance:

<img src="/images/hooks-lifecycle.svg" alt="Lifecycle diagram showing when each Hook event fires from session start to end" style={{width:'100%', maxWidth:'560px', display:'block', margin:'1rem auto', borderRadius:'12px'}} />

*Image source: [Claude Code official docs](https://code.claude.com/docs)*

---

## Where to configure

| Location | Scope | Shareable |
|----------|-------|-----------|
| `~/.claude/settings.json` | All your projects | No |
| `.claude/settings.json` | Current project | Yes (commit to Git) |
| `.claude/settings.local.json` | Current project | No |

> The `/hooks` command is a read-only browser of your configured hooks, showing where each one comes from (which settings file or plugin). To set hooks up, edit your settings file as in the examples below; edits made while Claude Code is running are usually picked up automatically.

---

## Essential Hook 1: Safety Hook — Block Dangerous Commands

**This single hook prevents most disasters.**

### Step 1: Create the script

Create `~/.claude/hooks/block_dangerous.py`:

```python
#!/usr/bin/env python3
"""Safety Hook — automatically block dangerous commands"""
import json, re, sys

BLOCKED_PATTERNS = [
    # Block file deletion — use trash instead (recoverable)
    # ⚠️ This is a broad rule that blocks any command containing "rm".
    #    It can catch the string "rm" inside a search command or a
    #    legitimate rm inside a script — narrow the pattern or drop this
    #    line if it gets in your way.
    (r"\brm\s+", "Use trash instead of rm (brew install trash)"),
    (r"\bunlink\s+", "Use trash instead of unlink"),

    # Block Git history destruction
    (r"git\s+reset\s+--hard", "git reset --hard destroys uncommitted work"),
    (r"git\s+push\s+.*--force", "git push --force overwrites remote history"),
    (r"git\s+push\s+.*-f\b", "git push -f overwrites remote history"),
    (r"git\s+clean\s+-.*f", "git clean -f permanently deletes untracked files"),
    (r"git\s+checkout\s+\.\s*$", "git checkout . discards all changes"),
    (r"git\s+stash\s+drop", "git stash drop permanently deletes a stash"),
    (r"git\s+branch\s+-D", "git branch -D force-deletes a branch"),

    # Block database destruction
    (r"DROP\s+(DATABASE|TABLE)", "DROP permanently deletes data"),
    (r"TRUNCATE\s+TABLE", "TRUNCATE deletes all data"),
]

data = json.load(sys.stdin)
if data.get("tool_name") != "Bash":
    sys.exit(0)

command = data.get("tool_input", {}).get("command", "")
for pattern, reason in BLOCKED_PATTERNS:
    if re.search(pattern, command, re.IGNORECASE):
        print(f"Blocked: {reason}", file=sys.stderr)
        sys.exit(2)

sys.exit(0)
```

### Step 2: Make it executable

Run in your terminal:

```bash
chmod +x ~/.claude/hooks/block_dangerous.py
```

### Step 3: Register the hook

Add to `~/.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "python3 ~/.claude/hooks/block_dangerous.py"
          }
        ]
      }
    ]
  }
}
```

> ⚠️ If the hook script's path is wrong or the script crashes, by default the command is **not blocked and runs anyway.** To block the action when the hook fails or times out, add `"onFailure": "block"` to the hook (v2.1.295).
>
> ```json
> {
>   "type": "command",
>   "command": "python3 ~/.claude/hooks/block_dangerous.py",
>   "onFailure": "block"
> }
> ```

### How it works

When Claude tries to run `rm -rf node_modules`:

1. `PreToolUse` event fires → `block_dangerous.py` runs
2. The command matches the `rm` pattern
3. Script exits with code `2` → **blocked** + "Use trash instead" message sent to Claude
4. Claude receives the message and runs `trash node_modules` instead

<img src="/images/hook-resolution.svg" alt="How multiple hook outcomes are combined into a final allow/block decision" style={{width:'100%', borderRadius:'12px', margin:'1rem 0'}} />

*Image source: [Claude Code official docs](https://code.claude.com/docs)*

> **trash** sends files to the system trash so you can recover from mistakes. Install with `brew install trash` (macOS) or `npm install -g trash-cli`.

### Adding more blocked patterns

Add entries to the `BLOCKED_PATTERNS` list:

```python
# Example: block chmod 777
(r"chmod\s+777", "chmod 777 is a security risk"),

# Example: block SSH to production
(r"ssh\s+.*prod", "Production server access blocked"),
```

---

## Essential Hook 2: Completion Notification

Get notified with a sound when Claude finishes. Never miss it while vibe coding in another window.

### macOS — System sounds

```json
{
  "hooks": {
    "Stop": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Glass.aiff"
          }
        ]
      }
    ],
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Frog.aiff"
          }
        ]
      }
    ]
  }
}
```

> Use **different sounds** for `Stop` vs `Notification` to tell "done" from "needs attention" by ear.

> Set the `Notification` `matcher` to a notification type to pick which ones you get, such as `permission_prompt` (a permission prompt with no input for about 6 seconds) or `idle_prompt` (no input for about 60 seconds after Claude finishes). For an immediate alert on permission requests, use the `PermissionRequest` event instead.

Browse available macOS system sounds:

```bash
ls /System/Library/Sounds/
```

### macOS — Desktop notification popup

Show a notification popup instead of (or in addition to) sound:

```json
{
  "type": "command",
  "command": "osascript -e 'display notification \"Task complete\" with title \"Claude Code\"'"
}
```

> No popup? `osascript` notifications go through the built-in Script Editor app, and if Script Editor lacks notification permission the command fails silently. Run `osascript -e 'display notification "test"'` once in Terminal, then turn on notifications for **Script Editor** in **System Settings > Notifications**.

### Linux

```json
{
  "type": "command",
  "command": "notify-send 'Claude Code' 'Task complete'"
}
```

---

## Combined setup

Safety Hook + completion notification in one `settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "python3 ~/.claude/hooks/block_dangerous.py"
          }
        ]
      }
    ],
    "Stop": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Glass.aiff"
          }
        ]
      }
    ],
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Frog.aiff"
          }
        ]
      }
    ]
  }
}
```

> If you already have a `settings.json`, just add or merge the `hooks` key. Use `/hooks` to verify.

---

<details>
<summary>More examples: Additional Hook use cases</summary>

### Protect sensitive folders

This example blocks **Edit and Write calls** targeting the project's `customers/` and `invoices/` directories. It requires `python3` and normalizes absolute/relative paths, `..`, and symlinks before comparing them. Protected directories are rooted at the environment's `CLAUDE_PROJECT_DIR`.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "python3 -c 'import json, os, sys; from pathlib import Path; data = json.load(sys.stdin); cwd = Path(data.get(\"cwd\") or os.getcwd()); root = Path(os.environ.get(\"CLAUDE_PROJECT_DIR\") or cwd).resolve(); raw = Path(data[\"tool_input\"][\"file_path\"]); target = (raw if raw.is_absolute() else cwd / raw).resolve(); protected = [(root / name).resolve() for name in (\"customers\", \"invoices\")]; blocked = any(target == folder or folder in target.parents for folder in protected); sys.stderr.write(\"Blocked: sensitive folder\\n\" if blocked else \"\"); sys.exit(2 if blocked else 0)' || exit 2"
          }
        ]
      }
    ]
  }
}
```

> This hook does not block writes through Bash, MCP, or other editing tools, and cannot prevent paths from changing between the check and the actual write. It is an additional safeguard, not an OS security boundary. Use execution permissions, sandboxing, and isolation for real protection. Command errors also block the call, so test it in a disposable folder first.

### Auto-inject context on session start

```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "cat ~/work-rules.txt"
          }
        ]
      }
    ]
  }
}
```

### Prompt-based hooks (advanced)

For decisions requiring judgment, use `type: "prompt"`:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "prompt",
            "prompt": "Check if all tasks are complete. If not, continue working."
          }
        ]
      }
    ]
  }
}
```

</details>

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Hook not firing | Run `/hooks` to confirm it appears; check matcher casing |
| Script not executing | Run `chmod +x` to add execute permission |
| Hook JSON output ignored (no error) | Wrap `echo` in `~/.zshrc` with an interactive shell check; look for `Hook output does not start with` in the `claude --debug` log |
| All file edits blocked | Check the `exit 2` condition in your `PreToolUse` hook |

Debug: `claude --debug` or `Ctrl+O` to see hook execution logs. To write the log to a known file, use `claude --debug-file /tmp/claude.log`; if already running, use `/debug` in the session.

---

## One-line summary

> **Safety Hook + Completion Notification** — just these two make vibe coding dramatically safer and smoother. Prevent the `rm` disaster before it happens.

Next section: package repeatable workflows into Skills.
