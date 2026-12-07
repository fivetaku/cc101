# 17. Useful Features to Know

> A collection of features that make Claude Code more convenient to use.

---

## Easier Input

### Image Input

You can show Claude error screenshots, UI design mockups, and more directly.

- **Ctrl+V** — Paste an image from clipboard (Cmd+V also works in iTerm2; Alt+V on Windows/WSL) — an `[Image #1]` chip appears in the input box
- **Drag and drop** — Drag an image file into the terminal window
- **File path** — `"Analyze this image: /path/to/image.png"`
- **/dd:dd plugin** — with gptaku's dd installed, one `/dd:dd` command sends whatever is on your clipboard (text or image) without pasting
- Supported formats: JPEG, PNG, GIF, WebP (max 5MB)

```
> Find the error in this screenshot [paste with Ctrl+V]
> @design-mockup.png Build this according to the mockup
```

### Voice Input (/voice)

You can give instructions by speaking instead of typing.

- Type `/voice`, then **hold the spacebar** and speak (with `/voice tap`, tap Space once to start and again to send)
- Supports 20 languages including Korean — dictation follows your `language` setting and defaults to English if it's empty (change it in `/config`)
- You can mix voice and typed input
- Requires a Claude.ai account login (not available with API-key auth); not available over SSH

> Especially useful when you have a long explanation and don't feel like typing it out.

### Recover a Cleared Prompt

If you cleared a prompt with **Ctrl+C**, press **Up (↑)** on the empty prompt to bring the draft back, including pasted text and images (v2.1.288).

### Send a Waiting Message Now (send now)

A message you type while Claude is working waits in a queue. Press **Ctrl+Enter** (or Ctrl+X Ctrl+S) to send it right away; running tools move to the background and keep going instead of being cancelled (v2.1.281). If the work can't move to the background, or Claude is only writing a reply, the turn is interrupted and your message goes next.

---

## Undo Mistakes

### Checkpoint & Rewind (Esc Esc, /rewind)

Claude automatically saves a snapshot before modifying files.

- Press **Esc twice** (with an empty input box) or type `/rewind` (alias `/undo`) — both open the same **rewind menu**
- Pick a point to go back to, then choose to restore the code only, the conversation only, or both
- The same menu's "Summarize" options compress the conversation before or after that point to free up context
- Works automatically with no setup required — the fastest way to undo changes, even if you don't know git

```
> /rewind
→ A list of restore points appears — select where you want to go back to
→ Choose the restore scope: code / conversation / both
```

> ⚠️ Rewind only restores files Claude edited with its file-editing tools. Files changed or deleted only by terminal commands (bash) are not restored, and restoring a file Claude edited can discard changes you (or another session) made to it afterward. Use Git for permanent backups.

---

## When Sessions Get Long

### Auto-compact

When conversations grow long, Claude automatically tidies up older content.

- Works automatically with no setup required
- Rules written in CLAUDE.md are preserved and never deleted
- You can also trigger it manually with a specific focus:

```
> /compact Summarize focusing on API changes
```

### Auto Memory

Claude automatically remembers important information during work.

- Works independently of CLAUDE.md
- Retains selected saved facts across sessions, not the entire previous conversation
- Use `/memory` to view and edit saved memories

### Extended Thinking (/effort)

Sets Claude to think more deeply on complex problems.

