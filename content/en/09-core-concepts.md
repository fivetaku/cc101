# 09. Understanding Core Concepts

> Understanding how Claude Code works helps you use it far more effectively.

---

## How Does Claude Code Work?

Claude Code is not just a chatbot. When you give it a task, it acts as an **Agent** — it plans, reads files, edits code, and verifies results on its own.

This process is called the **Agentic Loop**.

<img src="/images/agentic-loop.svg" alt="The agentic loop: prompt → gather context → act → verify, repeated" style={{width:'100%', borderRadius:'12px', margin:'1rem 0'}} />

*Image source: [Claude Code official docs](https://code.claude.com/docs)*

```
Your instruction
     ↓
1. Gather Context
   - Read files, search code, understand current state
     ↓
2. Take Action
   - Edit files, run commands, search the web
     ↓
3. Verify Results
   - Run tests, check for errors, revise if needed
     ↓
Task complete (or loop back to step 1)
```

For example, if you say "fix the failing tests," Claude Code will:
1. Run the test suite to see what's failing
2. Find and read the relevant source files
3. Edit the code to fix the issue
4. Run the tests again to confirm they pass

All of this happens **automatically**.

---

## 5 Core Concepts

### 1. Context — Claude's Working Memory

**Context** is everything Claude Code is currently "holding in mind": conversation history, file contents it has read, command outputs, CLAUDE.md instructions, and more.

<img src="/images/context-loading.svg" alt="How CLAUDE.md and settings load into context at the start of a session" style={{width:'100%', borderRadius:'12px', margin:'1rem 0'}} />

*Image source: [Claude Code official docs](https://code.claude.com/docs)*

Context has a **token limit**. If a conversation gets very long or you load many large files, context can fill up. Claude Code handles this automatically by summarizing older content.

```
# See what's using context space
/context

# Compact the conversation (summarize older parts)
/compact

# Compact with a specific focus
/compact focus on the API changes
```

> **Tip**: Put important rules and project info in CLAUDE.md. It does take up context, but Claude reads it automatically at the start of every session and reloads it after compaction, so it isn't forgotten.

---

### 2. Tools — What Claude Can Actually Do

Claude Code doesn't just talk — it uses **tools** to take real actions.

| Tool Category | What Claude Can Do |
|---------------|-------------------|
| **File operations** | Read files, edit code, create files, rename and reorganize |
| **Search** | Find files by pattern, search content with regex, explore codebases |
| **Execution** | Run shell commands, start servers, run tests, use git |
| **Web** | Search the web, fetch documentation, look up error messages |
| **Code intelligence** | Detect type errors after edits, jump to definitions, find references |

---

### 3. Permissions — Control What Claude Is Allowed to Do

Claude Code is powerful, so you have full control over **what it's allowed to do**.

Reading files is allowed by default. Whether file edits and shell commands ask every time depends on the permission mode. If you haven't set one, the terminal and VS Code start in Auto mode, where actions the classifier judges safe run without asking (v2.1.284).

There are three permission rule types:

| Rule | Behavior |
|------|----------|
| **Allow** | Claude proceeds without asking |
| **Ask** | Claude asks for your approval before acting |
| **Deny** | Claude never performs this action |

```
# View and manage permissions
/permissions
```

> **Priority order**: Deny > Ask > Allow. Deny rules always win.

---

### 4. Memory — Remembering Projects with CLAUDE.md

Claude Code doesn't remember previous sessions. But if you create a **CLAUDE.md** file, Claude reads it automatically at the start of every session to maintain project context.

Think of CLAUDE.md as a **standing instruction sheet** for Claude.

| File Location | Scope |
|---------------|-------|
| `./CLAUDE.md` | Current project only (shareable with team via git) |
| `~/.claude/CLAUDE.md` | All your projects (global preferences) |
| `./CLAUDE.local.md` | Personal project-specific settings (not committed to git) |

> The full hierarchy (including managed org files) is covered in **[11. Mastering CLAUDE.md](#11-claude-md)**.

---

### 5. Session — From Start to Finish

A **session** is one continuous Claude Code conversation from when you launch it to when you exit.

- Starting a new session clears previous conversation history (CLAUDE.md is always preserved)
- Everything done during a session is saved

```bash
# Resume the most recent session
claude --continue

# Choose from recent sessions to resume
claude --resume

# Fork a session to try a different approach
claude --continue --fork-session
```

---

## "Why Does Claude Sometimes Pause and Ask for Confirmation?"

When Claude Code stops and asks for your approval, that's an **intentional safety feature**.

Before modifying files or running commands, it checks that the action is what you intended — especially important for hard-to-reverse operations like deleting files or deploying code.

---

## 4 Permission Modes Every Beginner Should Know

Press `Shift+Tab` to cycle through permission modes. With no mode set, sessions **start in Auto**; if Auto isn't available, they start in Manual.

| Mode | Behavior | Best For |
|------|----------|----------|
| **Manual (`default`)** | Asks before file edits and shell commands | When you're new or working on critical tasks |
| **Accept edits** | Automatically accepts file edits; still asks for shell commands | When you want to move faster on coding tasks |
| **Auto** | A classifier reviews actions; some actions still require consent | Default starting mode for terminal and VS Code sessions with no mode set |
| **Plan Mode** | Read-only — analyzes but never modifies anything | When you want to review the plan before committing |

### How to Switch Modes

```
# Press Shift+Tab in the terminal to cycle through modes:
# From Auto, the first press goes to Manual, then Manual → Accept edits → Plan
# Available modes depend on model, account, and administrator settings

# Or enter Plan Mode directly
/plan
```

### Mode Comparison Example

```
"Delete all console.log statements from every JavaScript file"

Manual mode:
  → Asks "Can I modify this file?" before each file edit

Accept edits mode:
  → Edits files automatically; still asks before running git commit

Plan mode:
  → Shows "I plan to remove line 42 in src/utils.js" — but makes no actual changes
```

> **Recommendation**: Sessions start in Auto, but at first switch to **Manual mode** with `Shift+Tab` to observe what Claude does. Move to **Accept edits** or **Auto** once you're comfortable. To always start in Manual, set `permissions.defaultMode` to `"default"` in `settings.json`.

---

## Checkpoints: You Can Always Undo

Before editing any file, Claude Code **automatically takes a snapshot** of the current state.

If something goes wrong:
- With the input box empty, press `Esc` twice or type `/rewind` → the **rewind menu** opens, and you choose the point to return to and the scope (code / conversation / both) to restore
- Or just tell Claude: "undo what you just did"

> Note: a file changed only by terminal commands (bash), never by Claude's file editing tools, is not restored by rewind. This is covered in more detail in [17. Useful Features](#17-useful-features).

---

## Next Steps

Next, learn about sandboxing and Auto Mode. CLAUDE.md follows in Section 11.

→ **[11. Mastering CLAUDE.md](#11-claude-md)**

Auto and Accept edits are different: Auto uses a classifier; Accept edits automatically allows file edits. VS Code's "Edit automatically" is now called "Accept edits", as in the desktop app and the terminal (v2.1.335). Older models such as Haiku 4.5 do not support Auto. See [official permission modes](https://code.claude.com/docs/en/permission-modes).
