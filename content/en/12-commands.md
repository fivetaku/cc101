# 12. Command Reference

> A complete quick-reference for every command you need when using Claude Code.

---

## Three Types of Commands

Claude Code commands fall into three categories.

| Type | Where to type | Example |
|------|--------------|---------|
| **CLI commands** | Terminal (outside Claude Code) | `claude`, `claude --version` |
| **Slash commands** | Inside a session | `/help`, `/compact` |
| **Keyboard shortcuts** | Inside a session | `Ctrl+C`, `Shift+Enter` |

---

## CLI Commands (Typed in the Terminal)

These commands launch or control Claude Code from your terminal prompt.

### Basic Launch Commands

| Command | Description | Example |
|---------|-------------|---------|
| `claude` | Start interactive mode | `claude` |
| `claude "question"` | Start with an initial prompt | `claude "explain this project"` |
| `claude -p "question"` | Print response and exit (good for scripting) | `claude -p "explain this function"` |
| `claude -c` | Continue the most recent conversation in the current directory | `claude -c` |
| `claude --version` or `claude -v` | Show installed version | `claude -v` |
| `claude --help` | Show help | `claude --help` |
| `claude update` | Update to the latest version | `claude update` |
| `claude purge [path]` | Delete a project's local Claude Code data on this computer (transcripts, prompt history, etc.). Preview with `--dry-run` (v2.1.288; formerly `claude project purge`) | `claude purge ~/work/repo --dry-run` |

### Specifying a Model

```bash
# Start with a model alias (alias resolution depends on provider and admin settings)
claude --model opus
claude --model sonnet
claude --model haiku
claude --model fable   # highest-tier model (availability depends on your plan)
```

### Useful Startup Options

```bash
# Start in Plan Mode (read-only — Claude plans but doesn't edit files)
claude --permission-mode plan

# Resume a named session
claude --resume my-session-name

# Pick a session from an interactive list
claude --resume
```

> **Tip**: Just type `claude` to get started. Learn the other flags as you need them.

---

## Slash Commands (Typed During a Session)

Type `/` at the prompt inside Claude Code to access built-in commands.

### Most Useful Slash Commands

| Command | Description |
|---------|-------------|
| `/help` | Show all available commands. `/help <command>` shows one command's usage (v2.1.326); the lists are searchable (v2.1.336) |
| `/compact` | Compress the conversation (essential for long sessions!) |
| `/clear` | Start a new conversation with empty context. Reopen the previous one with `/resume` |
| `/usage` | Check session cost + plan usage + activity stats (`/cost` and `/stats` are aliases of this command) |
| `/model` | Change the AI model |
| `/permissions` | View and manage tool permissions |
| `/memory` | Edit CLAUDE.md memory files |
| `/quit` or `/exit` | Exit Claude Code |
| `/plan` | Enter Plan Mode |
| `/init` | Generate a CLAUDE.md file for the project |
| `/doctor` (`/checkup`) | Diagnose setup and suggest fixes; asks before changes. `/doctor prompt-audit` checks CLAUDE.md and other instruction files |
| `/effort` | Adjust effort (thinking depth). Ultracode is a separate toggle here (Tab, or `/effort ultracode on`, v2.1.284) |
| `/tasks` (`/bashes`) | View and manage background work, including scheduled tasks, `/loop`, the goal, and forks (v2.1.329) |
| `/code-review` | Find bugs and CLAUDE.md violations in your branch's changes (v2.1.328) |
| `/simplify` | Find and apply reuse, simplification, and efficiency cleanups (does not look for bugs) |
| `/mcp` | Manage MCP server connections. `/mcp reconnect all` retries every failed server at once (v2.1.284) |
| `/theme` | Change the color theme |
| `/branch [name]` | Clone the current conversation into an independent branch — the original stays available via `/resume` (great for experiments) |
| `/fork <directive>` | Copy this conversation into a separate background session |
| `/context` | Visualize context-window token usage |
| `/rename [name]` | Name the current session (resume with `--resume name`) |
| `/resume [session]` | Resume a conversation by ID or name, or pick one from the list |
| `/btw [question]` | Ask a side question about the current session without adding it to the conversation |
| `/feedback` | Send feedback / a bug report to Anthropic (`/bug` is the same command) |
| `/login` | Log in to Anthropic account |
| `/logout` | Log out of Anthropic account |
| `/rewind` (`/checkpoint`, `/undo`) | Restore conversation and code to a previous point, or summarize from a selected message |

