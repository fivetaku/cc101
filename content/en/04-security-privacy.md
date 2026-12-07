# 04. Security & Data Privacy

> "Can I put my company's code into Claude?" — the most common question, answered from official docs rather than guesswork.

---

The first worry for anyone bringing Claude Code into their work is <strong>"where does the file I upload actually go?"</strong> This section covers only what the official docs state explicitly. Where something needs verifying, it says so plainly.

Claude Code CLI <strong>works with files on your computer and asks a cloud AI model to reason about them.</strong> It does not automatically upload the entire repository, but content returned by tools reaches the model and <strong>can include entire files.</strong> "Runs locally" does not mean "your material stays on your computer."

---

## Q1. Is my code or documents used to train the AI?

It depends on <strong>a setting you turn on and off yourself</strong>. It isn't decided automatically.

For consumer plans like Free, Pro, Max, and Ultra, whether "my conversations can be used to improve Claude (model training)" is <strong>a choice the user makes directly</strong>. New users choose during signup; existing users choose via a pop-up. As of October 8, 2025, you must make this selection to keep using Claude. — [Anthropic Consumer Terms update](https://www.anthropic.com/news/updates-to-our-consumer-terms)

| Setting | Result |
|---------|--------|
| **On (allow)** | New or resumed chats and coding sessions are used for model training |
| **Off (decline)** | Future conversations are not used for training |

Even if you allow it, several protections apply:

- Before being used for training, your data is <strong>de-linked from your user ID (email, etc.).</strong>
- <strong>Old chats with no further activity are not used for training.</strong> The setting applies only to new or resumed sessions.
- You can change the setting anytime: [claude.ai/settings/data-privacy-controls](https://claude.ai/settings/data-privacy-controls)

> ⚠️ **The `/feedback` command is an exception.** Sending feedback with it transmits <strong>your conversation history including code to Anthropic</strong>, and optionally creates an issue in a public GitHub repository. History shared this way is retained for 5 years. If sensitive code is involved, double-check before using `/feedback`. — [Claude Code Data Usage docs](https://code.claude.com/docs/en/data-usage)

<details>
<summary>🖥️ Developer deep-dive — fully disabling training & feedback</summary>

- The "How is Claude doing this session?" survey that appears after a session records <strong>only your rating</strong> — no transcript is uploaded. Only if you press **Yes** on the separate follow-up ("Can Anthropic look at your session transcript?") is the transcript sent (known API-key and token patterns are redacted first), and shared transcripts are retained for up to 6 months.
- Turn off all non-essential traffic at once with the environment variable `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`.
- Disable individually: `DISABLE_FEEDBACK_COMMAND=1` (feedback command), `CLAUDE_CODE_DISABLE_FEEDBACK_SURVEY=1` (survey). All values can be checked into `settings.json`.

Source: [Data Usage docs](https://code.claude.com/docs/en/data-usage)

</details>

---

## Q2. How long are my conversations kept?

Retention depends on <strong>your Q1 training setting.</strong> These figures are for consumer plans (Free, Pro, Max, Ultra).

| Training setting | Server retention |
|------------------|------------------|
| **On (allow)** | 5 years — for model development and safety improvements |
| **Off (decline)** | 30 days |

Two things are easy to confuse, so let's separate them.

- <strong>Server retention</strong>: the periods above — how long data stays on Anthropic's servers.
- <strong>Local retention</strong>: so that sessions can be resumed, Claude Code stores conversation transcripts on <strong>your own computer</strong> in the `~/.claude/projects/` folder as plaintext (unencrypted text) for 30 days by default. Adjust the period with the `cleanupPeriodDays` setting.

> In other words, even with training off, transcripts remain on your machine. If you use a shared PC or account, mind this folder.

Sources: [Data Usage docs](https://code.claude.com/docs/en/data-usage), [How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)

---

## Q3. So, can I upload my company's material?

To answer accurately, <strong>split this into two questions.</strong> Technical facts and company policy live on different layers.

### ① Technically (recap of Q1 & Q2)

- On a consumer plan, <strong>turning the training setting off</strong> means conversations aren't used for model training, and server retention drops to 30 days.
- Opting out of training does not stop transmission. Even without `/feedback`, normal model requests can contain code, documents, and tool output.

### ② But company policy comes first

"Technically safe" and <strong>"permitted to upload"</strong> are different things.

- Many companies <strong>restrict bringing internal code or customer data into external AI tools</strong> via internal rules or contracts (NDAs).
- Regardless of technical settings, the act of uploading itself may <strong>violate company policy.</strong>
- Files mixing customer personal data, undisclosed financials, or contracts need special care.

> **Practical advice**: Rather than "does the AI train on this," <strong>first confirm "does my company allow this."</strong> Asking your security or legal team comes first. This document only tells you the technical facts — it does not stand in for your company's approval to upload.

---

## Q4. What does Claude Code read on my computer, and what does it send?

CLI file reads and commands run <strong>on your computer</strong>, but AI inference happens at the connected cloud model. The following describes the CLI with an Anthropic account; cloud sessions, other model providers, and MCP connections also have their own processing paths and policies.

### What goes out (sent to Anthropic servers)

- <strong>Your instructions, conversation context, and content returned by tools</strong> enter model requests, and responses come back. File contents returned by `Read`, shell command output, and fetched web content can become context. Transmission is protected by TLS 1.2+.
- <strong>Telemetry (operational metrics)</strong> is separate. The docs say these metrics contain no code or file paths; you can turn them off with `DISABLE_TELEMETRY`. Error reports (on by default for Pro, Max, and Ultra sign-ins) are turned off separately with `DISABLE_ERROR_REPORTING=1`. That does not describe model requests, which can contain code.
- The <strong>WebFetch safety preflight</strong> sends only the hostname to `api.anthropic.com`. The statement that full URLs, paths, and content are not sent applies to this preflight only. Fetching the page and processing its content with a model are separate steps.

### Automatic uploads and permission boundaries are separate concerns

- The entire repository is not automatically uploaded, but <strong>content read from files can be transmitted.</strong> If a tool returns a complete file, the complete content can enter model context.
- In <strong>Manual mode</strong>, file reads and writes outside the starting directory require additional approval. Auto mode and existing permission rules change the approval path, so do not assume every write outside that folder requires a person to approve it.

> **In short**: local execution is not local-only processing. You can disable non-essential telemetry, but you cannot disable model requests while continuing to use the cloud model.

Sources: [Data Usage docs](https://code.claude.com/docs/en/data-usage), [Security docs](https://code.claude.com/docs/en/security)

---

## Q5. Five habits for using it safely

Claude Code permissions <strong>depend on the selected mode.</strong> Terminal and VS Code sessions with no permission mode set start in Auto on every plan (v2.1.284), where a classifier can approve actions automatically. Choose Manual if you want to review permissions yourself (see the permission model in [09. Core Concepts](#09-core-concepts)). Layer these habits on top.

**1. Deny tool access to sensitive files and add isolation.**
`permissions.deny` rejects matching tool calls and takes precedence over allow rules. A `Read` deny rule does not block every access path: indirect reads through Python or Node scripts and some recursive shell commands are outside its protection.

```json
// .claude/settings.json — example
{
  "permissions": {
    "deny": ["Read(./.env)", "Read(./secrets/**)"]
  }
}
```

**2. Don't paste `.env` files or secrets (secret keys) directly into prompts.**
When you choose "don't ask again", an allow rule that looks like it holds a secret lasts for the session only and isn't saved to a file (v2.1.323). When committing, Claude is also told not to commit files that likely contain secrets (v2.1.327).
Remove secrets the task does not need from its environment, and manage required values with a secret manager. For secrets kept in files, do not rely on the rule above alone: use an enabled sandbox with `sandbox.filesystem.denyRead` or separate OS/container isolation to restrict process access too. Tools and MCP servers running outside that sandbox need separate controls. Pasting a value into chat includes it in model requests. — [Permission-rule scope](https://code.claude.com/docs/en/permissions#read-and-edit) · [Sandboxing](https://code.claude.com/docs/en/sandboxing)

**3. Don't casually attach untrusted MCP servers.**
MCP (the external-tool connection standard) lets Claude reach your files, databases, and outside services. Servers that fetch external content especially carry a risk of <strong>prompt injection (an attack that secretly plants malicious instructions inside content).</strong> Anthropic does not security-audit MCP servers, so use <strong>only ones you built or from providers you trust.</strong> — see [18. MCP](#18-mcp) for the full cautions.

**4. Read the proposed command before it runs.**
The first time you open a folder, a folder trust prompt appears. It names the project settings files Claude Code will load and marks the files that run commands (v2.1.326). `/add-dir` shows the same prompt for a folder you haven't trusted yet (v2.1.326), and VS Code also asks before the first session in a folder you haven't trusted (v2.1.323). Read what will run before you accept. Installing a plugin also shows a warning: plugins can run code on your computer, with access to your files and shell (v2.1.325).
The interactive CLI can require trust verification for a new project or MCP connection, but this does not mean a person approves every later command. <strong>In Auto, the classifier can approve actions automatically.</strong> Select Manual when you need human review, and check existing allow rules too. Do not expect interactive trust verification in non-interactive `-p` runs.

**5. Keep a reversible safety net.**
Manage sensitive repositories with [Git](#14-git-with-teacher) so you can roll back anytime, and test risky work in a separate folder or isolated environment.

<details>
<summary>🖥️ Developer deep-dive — prompt-injection defenses</summary>

Defenses built into Claude Code:

- **Web page summaries**: for most WebFetch fetches, a separate model call reads the page and Claude receives that call's answer instead of the raw page, which limits malicious instructions reaching your main conversation.
- **Network command approval**: Manual does not automatically approve `curl` and `wget` by default. Auto, allow rules, and sandbox settings change how approvals work. Denying a particular command is not a firewall against all network access.
- **Command injection detection**: suspicious commands receive additional checks. Distinguish Manual's human approval from Auto's classifier decisions; do not assume every risky action is sent back to a person.
- **Account email protection**: when a command, script, web fetch, or MCP call would send your account email to the network as a client's identity (such as a User-Agent), Claude Code refuses it (v2.1.325).
- **Credential storage**: API keys and tokens are stored in the macOS Keychain when available, and protected by file permissions on Windows and Linux.

Source: [Security docs](https://code.claude.com/docs/en/security)

</details>

---

## In one line

> **Opting out of training is not blocking transmission.** Even when the CLI runs locally, file contents and tool output can reach the cloud model, so **check company policy before using company material.**

---

> 🏢 **If you're evaluating this for a company**: this document is written for individual Pro/Max users. For Team/Enterprise features like Zero Data Retention, organization-managed settings, and audit logs, see the official docs — [Data Usage](https://code.claude.com/docs/en/data-usage) · [Security](https://code.claude.com/docs/en/security).
