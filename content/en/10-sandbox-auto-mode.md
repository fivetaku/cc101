# 10. Sandboxing & Auto Mode — Fewer Permission Prompts

> Tired of approving every Y/N prompt? There are three ways to cut down on confirmations, step by step.

---

## Why does it keep asking?

When Claude Code pauses before editing a file or running a command to ask "Is this okay?", that's not a bug — it's a <strong>safeguard</strong>. It exists to stop actions you didn't intend, especially ones that are hard to undo (deleting files, deploying, and so on).

The catch: when those prompts pile up, you get worn out and start rubber-stamping them — or give up entirely. So Claude Code offers ways to **keep the safety while reducing the number of prompts.**

The permission modes from [09. Core Concepts](#09-core-concepts) (Manual / Accept edits / Auto / Plan) are your starting point. If you haven't set a permission mode, the terminal and VS Code now **start in Auto mode** (v2.1.284). This section covers three layered solutions you build on top of them.

| Step | Method | In one line |
|:---:|--------|-------------|
| Step 1 | **Allow list (allow rules)** | Pre-register the safe commands you use often |
| Step 2 | **Sandbox** | Fence commands into a boundary and auto-run them |
| Step 3 | **Auto Mode** | Auto-approve safe actions, block the dangerous ones |

> Source: [Claude Code official docs — Permission modes](https://code.claude.com/docs/en/permission-modes)

---

## Step 1: Register your frequent commands to the allow list

This is the easiest first step. Register the commands you **repeat safely every time** — like `npm test` or `git status` — as allow rules, and Claude Code runs them without asking from then on.

There are three permission rules (precedence: **deny > ask > allow**).

| Rule | Behavior |
|------|----------|
| **Allow** | Runs automatically, no prompt |
| **Ask** | Prompts for approval before running |
| **Deny** | Never runs |

### Two ways to register

**Option 1 — register on the fly**: When a prompt appears, choose "Yes, and don't ask again" and that command is permanently registered for that repository (saved to `.claude/settings.local.json` at the repository root).

**Option 2 — write it in settings ahead of time**: Open the manager with the `/permissions` command, or edit `settings.json` directly.

```json
{
  "permissions": {
    "allow": [
      "Bash(npm run *)",
      "Bash(git commit *)"
    ],
    "deny": [
      "Bash(git push *)"
    ]
  }
}
```

- `Bash(npm run *)` — allows any command starting with `npm run` (`*` matches any string)
- `Bash(git push *)` — put `git push` in the deny list to always block it

> **Want stricter limits?** Turn on `permissions.blockWritesOutsideWorkingDirectories` to refuse file writes and edits outside your working directories in every permission mode (v2.1.314). Turn on `permissions.denyInsteadOfPrompting` to deny a call instead of showing a prompt, and keep the turn going (v2.1.319).

> **File locations**: `~/.claude/settings.json` (all your projects) / `.claude/settings.json` (shared with your team) / `.claude/settings.local.json` (just you, not committed to git).
> Source: [Claude Code official docs — Permissions](https://code.claude.com/docs/en/permissions)

---

## Step 2: Sandbox — a fenced playground

The allow list registers commands **one at a time**. As they multiply, even that gets tedious. The sandbox flips the approach.

A <strong>sandbox</strong> is like a <strong>fenced playground</strong>. Just as a child can run around freely inside the fence but can't get out, the sandbox confines Claude Code's shell (Bash) commands **inside a defined file and network boundary.** Inside the boundary, commands run without asking; the boundary itself is enforced by the operating system (OS).

### What does it isolate?

| Isolated | Default behavior |
|----------|------------------|
| **File writes** | Working directory + temp directory only. Anything else (e.g. `~/.bashrc`, system files) is blocked. Some sensitive folders in your home directory are also blocked by default (v2.1.326) |
| **File reads** | The whole computer is readable by default. Specific paths like credentials can be blocked via settings |
| **Network** | No domains pre-allowed. Reaching a new address triggers an approval prompt |

### How to turn it on

```
# Run during a session
/sandbox
```

Running `/sandbox` opens a settings panel. On the **Mode tab**, pick one of two:

- **auto-allow**: commands running inside the sandbox run automatically without prompting → **the key to reducing prompt fatigue**
- **regular permissions**: still sandboxed, but you keep the prompts (when you want more control)

To keep it on across all projects, add `"sandbox": { "enabled": true }` to `~/.claude/settings.json`. Turning the sandbox on by itself now leaves shell commands on the **normal permission prompts** (v2.1.325). To run them without prompts, pick auto-allow in `/sandbox` or add `"autoAllowBashIfSandboxed": true` inside `sandbox`.

### Platform support (check carefully)

Sandbox support **differs by operating system.**

| OS | Supported | What you need |
|----|:---:|---------------|
| **macOS** | Yes | Nothing (uses the built-in Seatbelt, no install) |
| **Linux** | Yes | Install the `bubblewrap` and `socat` packages |
| **WSL2** (Linux inside Windows) | Yes | Install the `bubblewrap` and `socat` packages |
| **Native Windows** | No | Not supported → run Claude Code inside WSL2 |

> Native Windows and WSL1 are not supported. Windows users should run inside a WSL2 distribution.

### What still prompts even in auto-allow

Inside the fence, dangerous actions are still blocked.

- **deny rules** always apply
- `rm`/`rmdir` targeting critical paths like `/` or your home directory still prompt. More `rm` commands aimed at the root, home, a top-level folder, or the working folder now ask, and where nobody can answer, they're refused (v2.1.330)
- content-scoped **ask** rules like `Bash(git push *)` still prompt

### Limits — it's not "perfect isolation"

The sandbox **reduces** risk but isn't a complete security boundary. By default it doesn't inspect the contents of encrypted network traffic (TLS), and allowing a broad domain like `github.com` can open a path for data to leak out. Making sure **only trusted domains are on the allow list** is still up to you.

> Source: [Claude Code official docs — Sandboxing](https://code.claude.com/docs/en/sandboxing)

---

## Step 3: Auto Mode — a safety inspector watching over your shoulder

If the sandbox "limits the space with a fence," <strong>Auto Mode</strong> takes the approach of stationing **a safety inspector who watches over your shoulder.**

Just before Claude takes an action, a **separate classifier** reviews it. If the action is irreversible, destructive, or reaches beyond the scope of your request, it's blocked; if it's safe, it passes without a prompt. In other words, **safe work goes through automatically, and only the risky work gets picked out and stopped.**

| Allowed by default | Blocked by default |
|--------------------|--------------------|
| File operations inside the working directory | Downloading and executing code, like `curl \| bash` |
| Installing dependencies declared in lock files | Sending sensitive data to external endpoints |
| Read-only HTTP requests | Production deploys and DB migrations |
| Pushing to any branch of the repository you're working in (including the default branch; deploy branches such as `production` or `gh-pages` are judged separately) | Force push |
| | Mass cloud deletion and granting IAM permissions |

### How to turn it on

- If you haven't set a permission mode, terminal and VS Code sessions **start in Auto on every plan and provider** (v2.1.284). If Auto isn't available, they start in Manual mode, which asks first (v2.1.323)
- To start in a different mode: set it in `~/.claude/settings.json`, e.g. `"permissions": { "defaultMode": "default" }` (Manual)
- When your account meets the requirements, **Auto** appears in the `Shift+Tab` cycle. To pick it at startup: `claude --permission-mode auto`
- `/auto-mode-setup`: a guided setup that reads your project and recent sessions to teach Auto Mode about your environment (v2.1.304). You review each suggested allow rule before it's saved

### Requirements (per official docs)

| Item | Requirement |
|------|-------------|
| **Plan** | Available on all plans; default starting mode for terminal and VS Code sessions with no mode set, subject to administrator restrictions |
| **Version** | Claude Code v2.1.83 or later |
| **Model** | Anthropic API: Opus 4.6+, Sonnet 4.6+, Haiku 5.5, Fable. Other providers have different requirements; older models such as Haiku 4.5 are unsupported |

> On company/team accounts, availability may depend on administrator settings. Check the available mode list and organization policy.

### Good to know

- It cuts prompts sharply but doesn't guarantee safety 100%. Use it for work whose direction you trust, not as a replacement for reviewing sensitive operations.
- The **Recently blocked** tab in `/permissions` lets you review recently blocked actions (v2.1.314).
- A dangerous `rm` on a critical path asks in the terminal and, **if nobody answers within 2 minutes, is denied** with a hint telling Claude what to do instead (v2.1.281). This keeps unattended sessions from stalling.
- In VS Code and the desktop app, when the safety check can't run, Claude now asks you to approve most actions instead of refusing them (v2.1.337).
- If the classifier blocks **3 times in a row or 20 times total**, Auto Mode pauses and starts prompting again in interactive sessions. In non-interactive `-p` sessions, the action can remain blocked while Claude continues.

> Who is it for? Users who are comfortable with the read-write flow and would rather **hand off a long task and review the result** than approve each step.
> Source: [Claude Code official docs — Permission modes](https://code.claude.com/docs/en/permission-modes), [Configure Auto Mode](https://code.claude.com/docs/en/auto-mode-config)

---

## How is this different from `--dangerously-skip-permissions`?

Another way to remove prompts is `--dangerously-skip-permissions` (skip all permissions — see the alias warning in [12. Command Reference](#12-commands)). As the name says, it's **dangerous.** This flag simply **skips every check and safety review.** There is **nothing** standing in for the prompt.

That's exactly why the sandbox and Auto Mode are the better alternatives.

| Method | What it does | What guards you instead of the prompt | Safety |
|--------|--------------|----------------------------------------|:---:|
| **Allow list** | Auto-allows only the commands you specify | The command list you chose yourself | High |
| **Sandbox** (auto-allow) | Isolates Bash commands and auto-runs them | The OS-enforced fence | High |
| **Auto Mode** | Auto-approves only safe actions | A classifier blocks risky actions | Review classifier decisions |
| **--dangerously-skip-permissions** | Skips every check | **Nothing** | Low (isolated environments only) |

The official docs give the same recommendation. Because `--dangerously-skip-permissions` offers no protection against prompt injection or unintended actions, they advise that if you want **far fewer prompts while keeping safety checks, use Auto Mode instead.** Reserve this flag for containers and VMs isolated from the internet. Note that even in this mode, a dangerous `rm`/`rmdir` on a critical path still asks in the terminal and is denied at once in the desktop app and VS Code (v2.1.309).

> Source: [Claude Code official docs — Permission modes](https://code.claude.com/docs/en/permission-modes)

---

## Recommended combo: a step-by-step roadmap for beginners

Don't turn everything on at once. Loosening things gradually, as you get comfortable, is the safe way.

| Step | Situation | Setup |
|:---:|-----------|-------|
| **1** | Just starting out | Manual mode — confirm each action, learn what it does (sessions start in Auto, so pick it with `Shift+Tab` or `defaultMode`) |
| **2** | Repeat commands feel familiar | Register your frequent safe commands as **allow rules** |
| **3** | Ready to hand off real work | **Sandbox auto-allow + Auto Mode** together |

The sandbox's auto-allow and Auto Mode are **independent and can be combined.** The sandbox fences shell commands (OS-enforced), while Auto Mode reviews the rest of the actions with a classifier. Layering the two leaves you with **minimal prompts and a double safety net.**

---

To sum up: you don't turn permission prompts off — you **turn them down.** Start with an allow list, limit the space with a sandbox, then add an inspector with Auto Mode. Instead of skipping the risk wholesale, it's how you keep the safety and get your flow back.

Explicit `ask` rules and mandatory MCP consent still prompt in Auto. Auto is not permission bypass and does not replace sandboxing.
