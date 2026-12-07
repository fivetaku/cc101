# 26. Work From Anywhere — Remote Control, Cloud Sessions, Desktop App

> Learn how to pick up work from your phone, keep tasks running in the cloud with your computer off, and move a terminal session into the desktop app.

---

## At a glance

The biggest difference between the three is **where Claude runs**.

| What you want | Feature | Where Claude runs | Your computer |
|---------------|---------|-------------------|---------------|
| Continue current work from your phone | Remote Control | Your computer | Must stay on, with `claude` running |
| Keep a task running with your computer off | Cloud session | Anthropic cloud (by default) | Can be off |
| Continue a terminal conversation in an app with a GUI | `/desktop`, `claude --desktop` | Your computer | Claude desktop app installed |

> 💡 The official rule of thumb: use **Remote Control** to keep going on in-progress local work from another device; use a **cloud session** to start a task with no local setup or to run several tasks in parallel.

All three require signing in with a claude.ai subscription account. They are not available if you use an API key, Amazon Bedrock, Google Cloud, or Microsoft Foundry.

---

## 1. Remote Control — continue from your phone

Remote Control connects a Claude Code session running on your computer to [claude.ai/code](https://claude.ai/code) or the Claude mobile app (iOS and Android). Your phone and browser are only **a window into the session on your computer**; code execution and file access stay on your machine. That means your files, MCP servers, and project settings all remain available.

### Plans

- Available on Pro, Max, Ultra, Team, and Enterprise plans. **API keys are not supported.**
- On Team and Enterprise, an Owner must first enable Remote Control in Claude Code admin settings.
- If you haven't signed in yet, run `claude` and use `/login` to sign in with your claude.ai account.

### Three ways to turn it on

| Situation | How |
|-----------|-----|
| Hand off the session you're already in | `/remote-control` (or `/rc`) inside the session |
| Start with Remote Control already on | `claude --remote-control` (or `--rc`) |
| Run a server that waits for remote connections | `claude remote-control` (or `claude rc`) in your project folder |

The first is easiest for beginners. Type it in the terminal you're working in and your conversation so far carries over.

```
/remote-control Blog cleanup
```

The text after the command becomes the session name shown in your phone's session list. The first time, a dialog appears; choose **Enable Remote Control** to connect. The Code tab of the Claude desktop app and the VS Code extension use the same `/remote-control` command.

### Connect from your phone

1. Install the Claude app on your phone and sign in with **the same account** as your terminal. If you don't have the app, type `/mobile` in Claude Code to show a QR code for installing it.
2. Open the session in whichever way is convenient:
   - Open the URL shown in the terminal in a browser.
   - Scan the QR code shown with your phone. In `claude remote-control` server mode, press the spacebar to show the QR code.
   - In the Claude app, tap **Code** and find the session by name in the list. Online sessions show a computer icon with a green dot.

Once connected, you can send messages from your terminal, browser, or phone interchangeably, and attach photos or files from your phone. To check the connection, run `/remote-control` again in the terminal to open the status panel. Disconnecting there leaves your local session running.

### Turn it on for every session

In `/config`, set **Enable Remote Control for all sessions** to `on` and every interactive session connects automatically. In the desktop app, turn on **Connect new sessions to Remote Control** under **Settings > Code** (or **Settings > Claude Code**).

### Phone notifications

With Remote Control on, you can get a push on your phone when a long task finishes or when Claude needs a decision. In the terminal, open `/config` and turn on **Push when Claude decides** (proactive notifications), **Push when actions required** (permission prompts and questions), or both. You can also ask in your prompt, for example "notify me when the tests finish".

### Things to watch

- **Your computer has to stay on.** If you close the terminal or the `claude` process stops, the session goes offline. If your laptop sleeps, it reconnects automatically when it wakes and comes back online.
- **Some commands are terminal-only.** Commands like `/plugin` and `/resume` can't be sent from your phone or the web. `/compact`, `/clear`, and commands with a value such as `/model sonnet` do work.
- **The transcript is stored on servers.** While connected, messages, responses, and tool activity are stored on Anthropic servers to keep devices in sync. Execution and file access stay on your machine, and no inbound ports are opened on it.
- Server mode (`claude remote-control`) exits if the network is down for roughly 10 minutes. Run `claude remote-control` again in the same folder within about four hours to bring its sessions back.

---

## 2. Cloud sessions — keep running with your computer off

A cloud session runs Claude Code on **a cloud virtual machine managed by Anthropic**. It keeps running after you close your laptop, and you can check on it or steer it from any device. Using it in the browser is also called "Claude Code on the web".

### Plans

- Available on Pro, Max, Ultra, and Team plans, and for Enterprise users with premium seats or Chat + Claude Code seats.
- Usage counts toward your plan's limits along with the rest of your Claude and Claude Code usage. **There is no separate charge for the cloud VM.**
- Running several tasks in parallel uses up your limits proportionately faster.

### Where to start

| From | How |
|------|-----|
| Browser | [claude.ai/code](https://claude.ai/code) |
| Phone | The **Code** tab in the Claude app |
| Desktop app | Pick an environment under **Cloud** in the environment selector |
| Terminal | `claude --cloud "your task"` |

### You can start without a repository

Cloud sessions usually clone a GitHub repository to work in. To connect one, authorize the Claude GitHub App during first-time setup, or run `/web-setup` in your terminal to connect your local `gh` CLI token.

For work with no code repository, choose **No repository** in the repository selector at claude.ai/code.

### Send work from the terminal to the cloud

```bash
claude --cloud "Fix the login bug in src/auth/login.ts"
```

If the repository is on GitHub and the Claude GitHub App is installed on it, this creates a new cloud session that **clones your GitHub remote at your current branch**. In that case it takes what's on GitHub, not your local folder, so **push local commits first.** If the repository has no git remote, or the Claude GitHub App isn't installed on it, Claude Code bundles your local repository and uploads it instead, including uncommitted changes to tracked files. On macOS, Linux, and WSL, uncommitted changes to files that look like secrets, such as `.env` and key files, are left out. The older `--remote` spelling still works.

To send a follow-up to a cloud session that is already running, use `claude -p "message" --cloud <session-id>`. It queues the message and exits without waiting for a reply.

Each `--cloud` command creates its own independent session, so several can run at once. The CLI can't push a terminal session you're already in to the cloud. In the desktop app, choose **Continue in cloud** from a session's menu to send a local session to the cloud; the conversation carries over as a summary.

### Pull a cloud session into your terminal

| How | Usage |
|-----|-------|
| Command line | `claude --teleport` (pick from a list) |
| Mid-conversation | `/teleport` or `/tp` |
| Task list | Open `/tasks` and press `t` |
| Web | **Open in > Terminal (copy command)** in the session menu |

To teleport, run it from a checkout of the same repository, signed in to the same claude.ai account, with a clean git state (commit or stash), and the cloud session's branch must be pushed to the remote. After teleporting, work in the terminal stays local. To keep steering from your phone, turn on `/remote-control` in that session.

### Run in the cloud on a schedule

For recurring work like a morning PR summary, create a **cloud scheduled task** (formerly Routines). Type `/schedule` in a session to create one conversationally, or manage them at [claude.ai/code/routines](https://claude.ai/code/routines).

```
/schedule tomorrow at 9am, summarize yesterday's merged PRs
```

- Available on Pro, Max, Ultra, Team, and Enterprise plans, and still a Research Preview.
- They run in the cloud, so they keep working when your laptop is closed. Intervals shorter than one hour are not allowed.
- Besides a schedule, they can also be triggered by an API call (HTTP POST) or GitHub events (such as a new PR). Runs start in auto mode by default, where a classifier blocks risky actions.
- For a comparison of scheduling options, see the table in [Chapter 24, Automation](#24-automation).

### Things to watch

- **Idle VMs are reclaimed.** Reopen the session at claude.ai/code and your conversation history comes back, but shell commands or subagents that were running need to be started again.
- **Network access is Limited by default.** You can change it in the cloud environment settings.
- **It's built around GitHub.** Cloning repositories in the cloud and creating pull requests require GitHub.
- Run `/autofix-pr` on a PR's branch to spawn a cloud session that watches the PR and fixes CI failures and review comments (requires the `gh` CLI and the Claude GitHub App).
- Organizations with Zero Data Retention or the HIPAA configuration can't use cloud sessions.

---

## 3. Desktop app — move a terminal session into the app

The **Code** tab of the Claude desktop app runs the same engine as terminal Claude Code with a graphical interface. It adds a diff view, built-in terminal and browser panes, and parallel sessions, and it shares CLAUDE.md and settings with the terminal. It requires a Pro, Max, Ultra, Team, or Enterprise subscription.

### Terminal to desktop app

| How | What it does |
|-----|--------------|
| `/desktop` mid-conversation | Saves the session, opens it in the desktop app, and exits the terminal |
| `claude --desktop` | Opens the desktop app on the current folder without a terminal session |
| `claude --desktop --continue` | Opens the most recent conversation in this folder in the app |
| `claude --desktop --resume <session-id>` | Opens a specific session in the app (find the ID with `/status`) |

You can also pull from the app side. Close the session in the terminal, then type `/resume` in the desktop app's prompt box to list sessions you started from the CLI on this computer. Pick one and it continues with its full conversation.

### Things to watch

- `/desktop` and `claude --desktop` work **only when signed in with a Claude subscription**. They aren't available with an API key or on Bedrock, Google Cloud, or Microsoft Foundry.
- `claude --desktop` requires Claude Code v2.1.285 or later. Windows on Arm needs v2.1.334 or later; Linux needs v2.1.335 or later and a graphical desktop.
- A session open in another terminal or still running in the background isn't moved.

---

## Bonus: keep running on your computer after closing the terminal

To keep work running **on your own computer** rather than in the cloud, use background sessions (agent view, Research Preview).

```bash
claude --bg "investigate the flaky test"
claude agents          # list background sessions
claude attach 7c5dcf5d # open one session in this terminal
```

- Background sessions keep running with no terminal attached. Send a session you're in to the background with `/bg`.
- They survive sleep, but **shutting down your computer stops running sessions.** If you want to turn the computer off, use a cloud session.

---

## Key takeaways

```
Continue from phone:     /remote-control  (leave the computer on)
Run with computer off:   claude --cloud "task"  or claude.ai/code
Cloud to terminal:       claude --teleport  or /teleport
Terminal to desktop app: /desktop  or claude --desktop
Cloud on a schedule:     /schedule
```

*Sources: [Remote Control](https://code.claude.com/docs/en/remote-control) · [Cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web) · [Cloud quickstart](https://code.claude.com/docs/en/web-quickstart) · [Desktop app](https://code.claude.com/docs/en/desktop) · [Cloud scheduled tasks](https://code.claude.com/docs/en/routines) · [Agent view](https://code.claude.com/docs/en/agent-view) · [Mobile](https://code.claude.com/docs/en/mobile)*