### How to Use Slash Commands

```
> /compact
→ Compresses the conversation to free up context

> /compact focus on code changes only
→ You can give compaction instructions

> /model
→ Opens the model picker
```

> **Tip**: Type `/` alone to see an autocomplete list of all available commands.

---

## Conversation Branching & Experiment Strategy

Use these features when you want to change direction mid-conversation or try a risky experiment safely.

### `/branch` — Experiment While Keeping the Original

Switches to a branch that clones the current conversation. Create a branch before attempting a complex refactor or structural change, and if it fails you can return to the original conversation with `/resume`.

```
> /branch experiment
→ Switches to a branch with the current conversation state intact
→ The original conversation is preserved (return with /resume)
```

**Use it when**
- You want to try one of several implementation approaches first
- You're tempted to try "what if I fixed it this way" but worried about failing
- You want to compare different approaches to the same problem

### `/fork` — A Background Helper That Inherits the Conversation

Copies the conversation into a **separate background session** while you keep working here. With a prompt it starts immediately; without one it waits in agent view. Use `/subtask` instead when you want a subagent to report its result back into this conversation.

```
> /fork Write up everything we've discussed so far as a document
→ Runs separately in the background while you keep working
→ Inspect the copied session's progress and result in agent view
```

`/branch` switches you onto a branch yourself; `/fork` hands a branch off to another worker.

### `/context` — Check Context Usage

```
> /context
→ [■■■■■■■□□□] 70% used
```

Visually shows what percentage of the context window your current conversation is using. When it's over 80%, consider `/compact` (compress) or `/clear` (reset).

### `/rename` — Name a Session

Name an important work session so you can easily resume it later.

```
> /rename competitor-research-feb

# Later, resume from the terminal
$ claude --resume competitor-research-feb
```

---

## Keyboard Shortcuts

Control Claude Code quickly without leaving the keyboard.

### Essential Shortcuts

| Shortcut | Description |
|----------|-------------|
| `Ctrl+C` | Cancel the current operation (stop Claude mid-task) |
| `Ctrl+D` | Exit Claude Code |
| `Ctrl+L` | Redraw the screen (input and conversation history are kept; use when the display is garbled) |
| `Ctrl+R` | Search through command history |
| `Ctrl+G` | Open current input in your default text editor |
| `Ctrl+T` | Toggle Claude's to-do checklist (background work is in `/tasks`) |

### Input Shortcuts