- Enabled by default (no setup needed)
- `/effort high` — Deep thinking for hard problems (may take longer; accuracy is not guaranteed)
- `/effort low` — Quick responses for simple questions
- A level you pick with `/effort` stays as your default in later sessions (press `s` in the slider to apply it to this session only)
- Adding `ultrathink` to your prompt runs that turn at xhigh effort (v2.1.311; on Opus 5.5, Sonnet 5.5, Haiku 5.5, and Fable models via Anthropic's API, when the word shows in rainbow colors). Typed while Claude is working, it raises the rest of that turn

---

## Staying Safe

### Permission Modes

Approval depends on your permission mode. **New Pro, Max, and Team sessions can start in Auto**, so check the active mode.

| Mode | Description |
|------|-------------|
| **Manual (`default`)** | Asks about actions not covered by allow rules |
| **Auto-accept (`acceptEdits`)** | Approves file edits; commands still follow separate rules |
| **Auto (`auto`)** | A classifier evaluates actions; not a bypass of all permission checks |
| **Plan (`plan`)** | Research and review a plan before execution |

Use Shift+Tab to select a mode and `/permissions` to inspect permission rules. Choose Manual if you want to learn by approving actions yourself. See [10. Sandbox & Auto Mode](#10-sandbox-auto-mode) for limitations and the sandbox distinction.

---

## Your Terminal Dashboard — the Status Line

Add a <strong>status line</strong> at the bottom of your terminal to keep the model, context usage, cost, and git branch always visible — like a car dashboard showing fuel (context) and speed (cost) while you drive.

Setup is one natural-language line:

```
/statusline show model name and context percentage with a progress bar
```

Claude generates the script and registers it in your settings automatically. A two-line dashboard like this is possible:

<img src="/images/statusline-multiline.png" alt="A two-line status line showing model, directory, and git branch on top, and a context usage progress bar with cost below" style={{width:'100%', maxWidth:'640px', borderRadius:'8px', margin:'0.75rem 0'}} />

If you work with git a lot, show the branch and change status too:

<img src="/images/statusline-git-context.png" alt="A status line showing git branch and changed file counts" style={{width:'100%', maxWidth:'640px', borderRadius:'8px', margin:'0.75rem 0'}} />

*Image source: [Claude Code official docs](https://code.claude.com/docs/en/statusline)*

To remove it, just say `/statusline delete`.

---

## More Things You Can Do

**Artifacts** — View session output as a <strong>live web page</strong> instead of terminal text. Say "build a dashboard artifact from this data" and a private URL opens, updating as work continues. Press `Ctrl+]` to reopen the latest artifact. (Private to you on Pro/Max/Ultra until you share it; requires being signed in with `/login`)

**Output Style** — Change the tone and verbosity of Claude's responses. Switch to Explanatory and other styles under the Output style entry in `/config`, or with a command such as `/output-style explanatory`.

**Computer Use** — Controls the screen, mouse, and keyboard. **CLI support is a macOS Research Preview for interactive Pro/Max sessions**, not Team/Enterprise or `-p` automation. Desktop support is a separate macOS/Windows feature with its own settings and permissions. Review app consent and close sensitive windows. [Official documentation](https://code.claude.com/docs/en/computer-use)

**Remote Control** — Continue work started in the terminal from your phone or another device. See [26. Remote & Cloud](#26-remote-cloud) for details.

**Click a file path to view it** — In fullscreen, click a file path in a reply or tool row to see the file beside the chat, at the line named (v2.1.335). Works inside a git repository with a window 110 columns or wider, outside VS Code.

**Charts (easel)** — A built-in mod that draws charts when you ask (v2.1.330). Available on Pro and Max (and, where available, Team and Enterprise) on macOS and Linux; turn automatic charts off in `/config`.

**Web search budget** — In interactive sessions, WebSearch refills at 100 calls per hour (v2.1.290) instead of ending after 200 calls.

**Code Mode** — An experimental, opt-in feature in which Claude writes JavaScript to call its tools (v2.1.323). [Official documentation](https://code.claude.com/docs/en/code-mode)

**Chrome Integration** — Claude directly controls the Chrome browser. Useful for web testing, data extraction, and automated form filling.

**Scheduled tasks** — Use `/loop` for checks during a session, Desktop schedules for durable local work, and cloud Routines for work that must run with your computer off. See [24. Automation](#24-automation).

**Image Generation (/pumasi:image)** — With gptaku's pumasi plugin installed, generate images right from the terminal, e.g. `/pumasi:image make a thumbnail for my talk` (uses Codex image generation).


**Desktop workspace** — Use the built-in Browser to inspect local apps and external sites, and detach diff or terminal panes into separate windows (this layout requires Desktop v1.2581.0+). Its browser profile is separate from your personal browser. Find CLI sessions with `/resume` in Desktop, or transfer with `/desktop` from a subscription-authenticated CLI on macOS or Windows (Linux too since v2.1.335). [Desktop documentation](https://code.claude.com/docs/en/desktop)

> Artifacts upload output to an external service. Check visibility and sensitive content before creating or sharing one.