| Shortcut | Description |
|----------|-------------|
| `Shift+Enter` | Insert a newline (for multi-line prompts) |
| `Option+Enter` (macOS) | Insert a newline (after setting Option as Meta in your terminal) |
| `Ctrl+J` | Insert a newline (works in any terminal without configuration) |
| `\` + `Enter` | Insert a newline (works in all terminals) |
| `↑` / `↓` arrow keys | Navigate command history |
| `Esc` + `Esc` (double) | Opens the rewind menu — pick a point to restore conversation/code (when the input box is empty) |

### Mode Switching Shortcuts

| Shortcut | Description |
|----------|-------------|
| `Shift+Tab` | Select available permission modes (depends on account/model) |
| `Option+P` (macOS) / `Alt+P` | Switch model |
| `Option+T` (macOS) / `Alt+T` | Toggle thinking on supported models (cannot disable it on Opus 5.5) |
| `Ctrl+B` | Move a running task to the background |

> **macOS note**: Option-combo shortcuts like `Option+P` only work if your terminal is set to treat the Option key as Meta (in iTerm2: Settings → Profiles → Keys → set Option key to "Esc+"). `Option+T` works without any setup in recent versions.

---

## Top 5 Commands for Beginners

If you're just starting out, memorize these five first.

### 1. `/compact` — The Most Important Command

```
> /compact
```

As a session grows longer, Claude slows down and may forget earlier context. `/compact` compresses the conversation and restores performance. **Use it regularly during long work sessions.**

### 2. `Ctrl+C` — Stop Immediately

Press this whenever Claude is heading in the wrong direction or you realize you made a mistake in your prompt. It stops Claude immediately.

### 3. `/clear` — Start Fresh

```
> /clear
```

Use this when switching to a completely different task. It clears the current conversation context, not all saved session history.

### 4. `Shift+Enter` — Write Multi-Line Prompts

For detailed instructions that don't fit on one line, use `Shift+Enter` to add new lines.

```
(Example of multi-line input with Shift+Enter)
Create a login page with:
- Email and password fields
- Show/hide password toggle
- Login button with loading state
- Form validation with error messages
```

### 5. `/usage` — Check Your Usage

```
> /usage
```

Shows session cost, plan usage limits, and activity stats in one screen. Typing `/cost` or `/stats` opens the same screen. For subscription users, the session cost at the top (shown in dollars) is just a reference — look at the plan usage bar instead.

---

## Terminal Aliases (Shortcut Commands)

Instead of typing long commands every time, add short aliases to save time.

### macOS / Linux (zsh)

Add to `~/.zshrc`:

```bash
alias cc='claude'
alias ccp='claude --permission-mode plan'
alias ccr='claude --resume'
```

Then apply:

```bash
source ~/.zshrc
```

### Windows (PowerShell)

Add to `$PROFILE`:

```powershell
function cc { claude @args }
function ccp { claude --permission-mode plan @args }
function ccr { claude --resume @args }
```

Restart PowerShell to apply.

### What Each Alias Does

| Alias | Meaning | When to Use |
|-------|---------|-------------|
| `cc` | Basic start | Always |
| `ccp` | Start in Plan Mode | Review a plan before changes |
| `ccr` | Select and resume a session | Continue previous work |

> ⚠️ **Warning**: `--dangerously-skip-permissions` auto-approves all file edits, command execution, and other actions without asking. Do not put it in everyday aliases. Consider it only in a separately isolated container or VM.

---

## Quick Reference Card

```
Terminal (before starting):
  claude                 → Start
  claude -v              → Check version
  claude --help          → Help
  claude -c              → Continue last conversation
  claude --resume [name] → Resume a named session
  claude --add-dir [path]→ Include an extra directory
  claude purge [path]    → Delete a project's local data

Aliases (after setup):
  cc                  → claude (basic)
  ccp                 → start in Plan Mode
  ccr                 → select and resume a session

Inside a session:
  /help               → All commands (/help <command> → usage)
  /compact            → Compress conversation (use often!)
  /clear              → Reset conversation
  /branch [name]      → Create a conversation branch (original preserved)
  /fork <directive>   → Background branch task
  /context            → Check context usage
  /usage              → Check cost & usage (/cost, /stats same)
  /model              → Change model
  /effort             → Adjust effort (toggle Ultracode)
  /tasks              → View background work
  /code-review        → Bug review (cleanups: /simplify)
  /rename [name]      → Name the session
  /feedback           → Send feedback / bug report
  /quit               → Exit

Keyboard shortcuts:
  Ctrl+C              → Cancel current action
  Ctrl+D              → Exit
  Ctrl+B              → Move running task to background
  Shift+Enter         → New line in prompt
  ↑↓ arrows           → Navigate history
  Esc Esc             → Rewind menu (when input box is empty)
```


> **Version differences:** Separate-session `/fork` requires v2.1.212+. On v2.1.161–211 or with agent view disabled, it starts a forked subagent instead. From v2.1.221, the copy is instructed to create a worktree before code changes unless editing in place. `/branch` branches conversation, not filesystem state: it is not automatic isolation or rollback.

`/doctor` is now a setup-checkup skill that proposes changes after reporting findings; terminal `claude doctor` remains read-only installation diagnostics. [Official commands](https://code.claude.com/docs/en/commands)
